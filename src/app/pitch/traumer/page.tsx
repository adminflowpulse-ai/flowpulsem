"use client";

import React, { useState, useEffect, useCallback } from 'react';
import Link from 'next/link';
import { DECK_COPY, type Lang } from './deckData';

const TONE_BORDER: Record<string, string> = {
  cyan: 'rgba(0,245,212,0.38)',
  violet: 'rgba(168,85,247,0.42)',
  amber: 'rgba(251,191,36,0.42)',
  crimson: 'rgba(255,46,99,0.42)',
  default: 'rgba(148,163,184,0.18)'
};

const TONE_BG: Record<string, string> = {
  cyan: 'linear-gradient(155deg, rgba(0,245,212,0.08), rgba(13,18,32,0.94))',
  violet: 'linear-gradient(155deg, rgba(168,85,247,0.11), rgba(13,18,32,0.94))',
  amber: 'linear-gradient(155deg, rgba(251,191,36,0.09), rgba(13,18,32,0.94))',
  crimson: 'linear-gradient(155deg, rgba(255,46,99,0.09), rgba(13,18,32,0.94))',
  default: 'rgba(16,23,39,0.88)'
};

const TONE_COLOR: Record<string, string> = {
  cyan: '#00f5d4',
  violet: '#d8b4fe',
  amber: '#fbbf24',
  crimson: '#ff6b8f',
  gold: '#fbbf24',
  web3: '#ff6b8f'
};

