"use client";
import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Navbar from "@/components/Navbar";
import * as Tone from 'tone';
import { useAccount, useBalance } from 'wagmi';
import WalletConnectTrigger, { useFlowPulseAccount } from '@/components/WalletConnectTrigger';
import DJCreatorStudioModal from '@/components/social/DJCreatorStudioModal';
import { loadFlowFeedPosts, FeedPost } from '@/lib/social/FlowFeedStore';

export default function DJDashboard() {
  const { address, isConnected } = useFlowPulseAccount();
  const { data: balanceData } = useBalance({ address });
  const [activeTab, setActiveTab] = useState<'finance' | 'profile' | 'community' | 'live' | 'bookings'>('community');
  const [djFeedPosts, setDjFeedPosts] = useState<FeedPost[]>([]);
  const [isPlayingVinyl, setIsPlayingVinyl] = useState(false);
  const synthRef = useRef<Tone.FMSynth | null>(null);
  const loopRef = useRef<Tone.Loop | null>(null);

  useEffect(() => {
    const syncPosts = () => setDjFeedPosts(loadFlowFeedPosts());
    syncPosts();
    window.addEventListener('flowfeed:updated', syncPosts);
    return () => window.removeEventListener('flowfeed:updated', syncPosts);
  }, []);

  const playVinylMusic = async () => {
    await Tone.start();
    
    if (isPlayingVinyl) {
      Tone.Transport.stop();
      setIsPlayingVinyl(false);
      return;
    }

    if (!synthRef.current) {
      const synth = new Tone.FMSynth().toDestination();
      synthRef.current = synth;
      const loop = new Tone.Loop((time) => {
        synth.triggerAttackRelease("C2", "8n", time);
      }, "4n");
      loopRef.current = loop;
    }

    Tone.Transport.bpm.value = 125;
    Tone.Transport.start();
    loopRef.current?.start(0);
    setIsPlayingVinyl(true);
  };

  return (
    <div className="container" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Navbar />
      
      
      <main style={{ flex: 1, padding: '2rem' }}>
        {!isConnected && (
          <div style={{
            background: 'rgba(27, 97, 255, 0.08)',
            border: '1px solid rgba(27, 97, 255, 0.25)',
            borderRadius: '16px',
            padding: '16px 24px',
            marginBottom: '2rem',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
          }}>
            <div>
              <strong style={{ color: '#00f0ff', fontSize: '1.05rem', display: 'block', marginBottom: '4px' }}>
                🎧 Modalità DJ Studio Attiva
              </strong>
              <span style={{ color: '#ccc', fontSize: '0.9rem' }}>
                Tutte le funzioni sono sbloccate. Connetti il tuo Wallet quando desideri emettere Drop su blockchain o incassare royalty.
              </span>
            </div>
            <WalletConnectTrigger label="Aggiungi Wallet DJ" />
          </div>
        )}

        <h1 className="text-gradient" style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>DJ Control Center</h1>
        <p style={{ color: 'var(--text-main)', marginBottom: '2rem' }}>La tua programmazione interna privata. Gestisci finanze, identità e community.</p>

        {/* Dashboard Navigation */}
        <div style={{ display: 'flex', gap: '1.2rem', flexWrap: 'wrap', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem', marginBottom: '2rem' }}>
          <button 
            onClick={() => setActiveTab('community')}
            style={{ background: activeTab === 'community' ? 'linear-gradient(90deg, rgba(255,0,122,0.2), rgba(0,240,255,0.2))' : 'none', border: activeTab === 'community' ? '1px solid #00f0ff' : 'none', padding: '8px 16px', borderRadius: '999px', color: activeTab === 'community' ? '#00ff88' : 'var(--text-main)', fontWeight: 'bold', fontSize: '1.15rem', cursor: 'pointer' }}
          >
            📸 FlowGram &amp; Equip Studio (Feed DJ)
          </button>
          <button 
            onClick={() => setActiveTab('finance')}
            style={{ background: 'none', border: 'none', color: activeTab === 'finance' ? '#00f0ff' : 'var(--text-main)', fontWeight: activeTab === 'finance' ? 'bold' : 'normal', fontSize: '1.15rem', cursor: 'pointer' }}
          >
            📊 Finanza &amp; Liquidità
          </button>
          <button 
            onClick={() => setActiveTab('profile')}
            style={{ background: 'none', border: 'none', color: activeTab === 'profile' ? '#00f0ff' : 'var(--text-main)', fontWeight: activeTab === 'profile' ? 'bold' : 'normal', fontSize: '1.15rem', cursor: 'pointer' }}
          >
            👤 Profilo Artista &amp; Vetrina
          </button>
          <button 
            onClick={() => setActiveTab('live')}
            style={{ background: 'none', border: 'none', color: activeTab === 'live' ? '#ff3366' : 'var(--text-main)', fontWeight: activeTab === 'live' ? 'bold' : 'normal', fontSize: '1.15rem', cursor: 'pointer' }}
          >
            🔴 Live Rooms
          </button>
          <button 
            onClick={() => setActiveTab('bookings')}
            style={{ background: 'none', border: 'none', color: activeTab === 'bookings' ? '#FFD700' : 'var(--text-main)', fontWeight: activeTab === 'bookings' ? 'bold' : 'normal', fontSize: '1.15rem', cursor: 'pointer' }}
          >
            💎 Bookings (1-on-1)
          </button>
          <button 
            onClick={() => setActiveTab('community')}
            style={{ background: 'none', border: 'none', color: activeTab === 'community' ? '#00f0ff' : 'var(--text-main)', fontWeight: activeTab === 'community' ? 'bold' : 'normal', fontSize: '1.15rem', cursor: 'pointer' }}
          >
            👥 Gestione Community (Instagram Pro)
          </button>
        </div>

                {/* Tab Content: FINANCE */}
        {activeTab === 'finance' && (
          <>
            {/* ZERO COMMISSION BANNER */}
            <div style={{ background: 'linear-gradient(90deg, rgba(0, 240, 255, 0.1), rgba(166, 74, 255, 0.1))', border: '1px solid #00f0ff', borderRadius: '12px', padding: '1.5rem', marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <div>
                <h3 style={{ color: '#00f0ff', margin: '0 0 5px 0', fontSize: '1.2rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '1.5rem' }}>???</span> Garanzia FlowPulseM: 0% Commissioni Artista
                </h3>
                <p style={{ color: 'var(--text-main)', margin: 0, fontSize: '0.95rem' }}>
                  L'utilizzo della piattaforma per te e' <b>gratuito al 100%</b>. Tutte le fee vengono applicate come ricarico direttamente all'acquirente. Il tuo incasso e' puro netto.
                </p>
              </div>
              <div style={{ background: '#00f0ff', color: '#000', padding: '10px 20px', borderRadius: '8px', fontWeight: 'bold', fontSize: '1.1rem', whiteSpace: 'nowrap' }}>
                Fee DJ: 0%
              </div>
            </div>

            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            
            {/* Main Wallet */}
            <div className="glass-panel" style={{ flex: '1 1 300px', padding: '2rem', borderTop: '4px solid #00f0ff' }}>
              <h3 style={{ color: 'var(--text-main)', marginBottom: '1rem', fontSize: '1rem' }}>SALDO TOTALE (WALLET)</h3>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '10px' }}>
                <span style={{ fontSize: '3rem', fontWeight: 'bold' }}>42,500</span>
                <span style={{ color: '#00f0ff', fontWeight: 'bold' }}><img src="/coin.jpg" alt="FPM Coin" style={{ height: "1.2em", borderRadius: "50%", verticalAlign: "middle", margin: "0 5px" }} /></span>
              </div>
              <p style={{ color: '#00ff88', fontSize: '0.9rem' }}>+12.4% questa settimana</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '1.5rem' }}>
                <WalletConnectTrigger label="Aggiungi / Gestisci Wallet" />
                <button className="btn-primary" style={{ width: '100%' }}>Preleva Fondi</button>
              </div>
            </div>

            {/* DJ Coin Status */}
            <div className="glass-panel" style={{ flex: '1 1 300px', padding: '2rem', borderTop: '4px solid #8a2be2' }}>
              <h3 style={{ color: 'var(--text-main)', marginBottom: '1rem', fontSize: '1rem' }}>LA TUA DJ COIN</h3>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '2rem', fontWeight: 'bold' }}><img src="/coin.jpg" alt="FPM Coin" style={{ height: "1.2em", borderRadius: "50%", verticalAlign: "middle", margin: "0 5px" }} /></span>
                <span style={{ fontSize: '1.5rem', color: '#00f0ff' }}>1.24 FPM</span>
              </div>
              <div style={{ marginTop: '1rem', height: '60px', background: 'rgba(255,255,255,0.05)', borderRadius: '8px', display: 'flex', alignItems: 'flex-end', padding: '5px', gap: '5px' }}>
                {/* Mock Chart */}
                <div style={{ flex: 1, background: '#8a2be2', height: '40%' }}></div>
                <div style={{ flex: 1, background: '#8a2be2', height: '50%' }}></div>
                <div style={{ flex: 1, background: '#8a2be2', height: '30%' }}></div>
                <div style={{ flex: 1, background: '#8a2be2', height: '70%' }}></div>
                <div style={{ flex: 1, background: '#8a2be2', height: '90%' }}></div>
                <div style={{ flex: 1, background: '#00f0ff', height: '100%' }}></div>
              </div>
              <p style={{ fontSize: '0.8rem', color: 'var(--text-main)', marginTop: '10px' }}>Market Cap: 142.5K FPM</p>
            </div>

            {/* Track Subcoins */}
            <div className="glass-panel" style={{ flex: '2 1 600px', padding: '2rem', borderTop: '4px solid #ff3366' }}>
              <h3 style={{ color: 'var(--text-main)', marginBottom: '1rem', fontSize: '1rem' }}>SUBCOIN DELLE TUE TRACCE</h3>
              <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', color: '#888' }}>
                    <th style={{ padding: '10px' }}>Traccia</th>
                    <th style={{ padding: '10px' }}>Ticker</th>
                    <th style={{ padding: '10px' }}>Prezzo Attuale</th>
                    <th style={{ padding: '10px' }}>Holders</th>
                  </tr>
                </thead>
                <tbody><tr><td style={{ padding: "15px 10px", fontStyle: "italic", color: "#666", textAlign: "center" }} colSpan={4}>Nessuna traccia pubblicata</td></tr></tbody>
              </table>
            </div>

          </div>
          </>
        )}

        {/* Tab Content: PROFILE */}
        {activeTab === 'profile' && (
          <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
            <div className="glass-panel" style={{ padding: '2rem', flex: 1, minWidth: '300px' }}>
              <h2 style={{ marginBottom: '2rem' }}>Personalizza Vetrina Pubblica</h2>
              <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '5px', color: 'var(--text-main)' }}>Nome d'Arte</label>
                  <input type="text" placeholder="Nome Artista" style={{ width: '100%', padding: '15px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.5)', color: 'white' }} />
                </div>
                
                <div>
                  <label style={{ display: 'block', marginBottom: '5px', color: 'var(--text-main)' }}>Biografia Web3</label>
                  <textarea rows={4} defaultValue="Techno Pioneer. The official Web3 vault." style={{ width: '100%', padding: '15px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.5)', color: 'white' }} />
                </div>

                <div style={{ display: 'flex', gap: '1rem' }}>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: 'var(--text-main)' }}>Ticker DJ Coin Principale</label>
                    <input type="text" defaultValue="VINIL" style={{ width: '100%', padding: '15px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.5)', color: 'white' }} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <label style={{ display: 'block', marginBottom: '5px', color: 'var(--text-main)' }}>Genere Musicale</label>
                    <input type="text" defaultValue="Techno" style={{ width: '100%', padding: '15px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.5)', color: 'white' }} />
                  </div>
                </div>

                <button type="button" className="btn-primary" style={{ padding: '15px', fontSize: '1.1rem', marginTop: '1rem', width: '200px' }}>Salva Profilo</button>
              </form>
            </div>

            <div className="glass-panel" style={{ padding: '2rem', flex: 1, minWidth: '300px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
              <h2 style={{ marginBottom: '1.5rem' }}>Il tuo Merch (Physical + Digital Vault)</h2>
              <p style={{ color: 'var(--text-main)', marginBottom: '2rem' }}>Anteprima pubblica. Clicca il vinile per ascoltare.</p>
              <style>{`
                @keyframes spin-record {
                  from { transform: rotate(0deg); }
                  to { transform: rotate(360deg); }
                }
              `}</style>
              
              {/* Record Player Container */}
              <div style={{ 
                position: 'relative', width: '280px', height: '280px', background: 'linear-gradient(135deg, #2a2a2a, #111)', 
                borderRadius: '15px', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                boxShadow: '0 15px 35px rgba(0,0,0,0.9), inset 0 2px 5px rgba(255,255,255,0.1)',
                marginBottom: '2rem',
                border: '1px solid #333'
              }}>
                {/* The Vinyl Disc */}
                <div 
                  onClick={playVinylMusic}
                  style={{ 
                    width: '240px', height: '240px', borderRadius: '50%', 
                    background: 'repeating-radial-gradient(#0a0a0a 0, #0a0a0a 2px, #1a1a1a 3px, #0a0a0a 4px)',
                    boxShadow: '0 5px 15px rgba(0,0,0,0.8), inset 0 0 10px rgba(0,0,0,1)', 
                    position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center',
                    animation: isPlayingVinyl ? 'spin-record 1.8s linear infinite' : 'none',
                    cursor: 'pointer',
                    overflow: 'hidden'
                  }}
                >
                  {/* Light Reflection Overlay (static relative to the vinyl to simulate realistic shine) */}
                  <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
                    background: 'conic-gradient(from 45deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.15) 15%, rgba(255,255,255,0) 30%, rgba(255,255,255,0) 50%, rgba(255,255,255,0.15) 65%, rgba(255,255,255,0) 80%)',
                    pointerEvents: 'none',
                    mixBlendMode: 'screen'
                  }}></div>
                  
                  {/* Record Label */}
                  <div style={{ width: '85px', height: '85px', borderRadius: '50%', background: 'url(https://via.placeholder.com/150/000000/00f0ff?text=DARK+ROOM)', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', boxShadow: '0 0 8px rgba(0,0,0,0.8)' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: '#ddd', boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.8)' }}></div>
                  </div>
                </div>

                {/* Tonearm (Braccetto) */}
                <div style={{
                  position: 'absolute', top: '15px', right: '15px', width: '30px', height: '160px',
                  transformOrigin: '15px 15px',
                  transform: isPlayingVinyl ? 'rotate(35deg)' : 'rotate(0deg)',
                  transition: 'transform 0.6s cubic-bezier(0.4, 0, 0.2, 1)',
                  pointerEvents: 'none',
                  zIndex: 10,
                  filter: 'drop-shadow(-5px 10px 5px rgba(0,0,0,0.5))'
                }}>
                  {/* Tonearm Base Pivot */}
                  <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'radial-gradient(circle, #eee, #888)', border: '2px solid #222' }}></div>
                  {/* Tonearm Rod */}
                  <div style={{ width: '8px', height: '120px', background: 'linear-gradient(90deg, #999, #eee, #666)', margin: '0 auto', marginTop: '-5px', borderRadius: '4px' }}></div>
                  {/* Tonearm Headshell */}
                  <div style={{ width: '18px', height: '28px', background: 'linear-gradient(135deg, #444, #111)', margin: '0 auto', borderRadius: '2px', transform: 'rotate(25deg) translateY(-5px)', transformOrigin: 'top center', border: '1px solid #555' }}>
                     <div style={{ width: '4px', height: '4px', background: 'red', borderRadius: '50%', margin: '20px auto 0 auto' }}></div>
                  </div>
                </div>
              </div>
              <h3 style={{ margin: '0 0 10px 0' }}>Nessun EP in evidenza</h3>
              <p style={{ color: '#00f0ff', margin: '0 0 15px 0', fontWeight: 'bold' }}>Edizione Limitata Vinile</p>
            </div>
          </div>
        )}

        {/* Tab Content: COMMUNITY / FLOWGRAM DJ CREATOR STUDIO */}
        {activeTab === 'community' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2.2rem' }}>
            {/* Instagram Pro Header del DJ */}
            <div style={{
              background: 'linear-gradient(135deg, rgba(16, 20, 38, 0.96), rgba(9, 12, 24, 0.98))',
              border: '1px solid rgba(0, 240, 255, 0.25)',
              borderRadius: '20px',
              padding: '1.8rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '1.5rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.4rem', flexWrap: 'wrap' }}>
                <div style={{ padding: '4px', borderRadius: '50%', background: 'linear-gradient(45deg, #ff007a, #00f0ff, #00ff88)' }}>
                  <img
                    src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80"
                    alt="DJ Avatar"
                    style={{ width: '92px', height: '92px', borderRadius: '50%', objectFit: 'cover', display: 'block', border: '3px solid #060811' }}
                  />
                </div>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
                    <h2 style={{ margin: 0, fontSize: '1.75rem' }}>Davide Squillace</h2>
                    <span style={{ background: '#00f0ff', color: '#000', borderRadius: '50%', width: '20px', height: '20px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontWeight: 900, fontSize: '0.75rem' }}>✓</span>
                    <span style={{ background: 'rgba(0,255,136,0.14)', border: '1px solid #00ff88', color: '#00ff88', padding: '3px 10px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 800 }}>
                      SUPERSTAR DJ VERIFICATO
                    </span>
                  </div>
                  <p style={{ color: '#94a3b8', margin: '6px 0 12px 0', fontSize: '0.9rem' }}>
                    🎛️ Setup Ufficiale: <strong>Allen &amp; Heath Xone:96 • Moog Sub 37 • Roland TR-909 • Pultec EQP-1A • FlowPulse Oracle</strong>
                  </p>
                  <div style={{ display: 'flex', gap: '24px', flexWrap: 'wrap', fontSize: '0.92rem' }}>
                    <span><strong style={{ color: '#fff', fontSize: '1.08rem' }}>{djFeedPosts.length}</strong> Post &amp; Rigs</span>
                    <span><strong style={{ color: '#00f0ff', fontSize: '1.08rem' }}>148.5K</strong> Follower</span>
                    <span><strong style={{ color: '#00ff88', fontSize: '1.08rem' }}>24</strong> Macchine Taggate</span>
                    <span><strong style={{ color: '#FFD700', fontSize: '1.08rem' }}>1,420</strong> Stems Scaricati</span>
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <Link
                  href="/feed"
                  style={{
                    background: 'linear-gradient(90deg, #00f0ff, #00ff88)',
                    color: '#040814',
                    padding: '12px 22px',
                    borderRadius: '999px',
                    fontWeight: 900,
                    textDecoration: 'none',
                    textAlign: 'center',
                    fontSize: '0.92rem',
                    boxShadow: '0 8px 24px rgba(0, 240, 255, 0.35)'
                  }}
                >
                  🌐 Apri Flow Feed Pubblico (Instagram View)
                </Link>
              </div>
            </div>

            {/* Embedded Pro Creator Studio per il DJ */}
            <DJCreatorStudioModal
              embedded
              onPublished={() => setDjFeedPosts(loadFlowFeedPosts())}
            />

            {/* Griglia Instagram a 3 Colonne dei Post & Equip Pubblicati */}
            <div style={{
              background: 'rgba(14, 18, 32, 0.9)',
              border: '1px solid rgba(255,255,255,0.08)',
              borderRadius: '20px',
              padding: '1.8rem'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.2rem', flexWrap: 'wrap', gap: '10px' }}>
                <h3 style={{ margin: 0, fontSize: '1.3rem', color: '#00f0ff' }}>
                  📱 La Tua Griglia Instagram &amp; Vetrina Equip ({djFeedPosts.length} Contenuti Attivi)
                </h3>
                <Link href="/feed" style={{ color: '#00ff88', fontWeight: 800, fontSize: '0.9rem', textDecoration: 'none' }}>
                  Vedi nel Feed Interattivo ➔
                </Link>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px, 1fr))', gap: '1.2rem' }}>
                {djFeedPosts.map(post => (
                  <div
                    key={post.id}
                    style={{
                      background: '#080b16',
                      borderRadius: '14px',
                      overflow: 'hidden',
                      border: '1px solid rgba(255,255,255,0.1)',
                      display: 'flex',
                      flexDirection: 'column'
                    }}
                  >
                    <div style={{ position: 'relative', height: '240px' }}>
                      <img src={post.images[0]} alt={post.author} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                      <div style={{ position: 'absolute', top: '10px', left: '10px', background: 'rgba(0,0,0,0.8)', padding: '4px 10px', borderRadius: '999px', fontSize: '0.72rem', fontWeight: 800, color: '#00ff88' }}>
                        🎛️ {post.equipmentTags?.length || 0} Equip Taggati
                      </div>
                      {post.audioTrack && (
                        <div style={{ position: 'absolute', bottom: '10px', left: '10px', right: '10px', background: 'rgba(6,8,17,0.88)', padding: '6px 10px', borderRadius: '8px', fontSize: '0.74rem', color: '#00f0ff', fontWeight: 700 }}>
                          🎵 {post.audioTrack.title} ({post.audioTrack.bpm} BPM)
                        </div>
                      )}
                    </div>
                    <div style={{ padding: '12px 14px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div>
                        <div style={{ fontWeight: 800, fontSize: '0.88rem', color: '#fff', marginBottom: '4px' }}>
                          {post.author} <span style={{ color: '#00f0ff' }}>✓</span> • <span style={{ color: '#94a3b8', fontWeight: 500 }}>{post.time}</span>
                        </div>
                        <p style={{ fontSize: '0.8rem', color: '#cbd5e1', margin: '0 0 8px 0', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                          {post.content}
                        </p>
                      </div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '8px', fontSize: '0.78rem', color: '#94a3b8' }}>
                        <span>❤️ {post.likes} • 💬 {post.comments.length}</span>
                        <span style={{ color: '#00ff88', fontWeight: 800 }}>{post.price} FPM</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Tab Content: LIVE ROOMS */}
        {activeTab === 'live' && (
          <div className="glass-panel" style={{ padding: '2rem', maxWidth: '800px', border: '2px solid #ff3366', boxShadow: '0 0 20px rgba(255,51,102,0.2)' }}>
            <h2 style={{ marginBottom: '1.5rem', color: '#ff3366' }}>🔴 Live Rooms (Listening Parties)</h2>
            <p style={{ color: 'var(--text-main)', marginBottom: '2rem' }}>Fai ascoltare le tue tracce in anteprima esclusiva ai tuoi possessori di Token. Nessun link esterno, tutto in-app.</p>
            
            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', marginBottom: '2rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '5px', color: 'var(--text-main)' }}>Titolo dell'Evento Live</label>
                <input type="text" placeholder="Es. Ascolto del nuovo EP in lavorazione..." style={{ width: '100%', padding: '15px', borderRadius: '8px', border: '1px solid rgba(255,51,102,0.5)', background: 'rgba(0,0,0,0.5)', color: 'white' }} />
              </div>

              <div>
                <label style={{ display: 'block', marginBottom: '5px', color: 'var(--text-main)' }}>Token Gate (Requisito di Accesso)</label>
                <select style={{ width: '100%', padding: '15px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)', background: 'rgba(0,0,0,0.5)', color: 'white' }}>
                  <option>Holders di <img src="/coin.jpg" alt="FPM Coin" style={{ height: "1.2em", borderRadius: "50%", verticalAlign: "middle", margin: "0 5px" }} /> (Qualsiasi quantità)</option>
                  <option>Holders di <img src="/coin.jpg" alt="FPM Coin" style={{ height: "1.2em", borderRadius: "50%", verticalAlign: "middle", margin: "0 5px" }} />-DRK (Traccia Singola)</option>
                  <option>VIP Solo Top 10% Holders</option>
                </select>
              </div>
            </form>

            <button 
              onClick={() => alert("Sei ON AIR! I fan riceveranno la notifica per entrare.")}
              style={{ width: '100%', padding: '20px', background: 'linear-gradient(45deg, #ff3366, #ff0000)', border: 'none', borderRadius: '10px', color: 'white', fontSize: '1.5rem', fontWeight: 'bold', cursor: 'pointer', boxShadow: '0 0 20px rgba(255,0,0,0.5)' }}>
              🔴 GO LIVE NOW
            </button>
          </div>
        )}

        {/* Tab Content: BOOKINGS (1-on-1) */}
        {activeTab === 'bookings' && (
          <div style={{ maxWidth: '900px' }}>
            <h2 style={{ marginBottom: '1rem', color: '#FFD700' }}>💎 Gestione Bookings 1-on-1</h2>
            <p style={{ color: 'var(--text-main)', marginBottom: '2rem' }}>Le richieste dei tuoi Superfan di livello Diamond. Trattieni il 100% dell'incasso.</p>
            
            <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem', borderLeft: '4px solid #FFD700' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
                    <h3 style={{ margin: 0 }}>TechnoFan_99</h3>
                    <span style={{ background: '#FFD700', color: 'black', padding: '3px 8px', borderRadius: '12px', fontSize: '0.7rem', fontWeight: 'bold' }}>💎 DIAMOND FAN</span>
                  </div>
                  <p style={{ margin: '0 0 10px 0', fontSize: '1.1rem' }}><strong>Richiesta:</strong> Ascolto & Feedback Tracce (1 Ora)</p>
                  <div style={{ background: 'rgba(0,0,0,0.5)', padding: '15px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', marginBottom: '1rem' }}>
                    <p style={{ margin: 0, fontStyle: 'italic', color: '#ddd' }}>"Ciao VINIL! Sono un tuo fan storico. Vorrei farti ascoltare il mio ultimo EP techno e ricevere qualche tuo consiglio sulle frequenze basse. Grazie!"</p>
                  </div>
                </div>
                <div style={{ textAlign: 'right', minWidth: '150px' }}>
                  <p style={{ margin: '0 0 5px 0', color: 'var(--text-main)', fontSize: '0.9rem' }}>Netto per te:</p>
                  <p style={{ margin: 0, fontSize: '1.8rem', fontWeight: 'bold', color: '#00ff88' }}>500 <img src="/coin.jpg" alt="FPM Coin" style={{ height: "1.2em", borderRadius: "50%", verticalAlign: "middle", margin: "0 5px" }} /></p>
                  <p style={{ margin: '5px 0 0 0', color: 'var(--text-main)', fontSize: '0.8rem' }}>I fondi sono già bloccati.</p>
                </div>
              </div>
              
              <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <button 
                  onClick={() => {
                    const win = window.open('/meet', '_blank');
                    if(win) win.focus();
                  }}
                  style={{ flex: 1, padding: '15px', background: '#00ff88', color: 'black', border: 'none', borderRadius: '8px', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer' }}
                >
                  ✅ Accetta & Avvia Video Call
                </button>
                <button style={{ padding: '15px 30px', background: 'transparent', color: '#ff3366', border: '1px solid #ff3366', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer' }}>
                  âŒ Rifiuta (Rimborsa Fan)
                </button>
              </div>
            </div>
            
            <h3 style={{ marginTop: '3rem', marginBottom: '1.5rem' }}>Storico Sessioni</h3>
            <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem 2rem', borderRadius: '8px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>
                <strong>BerghainLover</strong> - Masterclass
                <p style={{ margin: '5px 0 0 0', fontSize: '0.8rem', color: 'var(--text-main)' }}>Completata: 2 Set 2026</p>
              </div>
              <span style={{ color: '#00ff88', fontWeight: 'bold' }}>+ 500 <img src="/coin.jpg" alt="FPM Coin" style={{ height: "1.2em", borderRadius: "50%", verticalAlign: "middle", margin: "0 5px" }} /></span>
            </div>
          </div>
        )}

      </main>
    </div>
  );
}




