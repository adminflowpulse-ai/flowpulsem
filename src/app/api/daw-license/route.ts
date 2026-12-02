import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { S3Client, GetObjectCommand, PutObjectCommand } from '@aws-sdk/client-s3';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

const s3Client = new S3Client({
  region: process.env.AWS_REGION || 'eu-north-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || '',
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || ''
  }
});

const BUCKET = process.env.AWS_S3_BUCKET_NAME || '';
const PREFIX = 'private/daw-licenses';

function getServerMasterKey(): Buffer {
  const secret = process.env.AWS_SECRET_ACCESS_KEY || '';
  if (!secret) throw new Error('Server DRM secret not configured');
  return crypto.createHash('sha256').update(`${secret}:FP_ONE_TIME_VAULT_DRM_V1`).digest();
}

function getExpectedAdminAuth(): string {
  return crypto.createHmac('sha256', getServerMasterKey()).update('FP_ADMIN_ISSUE_V1').digest('hex');
}

function encryptJson(obj: unknown): Buffer {
  const key = getServerMasterKey();
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', key, iv);
  const pt = Buffer.from(JSON.stringify(obj), 'utf8');
  const ct = Buffer.concat([cipher.update(pt), cipher.final()]);
  const tag = cipher.getAuthTag();
  return Buffer.concat([Buffer.from('FPL1'), iv, tag, ct]);
}

function decryptJson(buf: Buffer): Record<string, unknown> {
  if (!buf || buf.length < 32 || buf.subarray(0, 4).toString('utf8') !== 'FPL1') {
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

async function readS3Buffer(key: string): Promise<Buffer | null> {
  try {
    const res = await s3Client.send(new GetObjectCommand({ Bucket: BUCKET, Key: key }));
    if (!res.Body) return null;
    const chunks: Uint8Array[] = [];
    for await (const chunk of res.Body as AsyncIterable<Uint8Array>) {
      chunks.push(chunk);
    }
    return Buffer.concat(chunks);
  } catch (err: unknown) {
    const code = (err as { name?: string; $metadata?: { httpStatusCode?: number } })?.name;
    const status = (err as { $metadata?: { httpStatusCode?: number } })?.$metadata?.httpStatusCode;
    if (code === 'NoSuchKey' || status === 404) return null;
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
    const raw = await readS3Buffer(`${PREFIX}/${tokenId}.enc`);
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
    const maxOpens = Math.max(1, Math.min(1, Number(body?.maxOpens) || 1));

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

    await s3Client.send(new PutObjectCommand({
      Bucket: BUCKET,
      Key: `${PREFIX}/${tokenId}.enc`,
      Body: encryptJson(record),
      ContentType: 'application/octet-stream'
    }));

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
 * One-time atomic consume: burns the token forever on first launch and returns the RAM-only vaultKeyHex ONCE.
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

    const raw = await readS3Buffer(`${PREFIX}/${tokenId}.enc`);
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

    // Atomic S3 conditional lock (IfNoneMatch: "*") guarantees strictly <= 1 concurrent launch ever succeeds!
    const burnedAt = new Date().toISOString();
    try {
      await s3Client.send(new PutObjectCommand({
        Bucket: BUCKET,
        Key: `${PREFIX}/${tokenId}.burn`,
        Body: encryptJson({ tokenId, burnedAt, machineHash }),
        ContentType: 'application/octet-stream',
        IfNoneMatch: '*'
      }));
    } catch (condErr: unknown) {
      const status = (condErr as { $metadata?: { httpStatusCode?: number } })?.$metadata?.httpStatusCode;
      if (status === 412 || status === 409) {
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

    // Overwrite record permanently destroying vaultKeyHex so it can NEVER be issued a second time
    const burnedRecord = {
      ...rec,
      vaultKeyHex: null,
      used: true,
      opens: Number(rec.opens || 0) + 1,
      usedAt: burnedAt,
      machineHash
    };
    await s3Client.send(new PutObjectCommand({
      Bucket: BUCKET,
      Key: `${PREFIX}/${tokenId}.enc`,
      Body: encryptJson(burnedRecord),
      ContentType: 'application/octet-stream'
    }));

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
