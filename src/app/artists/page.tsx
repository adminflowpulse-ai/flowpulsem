"use client";
import React from 'react';
import Navbar from '@/components/Navbar';
import Link from 'next/link';

const artists = [
  {
    id: 1,
    name: "Davide Squillace",
    genre: "Tech House / Minimal • Circoloco DC10",
    image: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=800&q=80",
    tokenPrice: "1.24",
    marketCap: "142.500",
    slug: "davidesquillace",
    equip: "Xone:96 • Moog Sub 37 • TR-909 • Pultec EQP-1A"
  },
  {
    id: 2,
    name: "Anyma",
    genre: "Melodic Techno • Afterlife / Genesys",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80",
    tokenPrice: "3.40",
    marketCap: "480.000",
    slug: "anyma",
    equip: "Sequential Prophet-6 • Virus TI2 • CDJ-3000"
  },
  {
    id: 3,
    name: "Boris Brejcha",
    genre: "High-Tech Minimal • FCKNG SERIOUS",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80",
    tokenPrice: "2.85",
    marketCap: "390.000",
    slug: "borisbrejcha",
    equip: "Pultec EQP-1A • FlowPulse Oracle • SSL Fusion"
  },
  {
    id: 4,
    name: "Charlotte de Witte",
    genre: "Peak-Time & Acid Techno • KNTXT",
    image: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=800&q=80",
    tokenPrice: "2.60",
    marketCap: "350.000",
    slug: "charlottedewitte",
    equip: "Roland TB-303 • TR-909 • PlayDifferently MODEL 1"
  }
];

export default function ArtistsPage() {
  return (
    <div className="container">
      <Navbar />
      <main style={{ padding: '2rem 0' }}>
        <h1 className="text-gradient" style={{ fontSize: '3rem', marginBottom: '0.6rem', textAlign: 'center' }}>Exclusive Superstar Roster</h1>
        <p style={{ textAlign: 'center', color: 'var(--text-main)', marginBottom: '2.5rem' }}>
          Esplora lo studio, l&apos;equipaggiamento taggato e i Token ufficiali dei Top DJ mondiali. 0% Commissioni Artista.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
          {artists.map(artist => (
            <div key={artist.id} className="glass-panel" style={{ padding: '0', overflow: 'hidden', transition: 'transform 0.3s', border: '1px solid rgba(0,240,255,0.18)' }}>
              <div style={{ height: '220px', backgroundImage: `url(${artist.image})`, backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' }}>
                <span style={{ position: 'absolute', bottom: '10px', left: '10px', background: 'rgba(6,8,17,0.85)', border: '1px solid #00f0ff', color: '#00f0ff', padding: '4px 10px', borderRadius: '999px', fontSize: '0.72rem', fontWeight: 800 }}>
                  🎛️ {artist.equip}
                </span>
              </div>
              <div style={{ padding: '1.5rem' }}>
                <h3 style={{ margin: '0 0 5px 0', fontSize: '1.45rem', display: 'flex', alignItems: 'center', gap: '6px' }}>
                  {artist.name} <span style={{ color: '#00f0ff', fontSize: '1rem' }}>✓</span>
                </h3>
                <p style={{ color: 'var(--accent-secondary)', margin: '0 0 15px 0', fontSize: '0.88rem' }}>{artist.genre}</p>
                
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '15px' }}>
                  <div>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-main)' }}>Token Price</p>
                    <span style={{ fontWeight: 700, color: '#fff' }}>{artist.tokenPrice} <img src="/coin.jpg" alt="FPM" style={{ height: "1em", borderRadius: "50%", verticalAlign: "middle" }} /></span>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ margin: 0, fontSize: '0.8rem', color: 'var(--text-main)' }}>Market Cap</p>
                    <span style={{ fontWeight: 700, color: 'var(--accent-primary)' }}>{artist.marketCap} <img src="/coin.jpg" alt="FPM" style={{ height: "1em", borderRadius: "50%", verticalAlign: "middle" }} /></span>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '8px' }}>
                  <Link href={`/dj/${artist.slug}`} style={{ flex: 1, display: 'block', textAlign: 'center', background: 'var(--accent-gradient)', color: '#fff', padding: '10px', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.88rem' }}>
                    Oval Office DJ
                  </Link>
                  <Link href="/feed" style={{ flex: 1, display: 'block', textAlign: 'center', background: 'rgba(0,240,255,0.14)', border: '1px solid #00f0ff', color: '#00f0ff', padding: '10px', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.88rem' }}>
                    📸 FlowGram Equip
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
