import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { put, get, BlobNotFoundError, BlobError } from '@vercel/blob';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const PREFIX = 'daw-licenses';

function getServerMasterKey(): Buffer {
  const secret = process.env.BLOB_READ_WRITE_TOKEN || '';
  if (!secret) throw new Error('Server DRM secret not configured');
  return crypto.createHash('sha256').update(`${secret}:FP_ONE_TIME_VAULT_DRM_V2`).digest();
}

function getExpectedAdminAuth(): string {
  return crypto.createHmac('sha256', getServerMasterKey()).update('FP_ADMIN_ISSUE_V2').digest('hex');
}

function encryptJson(obj: unknown): Buffer {
  const key = getServerMasterKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const pt = Buffer.from(JSON.stringify(obj), 'utf8');
  const ct = Buffer.concat([cipher.update(pt), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([Buffer.from('FPL2'), iv, tag, ct]);
}

function decryptJson(buf: Buffer): Record<string, unknown> {
  if (!buf || buf.length < 32 || buf.subarray(0, 4).toString('utf8') !== 'FPL2') {
    throw new Error('Invalid encrypted license record');
  }
  const key = getServerMasterKey();
  const iv = buf.subarray(4, 16);
  const tag = buf.subarray(16, 32);
  const ct = buf.subarray(32);
  const decipher = crypto.createDecipheriv('aes-256-gcm', key, iv);
  decipher.setAuthTag(tag);
  const pt = Buffer.concat([decipher.update(ct), decipher.final()]);
  return JSON.parse(pt.toString('utf8'));
}

function sanitizeTokenId(raw: unknown): string {
  return String(raw || '').trim().replace(/[^A-Za-z0-9_-]/g, '').slice(0, 64);
}

function safeEqualHex(a: string, b: string): boolean {
  try {
    const ba = Buffer.from(String(a || ''), 'utf8');
    const bb = Buffer.from(String(b || ''), 'utf8');
    if (ba.length !== bb.length || ba.length === 0) return false;
    return crypto.timingSafeEqual(ba, bb);
  } catch {
    return false;
  }
}

async function readPrivateBlob(pathname: string): Promise<Buffer | null> {
  try {
    const res = await get(pathname, { access: 'private', useCache: false });
    if (!res || res.statusCode !== 200 || !res.stream) return null;
    const ab = await new Response(res.stream).arrayBuffer();
    return Buffer.from(ab);
  } catch (err: unknown) {
    if (err instanceof BlobNotFoundError) return null;
    const msg = String((err as { message?: string })?.message || '').toLowerCase();
    if (msg.includes('not found') || msg.includes('404') || msg.includes('does not exist')) {
      return null;
    }
    throw err;
  }
}

/**
 * GET /api/daw-license?tokenId=...
 * Read-only status check for the founder (NEVER returns vaultKeyHex).
 */
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const tokenId = sanitizeTokenId(searchParams.get('tokenId'));
    if (!tokenId) {
      return NextResponse.json({ ok: false, error: 'Missing tokenId' }, { status: 400 });
    }
    const raw = await readPrivateBlob(`${PREFIX}/${tokenId}.enc`);
    if (!raw) {
      return NextResponse.json({ ok: true, exists: false });
    }
    const rec = decryptJson(raw);
    return NextResponse.json({
      ok: true,
      exists: true,
      tokenId,
      recipientLabel: rec.recipientLabel || null,
      used: Boolean(rec.used),
      opens: Number(rec.opens || 0),
      maxOpens: Number(rec.maxOpens || 1),
      createdAt: rec.createdAt || null,
      usedAt: rec.usedAt || null
    });
  } catch (err) {
    console.error('[daw-license GET]', err);
    return NextResponse.json({ ok: false, error: 'Status lookup error' }, { status: 500 });
  }
}

/**
 * PUT /api/daw-license
 * Admin-authenticated one-time license registration (called only by build pipeline).
 */
