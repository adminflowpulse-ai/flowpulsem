"use client";
import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import MarketChart from "@/components/MarketChart";
import DJCreatorStudioModal from '@/components/social/DJCreatorStudioModal';
import { loadFlowFeedPosts, FeedPost } from '@/lib/social/FlowFeedStore';
import { useParams } from 'next/navigation';

export default function DjProfile() {
  const params = useParams();
  const rawSlug = (params?.slug as string) || 'davidesquillace';
  const djName = rawSlug === 'davidesquillace'
    ? 'DAVIDE SQUILLACE'
    : rawSlug.replace(/-/g, ' ').toUpperCase();

  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [showCreator, setShowCreator] = useState(false);

  useEffect(() => {
    const sync = () => setPosts(loadFlowFeedPosts());
    sync();
    window.addEventListener('flowfeed:updated', sync);
    return () => window.removeEventListener('flowfeed:updated', sync);
  }, []);

  return (
    <div className="container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', paddingTop: '1rem', paddingBottom: '120px' }}>
      <Navbar />

      {/* Header Artista Premium */}
      <div style={{
        position: 'relative',
        width: '100%',
        height: '300px',
        borderRadius: '20px',
        overflow: 'hidden',
        marginBottom: '2.5rem',
        background: 'url(https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1400&q=85) center/cover',
        display: 'flex',
        alignItems: 'flex-end',
        padding: '2rem',
        border: '1px solid rgba(0,240,255,0.3)'
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', background: 'linear-gradient(to top, rgba(8,11,22,0.96), rgba(8,11,22,0.35))', zIndex: 1 }}></div>
        <div style={{ zIndex: 2, display: 'flex', justifyContent: 'space-between', width: '100%', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span style={{ background: 'linear-gradient(90deg, #ff007a, #00f0ff)', padding: '4px 12px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 900 }}>
              🎛️ SUPERSTAR DJ • VERIFIED STUDIO RIG
            </span>
            <h1 style={{ fontSize: '3.4rem', margin: '8px 0 0 0', lineHeight: 1 }}>{djName} ✓</h1>
            <p style={{ color: '#00ff88', fontSize: '1.05rem', marginTop: '10px', fontWeight: 700 }}>
              15.2M $FPM Market Cap • 1.2M Followers • Equip: Xone:96 + Moog Sub 37 + Pultec EQP-1A
            </p>
          </div>
          <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => setShowCreator(true)}
              style={{ background: 'linear-gradient(90deg, #00f0ff, #00ff88)', color: '#040814', border: 'none', padding: '12px 22px', borderRadius: '999px', fontWeight: 900, cursor: 'pointer' }}
            >
              📸 Pubblica nel Feed / Tagga Equip
            </button>
            <Link
              href="/feed"
              style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid #00f0ff', color: '#fff', padding: '12px 22px', borderRadius: '999px', fontWeight: 800, textDecoration: 'none' }}
            >
              🌐 Apri FlowGram Completo
            </Link>
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '2.5rem', flexWrap: 'wrap' }}>
        {/* Colonna Sinistra: FlowGram Posts & Equipment Breakdown */}
        <div style={{ flex: '2 1 560px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.6rem', margin: 0 }}>📸 FlowGram • Post, Studio Equip &amp; Stems</h3>
            <button
              onClick={() => setShowCreator(true)}
              style={{ background: 'rgba(0,240,255,0.15)', border: '1px solid #00f0ff', color: '#00f0ff', padding: '8px 16px', borderRadius: '999px', fontWeight: 800, cursor: 'pointer' }}
            >
              ➕ Nuovo Post / Equip
            </button>
          </div>

          {posts.map(post => (
            <div key={post.id} className="glass-panel" style={{ padding: '1.5rem', marginBottom: '2rem', border: '1px solid rgba(0,240,255,0.2)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img src={post.avatar} alt={post.author} style={{ width: '46px', height: '46px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #00f0ff' }} />
                  <div>
                    <h4 style={{ margin: 0, fontSize: '1.05rem' }}>{post.author} <span style={{ color: '#00f0ff' }}>✓</span></h4>
                    <span style={{ fontSize: '0.8rem', color: '#00ff88' }}>📍 {post.location} • {post.time}</span>
                  </div>
                </div>
                <span style={{ background: 'rgba(0,240,255,0.14)', border: '1px solid #00f0ff', color: '#00f0ff', padding: '4px 10px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 800 }}>
                  🎛️ {post.equipmentTags?.length || 0} Equip Taggati
                </span>
              </div>

              <div style={{ position: 'relative', borderRadius: '14px', overflow: 'hidden', height: '360px', marginBottom: '1rem' }}>
                <img src={post.images[0]} alt="Studio Rig" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                {post.equipmentTags?.map(tag => (
                  <div
                    key={tag.id}
                    style={{
                      position: 'absolute',
                      left: `${tag.x}%`,
                      top: `${tag.y}%`,
                      transform: 'translate(-50%, -50%)',
                      background: 'rgba(8,12,24,0.9)',
                      border: '1.5px solid #00f0ff',
                      color: '#fff',
                      padding: '5px 11px',
                      borderRadius: '999px',
                      fontSize: '0.75rem',
                      fontWeight: 800
                    }}
                  >
                    🎛️ {tag.name}
                  </div>
                ))}
              </div>

              <div style={{ background: 'rgba(0,255,136,0.06)', border: '1px solid rgba(0,255,136,0.25)', padding: '10px 14px', borderRadius: '10px', marginBottom: '1rem', fontSize: '0.82rem', color: '#00ff88', fontWeight: 700 }}>
                🔌 Signal Chain: {post.signalChainSummary}
              </div>

              <p style={{ lineHeight: 1.55, marginBottom: '1rem', color: '#e2e8f0' }}>{post.content}</p>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', gap: '1.2rem' }}>
                  <span style={{ color: '#ff2a5f', fontWeight: 'bold' }}>❤️ {post.likes}</span>
                  <span style={{ color: '#cbd5e1', fontWeight: 'bold' }}>💬 {post.comments.length} Commenti</span>
                </div>
                <Link href="/feed" style={{ color: '#00f0ff', fontWeight: 800, textDecoration: 'none', fontSize: '0.88rem' }}>
                  Ascolta Stems &amp; Interagisci nel Feed ➔
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Colonna Destra: Dati Finanziari e Tour */}
        <div style={{ flex: '1 1 320px', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="glass-panel" style={{ padding: '1.5rem' }}>
            <h4 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>DJ Token Performance</h4>
            <MarketChart />
          </div>

          <div className="glass-panel" style={{ padding: '1.5rem', border: '1px solid #FFD700', background: 'rgba(255, 215, 0, 0.05)' }}>
            <h4 style={{ marginBottom: '5px', fontSize: '1.2rem', color: '#FFD700' }}>👑 Ultra-VIP Web3 Experience</h4>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-main)', marginBottom: '1rem' }}>
              Tavolo in Console + Studio Masterclass con {djName}
            </p>
            <button className="btn-primary" style={{ width: '100%', padding: '10px', background: 'linear-gradient(90deg, #FFD700, #FFA500)', color: '#000', fontWeight: 'bold' }}>
              Prenota con 15.000 $FPM
            </button>
          </div>
        </div>
      </div>

      {showCreator && (
        <DJCreatorStudioModal
          onClose={() => setShowCreator(false)}
          onPublished={() => setPosts(loadFlowFeedPosts())}
        />
      )}
    </div>
  );
}