export default function PitchTraumerPage() {
  const [lang, setLang] = useState<Lang>('en');
  const [slideIdx, setSlideIdx] = useState(0);
  const [scrollView, setScrollView] = useState(false);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const sp = new URLSearchParams(window.location.search);
    const qLang = (sp.get('lang') || '').toLowerCase();
    if (qLang === 'it' || qLang === 'fr' || qLang === 'en') {
      setLang(qLang);
    }
    const updateViewport = () => {
      if (window.innerWidth < 920) {
        setScrollView(true);
        setScale(1);
      } else {
        const s = Math.min((window.innerWidth - 36) / 1280, (window.innerHeight - 108) / 720, 1.32);
        setScale(Math.max(0.45, s));
      }
    };
    updateViewport();
    window.addEventListener('resize', updateViewport);
    return () => window.removeEventListener('resize', updateViewport);
  }, []);

  const totalSlides = 15;
  const goTo = useCallback((i: number) => {
    setSlideIdx(Math.max(0, Math.min(totalSlides - 1, i)));
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (scrollView) return;
      if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        goTo(slideIdx + 1);
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goTo(slideIdx - 1);
      } else if (e.key === 'Home') {
        goTo(0);
      } else if (e.key === 'End') {
        goTo(totalSlides - 1);
      } else if (e.key.toLowerCase() === 'g') {
        setOverviewOpen(v => !v);
      } else if (e.key === 'Escape') {
        setOverviewOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [slideIdx, scrollView, goTo]);

  const copy = DECK_COPY[lang];

  const cardStyle = (tone: string = 'default', extra?: React.CSSProperties): React.CSSProperties => ({
    background: TONE_BG[tone] || TONE_BG.default,
    border: `1px solid ${TONE_BORDER[tone] || TONE_BORDER.default}`,
    borderRadius: 14,
    padding: '15px 18px',
    ...extra
  });

  const SlideFrame = ({
    index,
    pill,
    isWeb3 = false,
    pillTone = 'cyan',
    footer,
    children
  }: {
    index: number;
    pill: string;
    isWeb3?: boolean;
    pillTone?: 'cyan' | 'crimson' | 'violet' | 'amber';
    footer: string;
    children: React.ReactNode;
  }) => {
    const active = scrollView || slideIdx === index;
    if (!active) return null;
    const pCol = TONE_COLOR[pillTone] || '#00f5d4';
    return (
      <section
        className="fp-traumer-slide"
        style={{
          width: scrollView ? '100%' : 1280,
          maxWidth: scrollView ? 1100 : 1280,
          minHeight: scrollView ? 'auto' : 720,
          height: scrollView ? 'auto' : 720,
          margin: scrollView ? '0 auto 28px auto' : 0,
          padding: scrollView ? '24px 20px' : '32px 54px 22px 54px',
          background: '#06080f',
          backgroundImage:
            'linear-gradient(rgba(148,163,184,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.03) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
          borderRadius: scrollView ? 14 : 10,
          border: '1px solid rgba(255,255,255,0.09)',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          overflow: 'hidden',
          boxSizing: 'border-box'
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 8,
            marginBottom: 14,
            paddingBottom: 10,
            borderBottom: '1px solid rgba(148,163,184,0.16)',
            flexShrink: 0
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 9, fontWeight: 800, fontSize: 12.5, letterSpacing: '1.6px', color: '#cbd5e1' }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: isWeb3 ? '#ff2e63' : '#00f5d4',
                boxShadow: `0 0 10px ${isWeb3 ? '#ff2e63' : '#00f5d4'}`
              }}
            />
            {isWeb3 ? 'FLOWPULSEM WEB3 ECOSYSTEM' : 'FLOWPULSE PRO DAW'}
          </div>
          <span
            style={{
              fontFamily: 'var(--font-geist-mono), monospace',
              fontSize: 10.5,
              fontWeight: 700,
              padding: '4px 11px',
              borderRadius: 999,
              border: `1px solid ${pCol}`,
              color: pCol,
              background: 'rgba(15,23,42,0.85)',
              letterSpacing: '0.6px'
            }}
          >
            {pill}
          </span>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>{children}</div>

        <div
          style={{
            marginTop: 'auto',
            paddingTop: 12,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontFamily: 'var(--font-geist-mono), monospace',
            fontSize: 10.5,
            color: '#94a3b8',
            flexShrink: 0
          }}
        >
          <span>{footer}</span>
          <span style={{ color: isWeb3 ? '#ff6b8f' : '#00f5d4', fontWeight: 700 }}>
            {String(index + 1).padStart(2, '0')} / 15
          </span>
        </div>
      </section>
    );
  };

  const titleStyle: React.CSSProperties = {
    fontSize: scrollView ? 24 : 28,
    fontWeight: 800,
    lineHeight: 1.15,
    letterSpacing: '-0.5px',
    margin: '0 0 6px 0',
    color: '#fff'
  };

  const subStyle: React.CSSProperties = {
    fontSize: scrollView ? 13.5 : 14.2,
    color: '#cbd5e1',
    lineHeight: 1.42,
    margin: '0 0 14px 0',
    maxWidth: 1040
  };

  const gridCols = (cols: string): React.CSSProperties => ({
    display: 'grid',
    gridTemplateColumns: scrollView ? '1fr' : cols,
    gap: 16
  });

  const cyanGrad: React.CSSProperties = {
    background: 'linear-gradient(90deg, #00f5d4, #38bdf8)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  };

  const web3Grad: React.CSSProperties = {
    background: 'linear-gradient(90deg, #a855f7, #ff2e63)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent'
  };

  return (
    <div
      style={{
        position: scrollView ? 'relative' : 'fixed',
        inset: scrollView ? undefined : 0,
        minHeight: '100vh',
        zIndex: 9990,
        background:
          'radial-gradient(circle at 18% 18%, rgba(0,245,212,0.07), transparent 42%), radial-gradient(circle at 82% 82%, rgba(168,85,247,0.09), transparent 42%), #03050a',
        color: '#f8fafc',
        fontFamily: 'var(--font-geist-sans), Inter, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        paddingBottom: scrollView ? 90 : 0
      }}
    >
      {/* Top Progress Strip */}
      {!scrollView && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, height: 3, background: 'rgba(255,255,255,0.07)', zIndex: 9999 }}>
          <div
            style={{
              height: '100%',
              width: `${((slideIdx + 1) / totalSlides) * 100}%`,
              background: 'linear-gradient(90deg, #00f5d4, #a855f7, #ff2e63)',
              transition: 'width 0.22s ease'
            }}
          />
        </div>
      )}

      {/* Top Language & Mode Bar */}
      <div
        className="fp-no-print"
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 10,
          padding: '10px 20px',
          background: 'rgba(6,8,15,0.9)',
          borderBottom: '1px solid rgba(255,255,255,0.08)',
          backdropFilter: 'blur(10px)',
          position: scrollView ? 'sticky' : 'relative',
          top: 0,
          zIndex: 9995
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <Link
            href="/"
            style={{
              color: '#00f5d4',
              textDecoration: 'none',
              fontWeight: 800,
              fontSize: 13,
              letterSpacing: '1px'
            }}
          >
            ← FLOWPULSEM
          </Link>
          <span style={{ color: '#475569' }}>|</span>
          <span style={{ fontSize: 12, fontWeight: 700, color: '#e2e8f0' }}>
            FlowPulse Pro × <span style={{ color: '#00f5d4' }}>TRAUMER</span>
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          {(['en', 'fr', 'it'] as Lang[]).map((code) => (
            <button
              key={code}
              type="button"
              onClick={() => setLang(code)}
              style={{
                padding: '4px 10px',
                borderRadius: 999,
                fontSize: 11.5,
                fontWeight: 800,
                cursor: 'pointer',
                border: lang === code ? '1px solid #00f5d4' : '1px solid rgba(255,255,255,0.14)',
                background: lang === code ? 'rgba(0,245,212,0.18)' : 'rgba(255,255,255,0.05)',
                color: lang === code ? '#00f5d4' : '#cbd5e1'
              }}
            >
              {code === 'en' ? '🇬🇧 EN' : code === 'fr' ? '🇫🇷 FR' : '🇮🇹 IT'}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setScrollView(v => !v)}
            style={{
              padding: '4px 10px',
              borderRadius: 999,
              fontSize: 11.5,
              fontWeight: 700,
              cursor: 'pointer',
              border: '1px solid rgba(168,85,247,0.45)',
              background: 'rgba(168,85,247,0.15)',
              color: '#e9d5ff'
            }}
          >
            {scrollView ? copy.ui.slideMode : copy.ui.scrollMode}
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            style={{
              padding: '4px 10px',
              borderRadius: 999,
              fontSize: 11.5,
              fontWeight: 700,
              cursor: 'pointer',
              border: '1px solid rgba(0,245,212,0.45)',
              background: 'rgba(0,245,212,0.12)',
              color: '#00f5d4'
            }}
          >
            {copy.ui.printPdf}
          </button>
        </div>
      </div>

      {/* Main Stage */}
      <div
        style={{
          flex: 1,
          display: scrollView ? 'block' : 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: scrollView ? '20px 14px' : '8px 0 48px 0',
          overflow: scrollView ? 'visible' : 'hidden'
        }}
      >
        <div
          style={{
            transform: scrollView ? 'none' : `scale(${scale})`,
            transformOrigin: 'center center',
            boxShadow: scrollView ? 'none' : '0 30px 90px rgba(0,0,0,0.85)'
          }}
        >
          {/* SLIDE 01 — COVER */}
          <SlideFrame index={0} pill={copy.s1.pill} footer={copy.s1.footer}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', maxWidth: 860, position: 'relative' }}>
              <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 12.5, letterSpacing: '2.2px', color: '#00f5d4', marginBottom: 14 }}>
                {copy.s1.eyebrow}
              </div>
              <h1 style={{ fontSize: scrollView ? 38 : 58, fontWeight: 900, lineHeight: 1.03, letterSpacing: '-1.5px', margin: '0 0 18px 0', color: '#fff' }}>
                FLOWPULSE PRO <span style={cyanGrad}>×</span>
                <br />
                TRAUMER
              </h1>
              <p style={{ fontSize: scrollView ? 16 : 19.5, color: '#e2e8f0', lineHeight: 1.46, margin: '0 0 24px 0', maxWidth: 760 }}>
                {copy.s1.subBefore}
                <strong style={{ color: '#00f5d4' }}>{copy.s1.subCyan}</strong>
                {copy.s1.subMid}
                <strong style={{ color: '#ff6b8f' }}>{copy.s1.subPink}</strong>
                {copy.s1.subAfter}
              </p>
              <div style={gridCols('1fr 1fr')}>
                <div style={cardStyle('cyan')}>
                  <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: '#00f5d4', marginBottom: 6 }}>{copy.s1.p1Kicker}</div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', marginBottom: 5 }}>{copy.s1.p1Title}</div>
                  <div style={{ fontSize: 12.5, color: '#cbd5e1', lineHeight: 1.45 }}>{copy.s1.p1Body}</div>
                </div>
                <div style={cardStyle('violet')}>
                  <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: '#d8b4fe', marginBottom: 6 }}>{copy.s1.p2Kicker}</div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', marginBottom: 5 }}>{copy.s1.p2Title}</div>
                  <div style={{ fontSize: 12.5, color: '#cbd5e1', lineHeight: 1.45 }}>{copy.s1.p2Body}</div>
                </div>
              </div>
            </div>
          </SlideFrame>

          {/* SLIDE 02 — WHY TRAUMER */}
          <SlideFrame index={1} pill={copy.s2.pill} footer={copy.s2.footer}>
            <h2 style={titleStyle}>
              {copy.s2.titleA}
              <span style={cyanGrad}>{copy.s2.titleB}</span>
            </h2>
            <p style={subStyle}>{copy.s2.sub}</p>
            <div style={{ ...gridCols('1.15fr 0.85fr'), flex: 1 }}>
              <div style={cardStyle('default', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between' })}>
                <div>
                  <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: '#00f5d4', marginBottom: 6 }}>{copy.s2.kicker}</div>
                  <div style={{ fontSize: 19, fontWeight: 800, color: '#fff', marginBottom: 10 }}>{copy.s2.cardTitle}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                    {copy.s2.bullets.map(([head, body], i) => (
                      <div key={i} style={{ fontSize: 13.2, color: '#cbd5e1', lineHeight: 1.45 }}>
                        <span style={{ color: '#00f5d4', fontWeight: 800 }}>▸ </span>
                        <strong style={{ color: '#fff' }}>{head}</strong> {body}
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginTop: 12 }}>
                  {['gettraum', 'Tatum', 'Roman Poncet', 'Jinger', 'Ableton Hybrid', 'Rex Club · Fabric'].map(t => (
                    <span key={t} style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, padding: '3px 9px', borderRadius: 6, background: 'rgba(15,23,42,0.9)', border: '1px solid rgba(148,163,184,0.25)', color: '#e2e8f0' }}>{t}</span>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                <div style={cardStyle('cyan', { flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' })}>
                  <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: '#00f5d4', marginBottom: 8 }}>{copy.s2.quoteKicker}</div>
                  <div style={{ fontSize: 19, fontWeight: 800, color: '#fff', lineHeight: 1.35, marginBottom: 12 }}>{copy.s2.quote}</div>
                  <div style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.46 }}>
                    {copy.s2.quoteBodyA}
                    <strong style={{ color: '#fff' }}>{copy.s2.quoteBodyBold}</strong>
                    {copy.s2.quoteBodyB}
                    <strong style={{ color: '#00f5d4' }}>{copy.s2.quoteBodyCyan}</strong>
                  </div>
                </div>
                <div style={cardStyle('amber')}>
                  <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: '#fbbf24', marginBottom: 5 }}>{copy.s2.meetKicker}</div>
                  <div style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.45 }}>{copy.s2.meetBody}</div>
                </div>
              </div>
            </div>
          </SlideFrame>

          {/* SLIDE 03 — CLASSIC DAW DISADVANTAGES */}
          <SlideFrame index={2} pill={copy.s3.pill} pillTone="crimson" footer={copy.s3.footer}>
            <h2 style={titleStyle}>
              {copy.s3.titleA}
              <span style={{ color: '#ff5c85' }}>{copy.s3.titleB}</span>
            </h2>
            <p style={subStyle}>{copy.s3.sub}</p>
            <div style={{ ...gridCols('repeat(3, 1fr)'), flex: 1 }}>
              {copy.s3.cards.map((c, i) => (
                <div key={i} style={cardStyle('crimson')}>
                  <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: '#ff6b8f', marginBottom: 6 }}>{c.kicker}</div>
                  <div style={{ fontSize: 16.5, fontWeight: 800, color: '#fff', marginBottom: 7 }}>{c.title}</div>
                  <div style={{ fontSize: 12.8, color: '#cbd5e1', lineHeight: 1.46 }}>{c.text}</div>
                </div>
              ))}
            </div>
          </SlideFrame>

          {/* SLIDE 04 — ARCHITECTURE */}
          <SlideFrame index={3} pill={copy.s4.pill} footer={copy.s4.footer}>
            <h2 style={titleStyle}>
              {copy.s4.titleA}
              <span style={cyanGrad}>{copy.s4.titleCyan}</span>
              {copy.s4.titleB}
            </h2>
            <p style={subStyle}>{copy.s4.sub}</p>
            <div style={{ ...gridCols('repeat(3, 1fr)'), marginBottom: 14 }}>
              {copy.s4.layers.map((l, i) => (
                <div key={i} style={cardStyle(l.tone, { display: 'flex', flexDirection: 'column', justifyContent: 'space-between' })}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: TONE_COLOR[l.tone], marginBottom: 6 }}>{l.kicker}</div>
                    <div style={{ fontSize: 16.5, fontWeight: 800, color: '#fff', marginBottom: 7 }}>{l.title}</div>
                    <div style={{ fontSize: 12.8, color: '#cbd5e1', lineHeight: 1.46 }}>{l.text}</div>
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 12 }}>
                    {l.tags.map(t => (
                      <span key={t} style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, padding: '3px 8px', borderRadius: 6, background: 'rgba(15,23,42,0.9)', border: '1px solid rgba(148,163,184,0.25)', color: '#e2e8f0' }}>{t}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div style={gridCols('repeat(4, 1fr)')}>
              {copy.s4.stats.map((st, i) => (
                <div key={i} style={cardStyle('default', { padding: '13px 15px' })}>
                  <div style={{ fontSize: 28, fontWeight: 900, color: TONE_COLOR[st.tone], marginBottom: 4 }}>{st.num}</div>
                  <div style={{ fontSize: 12, color: '#cbd5e1', lineHeight: 1.4 }}>{st.text}</div>
                </div>
              ))}
            </div>
          </SlideFrame>

          {/* SLIDE 05 — ORACLE AI */}
          <SlideFrame index={4} pill={copy.s5.pill} footer={copy.s5.footer}>
            <h2 style={titleStyle}>
              {copy.s5.titleA}
              <span style={cyanGrad}>{copy.s5.titleCyan}</span>
              {copy.s5.titleB}
            </h2>
            <p style={subStyle}>{copy.s5.sub}</p>
            <div style={{ ...gridCols('1fr 1fr'), flex: 1 }}>
              <div style={cardStyle('crimson', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between' })}>
                <div>
                  <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: '#ff6b8f', marginBottom: 6 }}>{copy.s5.badKicker}</div>
                  <div style={{ fontSize: 19, fontWeight: 800, color: '#fff', marginBottom: 12 }}>{copy.s5.badTitle}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                    {copy.s5.badList.map(([h, b], i) => (
                      <div key={i} style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.45 }}>
                        <span style={{ color: '#ff2e63', fontWeight: 800 }}>✕ </span>
                        <strong style={{ color: '#fff' }}>{h}</strong> {b}
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 11, color: '#ff8fa8', paddingTop: 10, borderTop: '1px solid rgba(255,46,99,0.22)' }}>{copy.s5.badFoot}</div>
              </div>
              <div style={cardStyle('cyan', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between' })}>
                <div>
                  <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: '#00f5d4', marginBottom: 6 }}>{copy.s5.goodKicker}</div>
                  <div style={{ fontSize: 19, fontWeight: 800, color: '#fff', marginBottom: 12 }}>{copy.s5.goodTitle}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                    {copy.s5.goodList.map(([h, b], i) => (
                      <div key={i} style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.45 }}>
                        <span style={{ color: '#00f5d4', fontWeight: 800 }}>▸ </span>
                        <strong style={{ color: '#fff' }}>{h}</strong> {b}
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 11, color: '#00f5d4', paddingTop: 10, borderTop: '1px solid rgba(0,245,212,0.25)' }}>{copy.s5.goodFoot}</div>
              </div>
            </div>
          </SlideFrame>

          {/* SLIDE 06 — SPEED ACCELERATION */}
          <SlideFrame index={5} pill={copy.s6.pill} footer={copy.s6.footer}>
            <h2 style={titleStyle}>
              {copy.s6.titleA}
              <span style={cyanGrad}>{copy.s6.titleCyan}</span>
            </h2>
            <p style={subStyle}>{copy.s6.sub}</p>
            <div style={{ ...gridCols('1.18fr 0.82fr'), flex: 1, alignItems: 'center' }}>
              <div style={cardStyle('default', { padding: '18px 22px' })}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 14 }}>
                  <span style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: '#fff' }}>{copy.s6.chartHead}</span>
                  <div style={{ display: 'flex', gap: 12, fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5 }}>
                    <span style={{ color: '#ff5c85' }}>{copy.s6.legOld}</span>
                    <span style={{ color: '#00f5d4' }}>{copy.s6.legNew}</span>
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                  {copy.s6.bars.map((b, i) => (
                    <div key={i}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.2, fontWeight: 600, marginBottom: 4 }}>
                        <span style={{ color: '#fff' }}>{b.label}</span>
                        <span style={{ fontFamily: 'var(--font-geist-mono), monospace', color: b.gold ? '#fbbf24' : '#00f5d4' }}>{b.delta}</span>
                      </div>
                      <div style={{ height: 10, background: 'rgba(148,163,184,0.12)', borderRadius: 5, overflow: 'hidden', marginBottom: 3 }}>
                        <div style={{ width: `${b.oldPct}%`, height: '100%', background: 'linear-gradient(90deg, #ff2e63, #f97316)', opacity: b.gold ? 0.5 : 1 }} />
                      </div>
                      <div style={{ height: 10, background: 'rgba(148,163,184,0.12)', borderRadius: 5, overflow: 'hidden' }}>
                        <div style={{ width: `${b.newPct}%`, height: '100%', background: b.gold ? 'linear-gradient(90deg, #fbbf24, #00f5d4)' : 'linear-gradient(90deg, #00f5d4, #38bdf8)' }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {copy.s6.metrics.map((m, i) => (
                  <div key={i} style={cardStyle(m.tone)}>
                    <div style={{ fontSize: 32, fontWeight: 900, color: TONE_COLOR[m.tone], lineHeight: 1, marginBottom: 4 }}>{m.big}</div>
                    <div style={{ fontSize: 15.5, fontWeight: 800, color: '#fff', marginBottom: 4 }}>{m.title}</div>
                    <div style={{ fontSize: 12.5, color: '#cbd5e1', lineHeight: 1.42 }}>{m.text}</div>
                  </div>
                ))}
              </div>
            </div>
          </SlideFrame>

          {/* SLIDE 07 — MINIMAL GROOVE & IN-PLACE SURGERY */}
          <SlideFrame index={6} pill={copy.s7.pill} footer={copy.s7.footer}>
            <h2 style={titleStyle}>
              {copy.s7.titleA}
              <span style={cyanGrad}>{copy.s7.titleCyan}</span>
            </h2>
            <p style={subStyle}>{copy.s7.sub}</p>
            <div style={{ ...gridCols('1fr 1fr'), flex: 1 }}>
              <div style={cardStyle('cyan', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between' })}>
                <div>
                  <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: '#00f5d4', marginBottom: 5 }}>{copy.s7.leftKicker}</div>
                  <div style={{ fontSize: 17.5, fontWeight: 800, color: '#fff', marginBottom: 12 }}>{copy.s7.leftTitle}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                    {copy.s7.rows.map((r, ri) => (
                      <div key={ri}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, color: r.color, marginBottom: 4 }}>
                          <span>{r.name}</span>
                          <span>{r.tag}</span>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(16, 1fr)', gap: 4 }}>
                          {Array.from({ length: 16 }).map((_, st) => {
                            const on = r.steps.includes(st);
                            return (
                              <div
                                key={st}
                                style={{
                                  height: 20,
                                  borderRadius: 4,
                                  background: on ? r.color : 'rgba(148,163,184,0.1)',
                                  border: `1px solid ${on ? r.color : 'rgba(148,163,184,0.14)'}`,
                                  transform: r.swing && on ? 'translateX(2px)' : undefined
                                }}
                              />
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ fontSize: 12.2, color: '#cbd5e1', marginTop: 12 }}>{copy.s7.leftFoot}</div>
              </div>
              <div style={cardStyle('default', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between' })}>
                <div>
                  <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: '#fbbf24', marginBottom: 5 }}>{copy.s7.rightKicker}</div>
                  <div style={{ fontSize: 17.5, fontWeight: 800, color: '#fff', marginBottom: 8 }}>{copy.s7.rightTitle}</div>
                  <div style={{ fontSize: 12.8, color: '#cbd5e1', marginBottom: 12 }}>{copy.s7.rightIntro}</div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
                    {copy.s7.cmds.map((c, ci) => (
                      <div key={ci} style={{ background: '#070b14', borderLeft: `3px solid ${c.border}`, padding: '9px 12px', borderRadius: 8 }}>
                        <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 11.8, color: '#fff', fontWeight: 600 }}>{c.q}</div>
                        <div style={{ fontSize: 11.5, color: '#94a3b8', marginTop: 3 }}>{c.a}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.8, color: '#fbbf24', marginTop: 10 }}>{copy.s7.rightFoot}</div>
              </div>
            </div>
          </SlideFrame>

          {/* SLIDE 08 — STRING NEURONS & LIVE MIC */}
          <SlideFrame index={7} pill={copy.s8.pill} footer={copy.s8.footer}>
            <h2 style={titleStyle}>
              <span style={cyanGrad}>{copy.s8.titleCyan}</span>
              {copy.s8.titleB}
            </h2>
            <p style={subStyle}>{copy.s8.sub}</p>
            <div style={{ ...gridCols('repeat(3, 1fr)'), flex: 1 }}>
              <div style={cardStyle('cyan')}>
                <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: '#00f5d4', marginBottom: 6 }}>{copy.s8.c1Kicker}</div>
                <div style={{ fontSize: 17.5, fontWeight: 800, color: '#fff', marginBottom: 8 }}>{copy.s8.c1Title}</div>
                <div style={{ fontSize: 12.8, color: '#cbd5e1', marginBottom: 10, lineHeight: 1.45 }}>{copy.s8.c1Intro}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {copy.s8.c1List.map((t, i) => (
                    <div key={i} style={{ fontSize: 12.6, color: '#cbd5e1' }}><span style={{ color: '#00f5d4' }}>▸ </span>{t}</div>
                  ))}
                </div>
              </div>
              <div style={cardStyle('amber')}>
                <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: '#fbbf24', marginBottom: 6 }}>{copy.s8.c2Kicker}</div>
                <div style={{ fontSize: 17.5, fontWeight: 800, color: '#fff', marginBottom: 8 }}>{copy.s8.c2Title}</div>
                <div style={{ fontSize: 12.8, color: '#cbd5e1', marginBottom: 10, lineHeight: 1.45 }}>{copy.s8.c2Intro}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7, marginBottom: 10 }}>
                  {copy.s8.snaps.map((s, i) => (
                    <div key={i} style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 11.2, padding: '7px 10px', borderRadius: 6, background: i === 0 ? 'rgba(251,191,36,0.16)' : 'rgba(15,23,42,0.85)', border: `1px solid ${i === 0 ? 'rgba(251,191,36,0.45)' : 'rgba(148,163,184,0.18)'}`, color: i === 0 ? '#fde68a' : '#cbd5e1' }}>{s}</div>
                  ))}
                </div>
                <div style={{ fontSize: 12.2, color: '#cbd5e1' }}>{copy.s8.c2Foot}</div>
              </div>
              <div style={cardStyle('violet')}>
                <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: '#d8b4fe', marginBottom: 6 }}>{copy.s8.c3Kicker}</div>
                <div style={{ fontSize: 17.5, fontWeight: 800, color: '#fff', marginBottom: 8 }}>{copy.s8.c3Title}</div>
                <div style={{ fontSize: 12.8, color: '#cbd5e1', marginBottom: 10, lineHeight: 1.45 }}>{copy.s8.c3Intro}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {copy.s8.c3List.map(([h, b], i) => (
                    <div key={i} style={{ fontSize: 12.6, color: '#cbd5e1', lineHeight: 1.42 }}>
                      <span style={{ color: '#c084fc' }}>▸ </span>
                      <strong style={{ color: '#fff' }}>{h}</strong> {b}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </SlideFrame>

          {/* SLIDE 09 — WEB VOCAL EXTRACTION */}
          <SlideFrame index={8} pill={copy.s9.pill} footer={copy.s9.footer}>
            <h2 style={titleStyle}>
              {copy.s9.titleA}
              <span style={cyanGrad}>{copy.s9.titleCyan}</span>
            </h2>
            <p style={subStyle}>{copy.s9.sub}</p>
            <div style={{ ...gridCols('repeat(4, 1fr)'), marginBottom: 16 }}>
              {copy.s9.steps.map((st, i) => (
                <div key={i} style={{ background: 'rgba(15,23,42,0.9)', border: `1px solid ${st.border}`, borderRadius: 12, padding: '14px 15px' }}>
                  <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: st.border, marginBottom: 5 }}>{st.num}</div>
                  <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', marginBottom: 6 }}>{st.title}</div>
                  <div style={{ fontSize: 12.2, color: '#cbd5e1', lineHeight: 1.44 }}>{st.text}</div>
                </div>
              ))}
            </div>
            <div style={{ ...gridCols('1fr 1fr'), flex: 1 }}>
              <div style={cardStyle('cyan', { display: 'flex', flexDirection: 'column', justifyContent: 'center' })}>
                <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: '#00f5d4', marginBottom: 5 }}>{copy.s9.exKicker}</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', marginBottom: 7 }}>{copy.s9.exTitle}</div>
                <div style={{ fontSize: 12.8, color: '#cbd5e1', lineHeight: 1.48 }}>{copy.s9.exText}</div>
              </div>
              <div style={cardStyle('default', { display: 'flex', flexDirection: 'column', justifyContent: 'center' })}>
                <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: '#fbbf24', marginBottom: 5 }}>{copy.s9.uKicker}</div>
                <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', marginBottom: 8 }}>{copy.s9.uTitle}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {copy.s9.uList.map((t, i) => (
                    <div key={i} style={{ fontSize: 12.6, color: '#cbd5e1' }}><span style={{ color: '#fbbf24' }}>▸ </span>{t}</div>
                  ))}
                </div>
              </div>
            </div>
          </SlideFrame>

          {/* SLIDE 10 — COMPARISON TABLE */}
          <SlideFrame index={9} pill={copy.s10.pill} footer={copy.s10.footer}>
            <h2 style={titleStyle}>
              {copy.s10.titleA}
              <span style={cyanGrad}>{copy.s10.titleCyan}</span>
            </h2>
            <p style={subStyle}>{copy.s10.sub}</p>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 12.3, background: 'rgba(13,18,32,0.85)', borderRadius: 12, overflow: 'hidden', border: '1px solid rgba(148,163,184,0.18)' }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: 'left', padding: '10px 13px', fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, color: '#94a3b8', background: 'rgba(15,23,42,0.96)' }}>{copy.s10.headers[0]}</th>
                    <th style={{ textAlign: 'left', padding: '10px 13px', fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, color: '#94a3b8', background: 'rgba(15,23,42,0.96)' }}>{copy.s10.headers[1]}</th>
                    <th style={{ textAlign: 'left', padding: '10px 13px', fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, color: '#00f5d4', background: 'rgba(0,245,212,0.11)' }}>{copy.s10.headers[2]}</th>
                  </tr>
                </thead>
                <tbody>
                  {copy.s10.rows.map(([feat, oldVal, newVal, st], i) => (
                    <tr key={i} style={{ borderTop: '1px solid rgba(148,163,184,0.1)' }}>
                      <td style={{ padding: '7.5px 13px', fontWeight: 700, color: '#fff' }}>{feat}</td>
                      <td style={{ padding: '7.5px 13px', color: st === 'no' ? '#ff8fa8' : st === 'mid' ? '#fcd34d' : '#6ee7b7' }}>{oldVal}</td>
                      <td style={{ padding: '7.5px 13px', background: 'rgba(0,245,212,0.055)', color: '#ccfbf1', fontWeight: 600 }}>{newVal}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div style={{ marginTop: 10, padding: '10px 16px', borderRadius: 10, background: 'rgba(0,245,212,0.08)', border: '1px solid rgba(0,245,212,0.3)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 }}>
                <span style={{ fontSize: 13, color: '#fff', fontWeight: 600 }}>{copy.s10.banner}</span>
                <span style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 11, color: '#00f5d4', fontWeight: 700 }}>{copy.s10.bannerNext}</span>
              </div>
            </div>
          </SlideFrame>

          {/* SLIDE 11 — FLOWPULSEM WEB ECOSYSTEM */}
          <SlideFrame index={10} pill={copy.s11.pill} isWeb3 pillTone="violet" footer={copy.s11.footer}>
            <h2 style={titleStyle}>
              {copy.s11.titleA}
              <span style={web3Grad}>{copy.s11.titleWeb3}</span>
            </h2>
            <p style={subStyle}>{copy.s11.sub}</p>
            <div style={{ ...gridCols('1fr 1fr'), marginBottom: 14 }}>
              <div style={cardStyle('crimson')}>
                <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: '#ff6b8f', marginBottom: 5 }}>{copy.s11.w2Kicker}</div>
                <div style={{ fontSize: 16.5, fontWeight: 800, color: '#fff', marginBottom: 6 }}>{copy.s11.w2Title}</div>
                <div style={{ fontSize: 12.8, color: '#cbd5e1', lineHeight: 1.46 }}>{copy.s11.w2Text}</div>
              </div>
              <div style={cardStyle('violet')}>
                <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: '#d8b4fe', marginBottom: 5 }}>{copy.s11.w3Kicker}</div>
                <div style={{ fontSize: 16.5, fontWeight: 800, color: '#fff', marginBottom: 6 }}>{copy.s11.w3Title}</div>
                <div style={{ fontSize: 12.8, color: '#cbd5e1', lineHeight: 1.46 }}>{copy.s11.w3Text}</div>
              </div>
            </div>
            <div style={{ ...gridCols('repeat(4, 1fr)'), flex: 1 }}>
              {copy.s11.mods.map((m, i) => (
                <div key={i} style={cardStyle('default', { display: 'flex', flexDirection: 'column', justifyContent: 'space-between' })}>
                  <div>
                    <div style={{ fontSize: 22, marginBottom: 6 }}>{m.icon}</div>
                    <div style={{ fontSize: 15, fontWeight: 800, color: '#fff', marginBottom: 5 }}>{m.title}</div>
                    <div style={{ fontSize: 12.2, color: '#cbd5e1', lineHeight: 1.42 }}>{m.text}</div>
                  </div>
                  <span style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, color: '#00f5d4', marginTop: 10 }}>{m.route}</span>
                </div>
              ))}
            </div>
          </SlideFrame>

          {/* SLIDE 12 — CRYPTO ECONOMY & $FPM */}
          <SlideFrame index={11} pill={copy.s12.pill} isWeb3 pillTone="violet" footer={copy.s12.footer}>
            <h2 style={titleStyle}>
              {copy.s12.titleA}
              <span style={web3Grad}>{copy.s12.titleWeb3}</span>
              {copy.s12.titleB}
            </h2>
            <p style={subStyle}>{copy.s12.sub}</p>
            <div style={{ ...gridCols('repeat(3, 1fr)'), marginBottom: 14 }}>
              {copy.s12.heroes.map((h, i) => (
                <div key={i} style={cardStyle(h.tone, { textAlign: 'center', padding: '16px 14px' })}>
                  <div style={{ fontSize: 38, fontWeight: 900, color: TONE_COLOR[h.tone], lineHeight: 1.05, marginBottom: 5 }}>{h.big}</div>
                  <div style={{ fontSize: 15.5, fontWeight: 800, color: '#fff', marginBottom: 5 }}>{h.title}</div>
                  <div style={{ fontSize: 12.4, color: '#cbd5e1', lineHeight: 1.42 }}>{h.text}</div>
                </div>
              ))}
            </div>
            <div style={{ ...gridCols('1fr 1fr'), flex: 1 }}>
              <div style={cardStyle('default', { display: 'flex', flexDirection: 'column', justifyContent: 'center' })}>
                <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: '#00f5d4', marginBottom: 5 }}>{copy.s12.sKicker}</div>
                <div style={{ fontSize: 17, fontWeight: 800, color: '#fff', marginBottom: 9 }}>{copy.s12.sTitle}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                  {copy.s12.sList.map(([h, b], i) => (
                    <div key={i} style={{ fontSize: 12.6, color: '#cbd5e1', lineHeight: 1.42 }}>
                      <span style={{ color: '#00f5d4' }}>▸ </span>
                      <strong style={{ color: '#fff' }}>{h}</strong> {b}
                    </div>
                  ))}
                </div>
              </div>
              <div style={cardStyle('violet', { display: 'flex', flexDirection: 'column', justifyContent: 'center' })}>
                <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: '#d8b4fe', marginBottom: 5 }}>{copy.s12.aKicker}</div>
                <div style={{ fontSize: 17, fontWeight: 800, color: '#fff', marginBottom: 8 }}>{copy.s12.aTitle}</div>
                <div style={{ fontSize: 12.8, color: '#cbd5e1', lineHeight: 1.48 }}>{copy.s12.aText}</div>
              </div>
            </div>
          </SlideFrame>

          {/* SLIDE 13 — MARKETPLACE STEMS & VINYLS */}
          <SlideFrame index={12} pill={copy.s13.pill} isWeb3 pillTone="violet" footer={copy.s13.footer}>
            <h2 style={titleStyle}>
              {copy.s13.titleA}
              <span style={web3Grad}>{copy.s13.titleWeb3}</span>
            </h2>
            <p style={subStyle}>{copy.s13.sub}</p>
            <div style={{ ...gridCols('repeat(3, 1fr)'), marginBottom: 14 }}>
              {copy.s13.cards.map((c, i) => (
                <div key={i} style={cardStyle(c.tone)}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8, gap: 6 }}>
                    <span style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10, fontWeight: 800, padding: '2px 7px', borderRadius: 5, border: `1px solid ${TONE_COLOR[c.tone]}`, color: TONE_COLOR[c.tone] }}>{c.tag}</span>
                    <span style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10, color: '#fbbf24' }}>{c.meta}</span>
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: '#fff', marginBottom: 6 }}>{c.title}</div>
                  <div style={{ fontSize: 12.6, color: '#cbd5e1', lineHeight: 1.45 }}>{c.text}</div>
                </div>
              ))}
            </div>
            <div style={cardStyle('default', { flex: 1, display: 'flex', flexDirection: scrollView ? 'column' : 'row', alignItems: 'center', justifyContent: 'space-between', gap: 20 })}>
              <div style={{ flex: 1 }}>
                <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: '#00f5d4', marginBottom: 5 }}>{copy.s13.flowKicker}</div>
                <div style={{ fontSize: 17.5, fontWeight: 800, color: '#fff', marginBottom: 6 }}>{copy.s13.flowTitle}</div>
                <div style={{ fontSize: 13, color: '#cbd5e1', lineHeight: 1.48 }}>{copy.s13.flowText}</div>
              </div>
              <div style={{ minWidth: 270, background: '#070b14', border: '1px solid rgba(0,245,212,0.35)', borderRadius: 10, padding: '12px 15px', fontFamily: 'var(--font-geist-mono), monospace', fontSize: 11.5, lineHeight: 1.75 }}>
                <div style={{ color: '#00f5d4', fontWeight: 800 }}>SMART CONTRACT · POLYGON</div>
                {copy.s13.boxLines.map(([k, v], i) => (
                  <div key={i} style={{ color: '#cbd5e1' }}>
                    {k} → <span style={{ color: i === 0 ? '#00f5d4' : i === 1 ? '#fbbf24' : '#d8b4fe', fontWeight: 700 }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </SlideFrame>

          {/* SLIDE 14 — SIAE, PROOF OF DANCE & DAO */}
          <SlideFrame index={13} pill={copy.s14.pill} isWeb3 pillTone="violet" footer={copy.s14.footer}>
            <h2 style={titleStyle}>
              {copy.s14.titleA}
              <span style={cyanGrad}>{copy.s14.titleCyan}</span>
              {copy.s14.titleB}
            </h2>
            <p style={subStyle}>{copy.s14.sub}</p>
            <div style={{ ...gridCols('repeat(3, 1fr)'), flex: 1 }}>
              {copy.s14.pillars.map((p, i) => (
                <div key={i} style={cardStyle(p.tone, { display: 'flex', flexDirection: 'column', justifyContent: 'space-between' })}>
                  <div>
                    <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10, fontWeight: 700, color: TONE_COLOR[p.tone], marginBottom: 6 }}>{p.kicker}</div>
                    <div style={{ fontSize: 17.5, fontWeight: 800, color: '#fff', marginBottom: 8 }}>{p.title}</div>
                    <div style={{ fontSize: 12.6, color: '#cbd5e1', lineHeight: 1.46, marginBottom: 11 }}>{p.text}</div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                      {p.bullets.map((b, bi) => (
                        <div key={bi} style={{ fontSize: 12.4, color: '#e2e8f0' }}>
                          <span style={{ color: TONE_COLOR[p.tone] }}>▸ </span>
                          {b}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, color: TONE_COLOR[p.tone], marginTop: 12, paddingTop: 8, borderTop: '1px solid rgba(148,163,184,0.14)' }}>{p.tag}</div>
                </div>
              ))}
            </div>
          </SlideFrame>

          {/* SLIDE 15 — INVITATION TO TRAUMER */}
          <SlideFrame index={14} pill={copy.s15.pill} pillTone="amber" footer={copy.s15.footer}>
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 11.5, letterSpacing: '2px', color: '#00f5d4', marginBottom: 10 }}>{copy.s15.eyebrow}</div>
              <h2 style={{ fontSize: scrollView ? 26 : 36, fontWeight: 900, lineHeight: 1.12, color: '#fff', margin: '0 0 12px 0' }}>
                {copy.s15.titleA}
                <span style={cyanGrad}>{copy.s15.titleCyan}</span>
                {copy.s15.titleB}
              </h2>
              <p style={{ ...subStyle, marginBottom: 18 }}>{copy.s15.sub}</p>
              <div style={{ ...gridCols('repeat(3, 1fr)'), marginBottom: 18 }}>
                {copy.s15.steps.map((s, i) => (
                  <div key={i} style={cardStyle(s.tone)}>
                    <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, fontWeight: 700, color: TONE_COLOR[s.tone], marginBottom: 6 }}>{s.kicker}</div>
                    <div style={{ fontSize: 16.5, fontWeight: 800, color: '#fff', marginBottom: 7 }}>{s.title}</div>
                    <div style={{ fontSize: 12.6, color: '#cbd5e1', lineHeight: 1.46 }}>{s.text}</div>
                  </div>
                ))}
              </div>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: 12,
                  padding: '14px 20px',
                  borderRadius: 12,
                  background: 'rgba(15,23,42,0.92)',
                  border: '1px solid rgba(0,245,212,0.4)'
                }}
              >
                <div>
                  <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10.5, color: '#94a3b8', letterSpacing: '1px' }}>{copy.s15.ctaLabel}</div>
                  <Link href="/" style={{ fontSize: 19, fontWeight: 800, color: '#00f5d4', textDecoration: 'none' }}>
                    https://web-app-self-iota-54.vercel.app ↗
                  </Link>
                </div>
                <div style={{ textAlign: scrollView ? 'left' : 'right' }}>
                  <div style={{ fontWeight: 800, fontSize: 15.5, color: '#fff' }}>FlowPulse Pro DAW & FlowPulseM®</div>
                  <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 11, color: '#cbd5e1' }}>{copy.s15.tagline}</div>
                </div>
              </div>
            </div>
          </SlideFrame>
        </div>
      </div>

      {/* Bottom Floating Navigation HUD (Slide Mode) */}
      {!scrollView && (
        <div
          className="fp-no-print"
          style={{
            position: 'fixed',
            bottom: 14,
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 9998,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            padding: '6px 14px',
            borderRadius: 999,
            background: 'rgba(10,15,28,0.94)',
            border: '1px solid rgba(0,245,212,0.38)',
            boxShadow: '0 10px 30px rgba(0,0,0,0.65)'
          }}
        >
          <button
            type="button"
            onClick={() => goTo(slideIdx - 1)}
            style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', borderRadius: 999, padding: '4px 12px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
          >
            {copy.ui.prev}
          </button>
          <span style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 12, fontWeight: 800, color: '#00f5d4', minWidth: 66, textAlign: 'center' }}>
            {String(slideIdx + 1).padStart(2, '0')} / 15
          </span>
          <button
            type="button"
            onClick={() => goTo(slideIdx + 1)}
            style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.16)', color: '#fff', borderRadius: 999, padding: '4px 12px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
          >
            {copy.ui.next}
          </button>
          <button
            type="button"
            onClick={() => setOverviewOpen(true)}
            style={{ background: 'rgba(0,245,212,0.12)', border: '1px solid rgba(0,245,212,0.35)', color: '#00f5d4', borderRadius: 999, padding: '4px 11px', fontSize: 12, fontWeight: 700, cursor: 'pointer' }}
          >
            {copy.ui.index}
          </button>
        </div>
      )}

      {/* Overview Modal */}
      {overviewOpen && (
        <div
          className="fp-no-print"
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(4,6,12,0.96)',
            zIndex: 10000,
            padding: '28px 36px',
            overflowY: 'auto'
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
            <h2 style={{ margin: 0, fontSize: 22, color: '#00f5d4' }}>{copy.ui.indexTitle}</h2>
            <button
              type="button"
              onClick={() => setOverviewOpen(false)}
              style={{ background: '#ef4444', border: 'none', color: '#fff', padding: '6px 14px', borderRadius: 999, fontWeight: 800, cursor: 'pointer' }}
            >
              {copy.ui.close}
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 12 }}>
            {copy.slideTitles.map((t, i) => (
              <div
                key={i}
                onClick={() => {
                  goTo(i);
                  setOverviewOpen(false);
                }}
                style={{
                  background: '#0d1220',
                  border: `1px solid ${i === slideIdx ? '#00f5d4' : 'rgba(148,163,184,0.18)'}`,
                  borderRadius: 10,
                  padding: 14,
                  cursor: 'pointer'
                }}
              >
                <div style={{ fontFamily: 'var(--font-geist-mono), monospace', fontSize: 10, color: i < 10 ? '#00f5d4' : '#d8b4fe', marginBottom: 5 }}>
                  {String(i + 1).padStart(2, '0')} · {i < 10 ? copy.ui.part1Tag : copy.ui.part2Tag}
                </div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: '#fff', lineHeight: 1.3 }}>{t}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      <style jsx global>{`
        @media print {
          .fp-no-print, footer { display: none !important; }
          .fp-traumer-slide {
            page-break-after: always !important;
            break-after: page !important;
            -webkit-print-color-adjust: exact !important;
            print-color-adjust: exact !important;
          }
        }
      `}</style>
    </div>
  );
}