export async function PUT(request: Request) {
  try {
    const adminHeader = request.headers.get('x-admin-auth') || '';
    if (!safeEqualHex(adminHeader, getExpectedAdminAuth())) {
      return NextResponse.json({ ok: false, error: 'Unauthorized' }, { status: 401 });
    }
    const body = await request.json();
    const tokenId = sanitizeTokenId(body?.tokenId);
    const tokenSig = String(body?.tokenSig || '').trim();
    const vaultKeyHex = String(body?.vaultKeyHex || '').trim();
    const recipientLabel = String(body?.recipientLabel || 'VIP Demo').trim().slice(0, 80);
    const maxOpens = 1;

    if (!tokenId || tokenSig.length < 32 || !/^[0-9a-f]{64}$/i.test(vaultKeyHex)) {
      return NextResponse.json({ ok: false, error: 'Invalid token parameters' }, { status: 400 });
    }

    const record = {
      tokenId,
      tokenSig,
      vaultKeyHex,
      recipientLabel,
      maxOpens,
      opens: 0,
      used: false,
      createdAt: new Date().toISOString(),
      usedAt: null,
      machineHash: null
    };

    await put(`${PREFIX}/${tokenId}.enc`, encryptJson(record), {
      access: 'private',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/octet-stream'
    });

    return NextResponse.json({
      ok: true,
      tokenId,
      recipientLabel,
      maxOpens,
      registeredAt: record.createdAt
    });
  } catch (err) {
    console.error('[daw-license PUT]', err);
    return NextResponse.json({ ok: false, error: 'License registration error' }, { status: 500 });
  }
}

/**
 * POST /api/daw-license
 * Atomic one-time consume: burns token forever on Launch #1 & returns RAM-only vaultKeyHex ONCE.
 */
export async function POST(request: Request) {
  try {
    const body = await request.json();
    const tokenId = sanitizeTokenId(body?.tokenId);
    const tokenSig = String(body?.tokenSig || '').trim();
    const machineHash = String(body?.machineHash || '').trim().slice(0, 128);

    if (!tokenId || !tokenSig || !machineHash) {
      return NextResponse.json(
        { allowed: false, code: 'INVALID_REQUEST', message: 'Credenziali di licenza incomplete.' },
        { status: 400 }
      );
    }

    const raw = await readPrivateBlob(`${PREFIX}/${tokenId}.enc`);
    if (!raw) {
      return NextResponse.json(
        { allowed: false, code: 'UNKNOWN_TOKEN', message: 'Licenza monouso non trovata o revocata.' },
        { status: 403 }
      );
    }

    const rec = decryptJson(raw);
    if (!safeEqualHex(tokenSig, String(rec.tokenSig || ''))) {
      return NextResponse.json(
        { allowed: false, code: 'INVALID_SIGNATURE', message: 'Firma crittografica non valida.' },
        { status: 403 }
      );
    }

    const vaultKeyHex = String(rec.vaultKeyHex || '');
    if (rec.used || Number(rec.opens || 0) >= Number(rec.maxOpens || 1) || !/^[0-9a-f]{64}$/i.test(vaultKeyHex)) {
      return NextResponse.json(
        {
          allowed: false,
          code: 'ALREADY_USED',
          usedAt: rec.usedAt || null,
          message: 'Questo setup monouso di FlowPulse Pro è già stato aperto una volta ed è ora sigillato definitivamente.'
        },
        { status: 403 }
      );
    }

    // Atomic create-once lock file (allowOverwrite: false) prevents race conditions across 2 PCs!
    const burnedAt = new Date().toISOString();
    try {
      await put(`${PREFIX}/${tokenId}.burn`, encryptJson({ tokenId, burnedAt, machineHash }), {
        access: 'private',
        addRandomSuffix: false,
        allowOverwrite: false,
        contentType: 'application/octet-stream'
      });
    } catch (condErr: unknown) {
      if (condErr instanceof BlobError || String((condErr as { message?: string })?.message || '').toLowerCase().includes('already exists')) {
        return NextResponse.json(
          {
            allowed: false,
            code: 'ALREADY_USED',
            message: 'Questo setup monouso di FlowPulse Pro è già stato consumato ed è sigillato.'
          },
          { status: 403 }
        );
      }
      throw condErr;
    }

    // Permanently overwrite license record destroying vaultKeyHex forever
    const burnedRecord = {
      ...rec,
      vaultKeyHex: null,
      used: true,
      opens: Number(rec.opens || 0) + 1,
      usedAt: burnedAt,
      machineHash
    };
    await put(`${PREFIX}/${tokenId}.enc`, encryptJson(burnedRecord), {
      access: 'private',
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: 'application/octet-stream'
    });

    return NextResponse.json({
      allowed: true,
      code: 'SESSION_UNLOCKED_ONCE',
      vaultKeyHex,
      recipientLabel: rec.recipientLabel || 'VIP Preview',
      burnedAt,
      message: 'Sessione monouso sbloccata. Licenza bruciata definitivamente sul server.'
    });
  } catch (err) {
    console.error('[daw-license POST]', err);
    return NextResponse.json(
      { allowed: false, code: 'SERVER_ERROR', message: 'Errore di verifica server.' },
      { status: 500 }
    );
  }
}
