"use client";
import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import DJCreatorStudioModal from '@/components/social/DJCreatorStudioModal';
import {
  FeedPost,
  FeedStory,
  EquipmentTag,
  VISUAL_FILTERS,
  loadFlowFeedPosts,
  saveFlowFeedPosts,
  loadFlowFeedStories
} from '@/lib/social/FlowFeedStore';

const WAVEFORM_BARS = [
  32, 58, 84, 45, 92, 68, 40, 76, 95, 62, 48, 88, 72, 54, 96, 80,
  44, 66, 90, 52, 85, 98, 64, 42, 78, 91, 60, 74, 86, 50, 94, 70,
  38, 68, 88, 56, 95, 76, 48, 82, 96, 64, 52, 90, 74, 58, 92, 66
];

export default function FlowFeed() {
  const [posts, setPosts] = useState<FeedPost[]>([]);
  const [stories, setStories] = useState<FeedStory[]>([]);
  const [activeCategory, setActiveCategory] = useState<'all' | 'equip_rig' | 'reel' | 'stem_drop' | 'saved'>('all');
  const [selectedEquipFilter, setSelectedEquipFilter] = useState<string | null>(null);

  // Modals & Drawers
  const [showCreatorModal, setShowCreatorModal] = useState(false);
  const [activeStory, setActiveStory] = useState<FeedStory | null>(null);
  const [showDmDrawer, setShowDmDrawer] = useState(false);
  const [dmRecipient, setDmRecipient] = useState<string>('Davide Squillace');
  const [dmInput, setDmInput] = useState('');
  const [dmHistory, setDmHistory] = useState<Array<{ from: string; text: string; time: string }>>([
    { from: 'Davide Squillace', text: 'Grande! Ho visto il tuo setup con il Pultec e il Moog, mandami gli Stems per Ibiza 🔥', time: '14:20' },
    { from: 'Anyma', text: 'Proviamo il nuovo lead 9-voice sullo Sphere questo weekend.', time: 'Ieri' }
  ]);

  // Interactive Post States
  const [carouselIndices, setCarouselIndices] = useState<Record<string, number>>({});
  const [showEquipPinsMap, setShowEquipPinsMap] = useState<Record<string, boolean>>({});
  const [selectedEquipDetail, setSelectedEquipDetail] = useState<Record<string, EquipmentTag | null>>({});
  const [doubleTapHeartId, setDoubleTapHeartId] = useState<string | null>(null);
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});
  const [followedHandles, setFollowedHandles] = useState<Record<string, boolean>>({
    '@davidesquillace': true,
    '@anyma': true
  });
  const [toastNotification, setToastNotification] = useState<string | null>(null);

  // Real WebAudio Multi-Stem Groove Engine
  const [playingPostId, setPlayingPostId] = useState<string | null>(null);
  const [stemIsolationMode, setStemIsolationMode] = useState<'full' | 'drums_sub' | 'synth_lead'>('full');
  const [playProgress, setPlayProgress] = useState<number>(0);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const schedulerTimerRef = useRef<number | null>(null);
  const progressTimerRef = useRef<number | null>(null);
  const stemModeRef = useRef<'full' | 'drums_sub' | 'synth_lead'>('full');

  useEffect(() => {
    stemModeRef.current = stemIsolationMode;
  }, [stemIsolationMode]);

  useEffect(() => {
    const syncData = () => {
      setPosts(loadFlowFeedPosts());
      setStories(loadFlowFeedStories());
    };
    syncData();
    window.addEventListener('flowfeed:updated', syncData);
    return () => {
      window.removeEventListener('flowfeed:updated', syncData);
      stopWebAudioGroove();
    };
  }, []);

  const triggerToast = (msg: string) => {
    setToastNotification(msg);
    setTimeout(() => setToastNotification(null), 3200);
  };

  // Sintetizzatore WebAudio Multi-Traccia (Kick 3-Stage Pultec + Rolling Sub Bass + 909 Hat + Synth Lead)
  const stopWebAudioGroove = () => {
    if (schedulerTimerRef.current) {
      window.clearInterval(schedulerTimerRef.current);
      schedulerTimerRef.current = null;
    }
    if (progressTimerRef.current) {
      window.clearInterval(progressTimerRef.current);
      progressTimerRef.current = null;
    }
    setPlayingPostId(null);
  };

  const togglePlayPostAudio = async (post: FeedPost) => {
    if (playingPostId === post.id) {
      stopWebAudioGroove();
      return;
    }
    stopWebAudioGroove();

    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    const bpm = post.audioTrack?.bpm || 126;
    const style = post.audioTrack?.genreStyle || 'tech_house';
    const stepDurSec = 60 / bpm / 4; // 16th note
    let stepIndex = 0;

    const playStepSound = (step: number) => {
      const now = ctx.currentTime;
      const mode = stemModeRef.current;
      const isKickStep = step % 4 === 0;
      const isOffbeatHat = step % 4 === 2;
      const isClapStep = step % 8 === 4;

      // 1. KICK + SUB BASS (se mode === 'full' o 'drums_sub')
      if (mode === 'full' || mode === 'drums_sub') {
        if (isKickStep) {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = 'sine';
          const subHz = style === 'warehouse_acid' ? 45 : style === 'melodic_techno' ? 47 : 50;
          osc.frequency.setValueAtTime(195, now);
          osc.frequency.exponentialRampToValueAtTime(subHz, now + 0.048);
          gain.gain.setValueAtTime(0.85, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.35);
        }

        // Rolling Sub-Bass sui 16esimi fuori dalla cassa
        if (!isKickStep) {
          const bassOsc = ctx.createOscillator();
          const bassFilter = ctx.createBiquadFilter();
          const bassGain = ctx.createGain();
          bassOsc.type = 'sawtooth';
          const bassNotes = style === 'melodic_techno' ? [55, 55, 65.4, 55] : [65.4, 65.4, 73.4, 58.2];
          bassOsc.frequency.setValueAtTime(bassNotes[step % bassNotes.length], now);
          bassFilter.type = 'lowpass';
          bassFilter.frequency.setValueAtTime(style === 'warehouse_acid' ? 1450 : 780, now);
          bassFilter.frequency.exponentialRampToValueAtTime(180, now + stepDurSec * 0.85);
          bassFilter.Q.value = style === 'warehouse_acid' ? 9.5 : 4.2;
          bassGain.gain.setValueAtTime(0.36, now);
          bassGain.gain.exponentialRampToValueAtTime(0.001, now + stepDurSec * 0.9);
          bassOsc.connect(bassFilter);
          bassFilter.connect(bassGain);
          bassGain.connect(ctx.destination);
          bassOsc.start(now);
          bassOsc.stop(now + stepDurSec);
        }

        // 909 Offbeat Hat / Clap
        if (isOffbeatHat || isClapStep) {
          const bufSize = Math.floor(ctx.sampleRate * 0.09);
          const noiseBuf = ctx.createBuffer(1, bufSize, ctx.sampleRate);
          const out = noiseBuf.getChannelData(0);
          for (let i = 0; i < bufSize; i++) {
            out[i] = (Math.random() * 2 - 1) * Math.exp(-i / (ctx.sampleRate * 0.025));
          }
          const white = ctx.createBufferSource();
          white.buffer = noiseBuf;
          const hp = ctx.createBiquadFilter();
          hp.type = 'highpass';
          hp.frequency.value = isClapStep ? 1400 : 6500;
          const g = ctx.createGain();
          g.gain.value = 0.22;
          white.connect(hp);
          hp.connect(g);
          g.connect(ctx.destination);
          white.start(now);
        }
      }

      // 2. SYNTH / LEAD HOOK (se mode === 'full' o 'synth_lead')
      if ((mode === 'full' || mode === 'synth_lead') && (step % 2 === 0 || step % 3 === 0)) {
        const leadOsc1 = ctx.createOscillator();
        const leadOsc2 = ctx.createOscillator();
        const leadFilter = ctx.createBiquadFilter();
        const leadGain = ctx.createGain();

        const melody =
          style === 'melodic_techno'
            ? [261.63, 311.13, 392.0, 466.16, 392.0, 311.13]
            : style === 'minimal_brejcha'
            ? [293.66, 349.23, 440.0, 523.25, 440.0, 349.23]
            : [261.63, 329.63, 392.0, 523.25];
        const freq = melody[step % melody.length];

        leadOsc1.type = 'sawtooth';
        leadOsc2.type = 'sawtooth';
        leadOsc1.frequency.setValueAtTime(freq * 0.995, now);
        leadOsc2.frequency.setValueAtTime(freq * 1.005, now);

        leadFilter.type = 'lowpass';
        leadFilter.frequency.setValueAtTime(3400, now);
        leadFilter.frequency.exponentialRampToValueAtTime(520, now + stepDurSec * 1.4);
        leadFilter.Q.value = 3.5;

        leadGain.gain.setValueAtTime(0.22, now);
        leadGain.gain.exponentialRampToValueAtTime(0.001, now + stepDurSec * 1.45);

        leadOsc1.connect(leadFilter);
        leadOsc2.connect(leadFilter);
        leadFilter.connect(leadGain);
        leadGain.connect(ctx.destination);

        leadOsc1.start(now);
        leadOsc2.start(now);
        leadOsc1.stop(now + stepDurSec * 1.5);
        leadOsc2.stop(now + stepDurSec * 1.5);
      }
    };

    playStepSound(0);
    setPlayingPostId(post.id);
    setPlayProgress(4);

    schedulerTimerRef.current = window.setInterval(() => {
      stepIndex = (stepIndex + 1) % 32;
      playStepSound(stepIndex);
    }, stepDurSec * 1000);

    progressTimerRef.current = window.setInterval(() => {
      setPlayProgress(prev => (prev >= 100 ? 0 : prev + 2));
    }, 250);
  };

  // Azioni Social (Like, Double-Tap, Save, Repost, Unlock, Comment)
  const handleToggleLike = (postId: string, forceLike = false) => {
    const updated = posts.map(p => {
      if (p.id !== postId) return p;
      const nextLiked = forceLike ? true : !p.likedByMe;
      if (nextLiked === p.likedByMe) return p;
      return {
        ...p,
        likedByMe: nextLiked,
        likes: nextLiked ? p.likes + 1 : Math.max(0, p.likes - 1)
      };
    });
    setPosts(updated);
    saveFlowFeedPosts(updated);
  };

  const handleDoubleTapImage = (postId: string) => {
    handleToggleLike(postId, true);
    setDoubleTapHeartId(postId);
    setTimeout(() => setDoubleTapHeartId(null), 900);
  };

  const handleToggleSave = (postId: string) => {
    const updated = posts.map(p => (p.id === postId ? { ...p, savedByMe: !p.savedByMe } : p));
    setPosts(updated);
    saveFlowFeedPosts(updated);
    triggerToast('🔖 Post salvato nel tuo DJ Crate personale!');
  };

  const handleToggleRepost = (postId: string) => {
    const updated = posts.map(p => {
      if (p.id !== postId) return p;
      const nextRep = !p.repostedByMe;
      return {
        ...p,
        repostedByMe: nextRep,
        reposts: nextRep ? p.reposts + 1 : Math.max(0, p.reposts - 1)
      };
    });
    setPosts(updated);
    saveFlowFeedPosts(updated);
    triggerToast('🔁 Condiviso sul tuo profilo DJ & Feed!');
  };

  const handleUnlockPost = (postId: string, price: string) => {
    const updated = posts.map(p => (p.id === postId ? { ...p, locked: false, unlockedByMe: true } : p));
    setPosts(updated);
    saveFlowFeedPosts(updated);
    triggerToast(`🔓 Contenuto & Stems sbloccati con ${price} FPM Coin!`);
  };

  const handleAddComment = (postId: string) => {
    const text = (commentInputs[postId] || '').trim();
    if (!text) return;
    const updated = posts.map(p => {
      if (p.id !== postId) return p;
      return {
        ...p,
        comments: [
          ...p.comments,
          {
            id: `comm_${Date.now()}`,
            author: 'Davide Squillace (Tu)',
            handle: '@davidesquillace',
            avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&q=80',
            verified: true,
            text,
            time: 'Adesso',
            likes: 1
          }
        ]
      };
    });
    setPosts(updated);
    saveFlowFeedPosts(updated);
    setCommentInputs(prev => ({ ...prev, [postId]: '' }));
  };

  // Filtraggio Post
  const filteredPosts = posts.filter(p => {
    if (activeCategory === 'saved' && !p.savedByMe) return false;
    if (activeCategory !== 'all' && activeCategory !== 'saved' && p.postType !== activeCategory) return false;
    if (selectedEquipFilter) {
      const hasEquip = p.equipmentTags?.some(eq =>
        eq.name.toLowerCase().includes(selectedEquipFilter.toLowerCase())
      );
      if (!hasEquip) return false;
    }
    return true;
  });

  // Calcolo Top Equip Taggati nel Feed
  const allEquipCounts: Record<string, number> = {};
  posts.forEach(p => {
    p.equipmentTags?.forEach(eq => {
      allEquipCounts[eq.name] = (allEquipCounts[eq.name] || 0) + 1;
    });
  });

  return (
    <div style={{ minHeight: '100vh', background: '#060811', color: '#fff', paddingBottom: '90px' }}>
      <Navbar />

      {/* Toast Notification */}
      {toastNotification && (
        <div style={{
          position: 'fixed',
          bottom: '85px',
          right: '24px',
          background: 'linear-gradient(90deg, #00f0ff, #00ff88)',
          color: '#040814',
          padding: '12px 20px',
          borderRadius: '14px',
          fontWeight: 900,
          boxShadow: '0 12px 30px rgba(0,240,255,0.4)',
          zIndex: 2500
        }}>
          {toastNotification}
        </div>
      )}

      {/* Top Sub-Header Instagram Music & Equip */}
      <div style={{
        borderBottom: '1px solid rgba(255,255,255,0.08)',
        background: 'rgba(10, 13, 24, 0.9)',
        backdropFilter: 'blur(12px)',
        position: 'sticky',
        top: '68px',
        zIndex: 900
      }}>
        <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '12px 18px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <h1 className="text-gradient" style={{ fontSize: '1.85rem', margin: 0, fontWeight: 900, letterSpacing: '-0.5px' }}>
              FlowGram • DJ &amp; Equip Social
            </h1>
            <span style={{ background: 'rgba(0, 240, 255, 0.12)', border: '1px solid rgba(0, 240, 255, 0.35)', color: '#00f0ff', padding: '4px 10px', borderRadius: '999px', fontSize: '0.75rem', fontWeight: 800 }}>
              🎛️ HARDWARE TAGS • STEMS • REELS
            </span>
          </div>

          <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
            <button
              onClick={() => setShowCreatorModal(true)}
              style={{
                background: 'linear-gradient(90deg, #ff007a, #00f0ff)',
                border: 'none',
                color: '#fff',
                padding: '10px 18px',
                borderRadius: '999px',
                fontWeight: 800,
                fontSize: '0.9rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                boxShadow: '0 6px 20px rgba(255, 0, 122, 0.35)'
              }}
            >
              <span>➕ Pubblica Post / Tagga Equip</span>
            </button>

            <button
              onClick={() => setShowDmDrawer(!showDmDrawer)}
              style={{
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.18)',
                color: '#fff',
                padding: '10px 15px',
                borderRadius: '999px',
                fontWeight: 700,
                fontSize: '0.88rem',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '6px'
              }}
            >
              <span>✈️ Direct DJ</span>
              <span style={{ background: '#ff007a', color: '#fff', borderRadius: '50%', padding: '1px 6px', fontSize: '0.7rem', fontWeight: 900 }}>2</span>
            </button>

            <Link
              href="/dashboard/dj"
              style={{
                background: 'rgba(0, 255, 136, 0.12)',
                border: '1px solid #00ff88',
                color: '#00ff88',
                padding: '10px 15px',
                borderRadius: '999px',
                fontWeight: 800,
                fontSize: '0.85rem',
                textDecoration: 'none'
              }}
            >
              🎛️ Console DJ
            </Link>
          </div>
        </div>
      </div>

      {/* Main Layout: Feed Column + Right Discovery/Equip Sidebar */}
      <div style={{ maxWidth: '1240px', margin: '0 auto', padding: '1.5rem 1rem', display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 360px', gap: '2rem' }} className="flowfeed-grid">
        
        {/* COLONNA PRINCIPALE DEL FEED */}
        <div>
          {/* 1. BARRA STORIES 24H STILE INSTAGRAM */}
          <div style={{
            background: 'rgba(15, 19, 34, 0.85)',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '18px',
            padding: '16px',
            marginBottom: '1.4rem',
            display: 'flex',
            gap: '16px',
            overflowX: 'auto'
          }}>
            {/* Bottone "La Tua Storia (+)" */}
            <div
              onClick={() => setShowCreatorModal(true)}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', cursor: 'pointer', minWidth: '78px' }}
            >
              <div style={{
                width: '68px',
                height: '68px',
                borderRadius: '50%',
                padding: '3px',
                background: 'linear-gradient(135deg, #00f0ff, #00ff88)',
                position: 'relative'
              }}>
                <img
                  src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80"
                  alt="La tua storia"
                  style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', border: '3px solid #060811' }}
                />
                <span style={{
                  position: 'absolute',
                  bottom: '-2px',
                  right: '-2px',
                  width: '24px',
                  height: '24px',
                  borderRadius: '50%',
                  background: '#00f0ff',
                  color: '#000',
                  fontWeight: 900,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '1rem',
                  border: '2px solid #060811'
                }}>+</span>
              </div>
              <span style={{ fontSize: '0.74rem', color: '#cbd5e1', fontWeight: 700 }}>La tua storia</span>
            </div>

            {stories.map(story => (
              <div
                key={story.id}
                onClick={() => setActiveStory(story)}
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px', cursor: 'pointer', minWidth: '78px' }}
              >
                <div style={{
                  width: '68px',
                  height: '68px',
                  borderRadius: '50%',
                  padding: '3px',
                  background: story.isLive
                    ? 'linear-gradient(45deg, #ff0055, #ff7b00, #ff00aa)'
                    : 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
                  position: 'relative',
                  boxShadow: story.isLive ? '0 0 16px rgba(255, 0, 85, 0.5)' : 'none'
                }}>
                  <img
                    src={story.avatar}
                    alt={story.author}
                    style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover', border: '3px solid #060811' }}
                  />
                  {story.isLive && (
                    <span style={{
                      position: 'absolute',
                      bottom: '-5px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      background: '#ff0055',
                      color: '#fff',
                      fontSize: '0.58rem',
                      fontWeight: 900,
                      padding: '1px 6px',
                      borderRadius: '4px',
                      border: '1.5px solid #060811'
                    }}>
                      LIVE
                    </span>
                  )}
                </div>
                <span style={{ fontSize: '0.74rem', color: '#fff', fontWeight: 600, maxWidth: '80px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {story.author.split(' ')[0]}
                </span>
              </div>
            ))}
          </div>

          {/* 2. TABS FILTRO CATEGORIA & EQUIP */}
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '1.4rem', alignItems: 'center' }}>
            {[
              { id: 'all', label: '🔥 Per Te (Feed Completo)' },
              { id: 'equip_rig', label: '🎛️ Setup & Equip Studio' },
              { id: 'stem_drop', label: '💿 Stems & Patch Drop' },
              { id: 'reel', label: '🎬 Reels & Live Club' },
              { id: 'saved', label: '🔖 Salvati nel Crate' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveCategory(tab.id as any)}
                style={{
                  padding: '8px 15px',
                  borderRadius: '999px',
                  border: activeCategory === tab.id ? '1.5px solid #00f0ff' : '1px solid rgba(255,255,255,0.12)',
                  background: activeCategory === tab.id ? 'rgba(0, 240, 255, 0.16)' : 'rgba(15, 19, 34, 0.7)',
                  color: activeCategory === tab.id ? '#00f0ff' : '#cbd5e1',
                  fontWeight: 700,
                  fontSize: '0.83rem',
                  cursor: 'pointer'
                }}
              >
                {tab.label}
              </button>
            ))}

            {selectedEquipFilter && (
              <button
                onClick={() => setSelectedEquipFilter(null)}
                style={{
                  padding: '8px 14px',
                  borderRadius: '999px',
                  border: '1px solid #00ff88',
                  background: 'rgba(0, 255, 136, 0.16)',
                  color: '#00ff88',
                  fontWeight: 800,
                  fontSize: '0.8rem',
                  cursor: 'pointer'
                }}
              >
                🎛️ Filtro Equip: {selectedEquipFilter} ✕
              </button>
            )}
          </div>

          {/* 3. LISTA DEI POST INSTAGRAM + EQUIP */}
          {filteredPosts.map(post => {
            const slideIdx = carouselIndices[post.id] || 0;
            const currentImg = post.images[slideIdx] || post.images[0];
            const filterInfo = VISUAL_FILTERS[post.visualFilter || 'none'] || VISUAL_FILTERS.none;
            const showPins = showEquipPinsMap[post.id] !== undefined ? showEquipPinsMap[post.id] : true;
            const activeEqDetail = selectedEquipDetail[post.id] || post.equipmentTags?.[0] || null;
            const isPlayingThis = playingPostId === post.id;

            return (
              <article
                key={post.id}
                style={{
                  background: 'rgba(14, 18, 32, 0.92)',
                  borderRadius: '20px',
                  border: '1px solid rgba(255,255,255,0.09)',
                  marginBottom: '2rem',
                  overflow: 'hidden',
                  boxShadow: '0 16px 40px rgba(0,0,0,0.55)'
                }}
              >
                {/* HEADER DEL POST */}
                <div style={{ padding: '16px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <div style={{ padding: '2px', borderRadius: '50%', background: 'linear-gradient(45deg, #ff007a, #00f0ff)' }}>
                      <img src={post.avatar} alt={post.author} style={{ width: '46px', height: '46px', borderRadius: '50%', objectFit: 'cover', display: 'block', border: '2px solid #060811' }} />
                    </div>
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
                        <strong style={{ fontSize: '1.02rem', color: '#fff' }}>{post.author}</strong>
                        {post.verified && (
                          <span style={{ background: '#00f0ff', color: '#000', borderRadius: '50%', width: '17px', height: '17px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.68rem', fontWeight: 900 }}>✓</span>
                        )}
                        <span style={{ fontSize: '0.78rem', color: '#94a3b8' }}>{post.handle}</span>
                        <span style={{ background: 'rgba(138, 43, 226, 0.2)', border: '1px solid rgba(138, 43, 226, 0.45)', color: '#d8b4fe', padding: '2px 8px', borderRadius: '999px', fontSize: '0.68rem', fontWeight: 800 }}>
                          {post.coinTicker}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.76rem', color: '#94a3b8', display: 'flex', alignItems: 'center', gap: '8px', marginTop: '2px', flexWrap: 'wrap' }}>
                        <span style={{ color: '#00ff88', fontWeight: 600 }}>📍 {post.location}</span>
                        {post.collaborators && post.collaborators.length > 0 && (
                          <span>• 🤝 con <strong style={{ color: '#00f0ff' }}>{post.collaborators.join(', ')}</strong></span>
                        )}
                        <span>• {post.time}</span>
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <button
                      onClick={() => setFollowedHandles(prev => ({ ...prev, [post.handle]: !prev[post.handle] }))}
                      style={{
                        padding: '6px 14px',
                        borderRadius: '999px',
                        border: followedHandles[post.handle] ? '1px solid rgba(255,255,255,0.2)' : '1px solid #00f0ff',
                        background: followedHandles[post.handle] ? 'rgba(255,255,255,0.06)' : 'rgba(0, 240, 255, 0.15)',
                        color: followedHandles[post.handle] ? '#cbd5e1' : '#00f0ff',
                        fontSize: '0.78rem',
                        fontWeight: 800,
                        cursor: 'pointer'
                      }}
                    >
                      {followedHandles[post.handle] ? 'Seguito ✓' : '+ Segui DJ'}
                    </button>
                  </div>
                </div>

                {/* MEDIA CONTAINER (CAROUSEL + INTERACTIVE EQUIP PINS + DOUBLE TAP HEART) */}
                <div
                  onDoubleClick={() => handleDoubleTapImage(post.id)}
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: post.aspectRatio === '16:9' ? '340px' : '470px',
                    background: '#05070e',
                    overflow: 'hidden',
                    userSelect: 'none'
                  }}
                >
                  <img
                    src={currentImg}
                    alt={post.author}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      filter: post.locked ? 'blur(16px) brightness(0.6)' : filterInfo.css,
                      transition: 'filter 0.3s ease'
                    }}
                  />

                  {/* Animazione Cuore Gigante al Doppio Click (Stile Instagram) */}
                  {doubleTapHeartId === post.id && (
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      pointerEvents: 'none',
                      zIndex: 20
                    }}>
                      <span style={{ fontSize: '6rem', filter: 'drop-shadow(0 8px 25px rgba(255,0,100,0.8))' }}>❤️</span>
                    </div>
                  )}

                  {/* Badge Tipo Post & Filtro in alto a destra */}
                  <div style={{ position: 'absolute', top: '14px', right: '14px', display: 'flex', gap: '8px', zIndex: 10 }}>
                    <span style={{ background: 'rgba(6, 8, 17, 0.8)', backdropFilter: 'blur(8px)', border: '1px solid rgba(255,255,255,0.18)', padding: '4px 10px', borderRadius: '999px', fontSize: '0.72rem', fontWeight: 800, color: '#fff' }}>
                      {post.postType === 'equip_rig' ? '🎛️ STUDIO RIG' : post.postType === 'stem_drop' ? '💿 STEM DROP' : post.postType === 'reel' ? '🎬 CLUB REEL' : '📸 POST'}
                    </span>
                    {post.images.length > 1 && (
                      <span style={{ background: 'rgba(6, 8, 17, 0.85)', padding: '4px 10px', borderRadius: '999px', fontSize: '0.72rem', fontWeight: 800 }}>
                        {slideIdx + 1}/{post.images.length}
                      </span>
                    )}
                  </div>

                  {/* Controlli Carousel Sinistra/Destra */}
                  {post.images.length > 1 && !post.locked && (
                    <>
                      <button
                        onClick={() => setCarouselIndices(prev => ({ ...prev, [post.id]: (slideIdx - 1 + post.images.length) % post.images.length }))}
                        style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.25)', color: '#fff', cursor: 'pointer', zIndex: 12 }}
                      >
                        ‹
                      </button>
                      <button
                        onClick={() => setCarouselIndices(prev => ({ ...prev, [post.id]: (slideIdx + 1) % post.images.length }))}
                        style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', width: '36px', height: '36px', borderRadius: '50%', background: 'rgba(0,0,0,0.7)', border: '1px solid rgba(255,255,255,0.25)', color: '#fff', cursor: 'pointer', zIndex: 12 }}
                      >
                        ›
                      </button>
                    </>
                  )}

                  {/* PIN INTERATTIVI DELL'EQUIP SULLA FOTO ("Quello che facciamo con l'equip") */}
                  {!post.locked && showPins && post.equipmentTags?.map((tag, idx) => {
                    const isSelected = activeEqDetail?.id === tag.id;
                    return (
                      <div
                        key={tag.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedEquipDetail(prev => ({ ...prev, [post.id]: tag }));
                        }}
                        style={{
                          position: 'absolute',
                          left: `${tag.x}%`,
                          top: `${tag.y}%`,
                          transform: 'translate(-50%, -50%)',
                          background: isSelected ? 'rgba(0, 240, 255, 0.95)' : 'rgba(8, 12, 24, 0.88)',
                          color: isSelected ? '#040814' : '#fff',
                          border: isSelected ? '2px solid #fff' : '1.5px solid #00f0ff',
                          padding: '6px 11px',
                          borderRadius: '999px',
                          fontSize: '0.76rem',
                          fontWeight: 800,
                          cursor: 'pointer',
                          boxShadow: '0 6px 20px rgba(0,0,0,0.75)',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          zIndex: 11,
                          transition: 'all 0.2s ease'
                        }}
                      >
                        <span>🎛️ {tag.name}</span>
                      </div>
                    );
                  })}

                  {/* Pulsante In Basso a Sinistra sulla Foto per Mostrare/Nascondere i Tag Equip */}
                  {!post.locked && post.equipmentTags && post.equipmentTags.length > 0 && (
                    <button
                      onClick={() => setShowEquipPinsMap(prev => ({ ...prev, [post.id]: !showPins }))}
                      style={{
                        position: 'absolute',
                        bottom: '14px',
                        left: '14px',
                        background: 'rgba(6, 8, 17, 0.88)',
                        backdropFilter: 'blur(8px)',
                        border: '1px solid #00f0ff',
                        color: '#00f0ff',
                        padding: '6px 13px',
                        borderRadius: '999px',
                        fontSize: '0.76rem',
                        fontWeight: 800,
                        cursor: 'pointer',
                        zIndex: 12
                      }}
                    >
                      🎛️ {showPins ? `Nascondi Tag Equip (${post.equipmentTags.length})` : `Mostra Equip Taggato (${post.equipmentTags.length})`}
                    </button>
                  )}

                  {/* Overlay Blocco Token Holders */}
                  {post.locked && (
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'rgba(4, 7, 16, 0.65)',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '2rem',
                      textAlign: 'center',
                      zIndex: 15
                    }}>
                      <div style={{ fontSize: '3.2rem', marginBottom: '0.6rem' }}>🔒</div>
                      <h3 style={{ margin: '0 0 6px 0', fontSize: '1.35rem' }}>Drop &amp; Catena Equip Esclusiva Holders</h3>
                      <p style={{ color: '#cbd5e1', maxWidth: '380px', fontSize: '0.9rem', marginBottom: '1.2rem' }}>
                        Sblocca la scheda tecnica dell&apos;equip di <strong>{post.author}</strong>, l&apos;ascolto Master e il download degli Stems `.WAV`.
                      </p>
                      <button
                        onClick={() => handleUnlockPost(post.id, post.price)}
                        style={{
                          background: 'linear-gradient(90deg, #00f0ff, #00ff88)',
                          color: '#040814',
                          border: 'none',
                          padding: '12px 24px',
                          borderRadius: '999px',
                          fontWeight: 900,
                          fontSize: '0.95rem',
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px'
                        }}
                      >
                        <span>🔓 Sblocca Ora con {post.price} FPM Coin</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* RACK EQUIP & SIGNAL CHAIN DEL POST */}
                {!post.locked && post.equipmentTags && post.equipmentTags.length > 0 && (
                  <div style={{
                    background: 'linear-gradient(180deg, rgba(0, 240, 255, 0.07), rgba(0, 255, 136, 0.03))',
                    borderBottom: '1px solid rgba(255,255,255,0.08)',
                    padding: '14px 20px'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
                      <span style={{ fontSize: '0.76rem', fontWeight: 900, color: '#00f0ff', letterSpacing: '0.6px', textTransform: 'uppercase' }}>
                        🎛️ EQUIP &amp; HARDWARE USATO DAL DJ IN QUESTO POST:
                      </span>
                      <span style={{ fontSize: '0.74rem', color: '#00ff88', fontWeight: 700 }}>
                        {post.signalChainSummary}
                      </span>
                    </div>

                    {/* Chips delle Macchine Taggate */}
                    <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: activeEqDetail ? '10px' : '0' }}>
                      {post.equipmentTags.map(tag => {
                        const isSel = activeEqDetail?.id === tag.id;
                        return (
                          <button
                            key={tag.id}
                            onClick={() => setSelectedEquipDetail(prev => ({ ...prev, [post.id]: tag }))}
                            style={{
                              padding: '6px 12px',
                              borderRadius: '10px',
                              border: isSel ? '1.5px solid #00ff88' : '1px solid rgba(255,255,255,0.14)',
                              background: isSel ? 'rgba(0, 255, 136, 0.16)' : 'rgba(0,0,0,0.45)',
                              color: '#fff',
                              fontSize: '0.78rem',
                              fontWeight: 700,
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              gap: '6px'
                            }}
                          >
                            <span style={{ color: '#00f0ff' }}>[{tag.category}]</span>
                            <span>{tag.name}</span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Dettaglio Patch della Macchina Selezionata */}
                    {activeEqDetail && (
                      <div style={{
                        background: 'rgba(5, 8, 18, 0.85)',
                        border: '1px solid rgba(0, 240, 255, 0.28)',
                        borderRadius: '12px',
                        padding: '10px 14px',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        flexWrap: 'wrap',
                        gap: '10px'
                      }}>
                        <div>
                          <div style={{ fontSize: '0.84rem', fontWeight: 800, color: '#00ff88' }}>
                            🔧 {activeEqDetail.name} <span style={{ color: '#94a3b8', fontWeight: 500 }}>({activeEqDetail.brand})</span>
                          </div>
                          <div style={{ fontSize: '0.8rem', color: '#e2e8f0', marginTop: '2px' }}>
                            Impostazione DJ: <strong>{activeEqDetail.patchNote}</strong>
                          </div>
                        </div>
                        <button
                          onClick={() => triggerToast(`⚡ Patch "${activeEqDetail.name}" inviata al tuo Neurone Oracle nella DAW!`)}
                          style={{
                            background: 'rgba(0, 240, 255, 0.16)',
                            border: '1px solid #00f0ff',
                            color: '#00f0ff',
                            padding: '6px 12px',
                            borderRadius: '8px',
                            fontSize: '0.76rem',
                            fontWeight: 800,
                            cursor: 'pointer'
                          }}
                        >
                          ⚡ Clona Patch in Studio
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* PLAYER AUDIO WAVEFORM + ISOLATORE STEMS IN TEMPO REALE */}
                {!post.locked && post.audioTrack && (
                  <div style={{
                    background: '#090d1a',
                    padding: '16px 20px',
                    borderBottom: '1px solid rgba(255,255,255,0.07)'
                  }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px', marginBottom: '10px' }}>
                      <div>
                        <div style={{ fontSize: '0.92rem', fontWeight: 800, color: '#fff', display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span>🎵 {post.audioTrack.title}</span>
                          <span style={{ background: 'rgba(0,255,136,0.15)', color: '#00ff88', padding: '2px 8px', borderRadius: '6px', fontSize: '0.72rem', fontWeight: 800 }}>
                            {post.audioTrack.bpm} BPM • Key {post.audioTrack.musicalKey}
                          </span>
                          <span style={{ color: '#94a3b8', fontSize: '0.72rem' }}>{post.audioTrack.lufs}</span>
                        </div>
                      </div>

                      {/* Selettore Isolamento Stems (Full Mix / Solo Kick&Sub / Solo Synth) */}
                      <div style={{ display: 'flex', gap: '6px' }}>
                        {[
                          { id: 'full', label: '🔊 FULL MASTER' },
                          { id: 'drums_sub', label: '🥁 SOLO KICK & SUB' },
                          { id: 'synth_lead', label: '🎹 SOLO SYNTH & LEAD' }
                        ].map(st => (
                          <button
                            key={st.id}
                            onClick={() => setStemIsolationMode(st.id as any)}
                            style={{
                              padding: '4px 9px',
                              borderRadius: '6px',
                              border: stemIsolationMode === st.id ? '1px solid #00ff88' : '1px solid rgba(255,255,255,0.15)',
                              background: stemIsolationMode === st.id ? 'rgba(0,255,136,0.2)' : 'rgba(255,255,255,0.04)',
                              color: stemIsolationMode === st.id ? '#00ff88' : '#94a3b8',
                              fontSize: '0.68rem',
                              fontWeight: 800,
                              cursor: 'pointer'
                            }}
                          >
                            {st.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Play Button + 48-Bar Interactive Waveform */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                      <button
                        onClick={() => togglePlayPostAudio(post)}
                        style={{
                          width: '48px',
                          height: '48px',
                          borderRadius: '50%',
                          background: isPlayingThis ? 'linear-gradient(135deg, #ff0055, #ff7b00)' : 'linear-gradient(135deg, #00f0ff, #00ff88)',
                          border: 'none',
                          color: '#040814',
                          fontSize: '1.25rem',
                          fontWeight: 900,
                          cursor: 'pointer',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0,
                          boxShadow: '0 6px 18px rgba(0, 240, 255, 0.35)'
                        }}
                      >
                        {isPlayingThis ? '⏸' : '▶'}
                      </button>

                      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '3px', height: '42px' }}>
                        {WAVEFORM_BARS.map((h, bIdx) => {
                          const pct = (bIdx / WAVEFORM_BARS.length) * 100;
                          const activeBar = isPlayingThis && pct <= playProgress;
                          return (
                            <div
                              key={bIdx}
                              onClick={() => setPlayProgress(pct)}
                              style={{
                                flex: 1,
                                height: `${Math.max(18, h)}%`,
                                borderRadius: '3px',
                                background: activeBar ? '#00ff88' : 'rgba(255,255,255,0.18)',
                                cursor: 'pointer',
                                transition: 'background 0.12s ease'
                              }}
                            />
                          );
                        })}
                      </div>
                    </div>

                    {/* Elenco File Stems Scaricabili */}
                    {post.audioTrack.hasStemsDownload && post.audioTrack.stemNames?.length > 0 && (
                      <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '8px' }}>
                        <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                          {post.audioTrack.stemNames.map(stName => (
                            <span key={stName} style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', padding: '3px 8px', borderRadius: '6px', fontSize: '0.7rem', color: '#cbd5e1' }}>
                              💿 {stName}
                            </span>
                          ))}
                        </div>
                        <button
                          onClick={() => triggerToast(`📥 Download Stems Pack (.ZIP) di "${post.audioTrack?.title}" avviato!`)}
                          style={{
                            background: 'rgba(0, 255, 136, 0.14)',
                            border: '1px solid #00ff88',
                            color: '#00ff88',
                            padding: '4px 12px',
                            borderRadius: '6px',
                            fontSize: '0.74rem',
                            fontWeight: 800,
                            cursor: 'pointer'
                          }}
                        >
                          ⬇ Scarica Stems WAV
                        </button>
                      </div>
                    )}
                  </div>
                )}

                {/* BARRA AZIONI SOCIAL INSTAGRAM + CAPTION + COMMENTI */}
                <div style={{ padding: '16px 20px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                    <div style={{ display: 'flex', gap: '18px', alignItems: 'center' }}>
                      <button
                        onClick={() => handleToggleLike(post.id)}
                        style={{ background: 'none', border: 'none', color: post.likedByMe ? '#ff2a5f' : '#fff', fontSize: '1.15rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', padding: 0 }}
                      >
                        <span>{post.likedByMe ? '❤️' : '🤍'}</span>
                        <span style={{ fontSize: '0.95rem' }}>{post.likes.toLocaleString()}</span>
                      </button>

                      <button
                        onClick={() => {}}
                        style={{ background: 'none', border: 'none', color: '#fff', fontSize: '1.15rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', padding: 0 }}
                      >
                        <span>💬</span>
                        <span style={{ fontSize: '0.95rem' }}>{post.comments.length}</span>
                      </button>

                      <button
                        onClick={() => handleToggleRepost(post.id)}
                        style={{ background: 'none', border: 'none', color: post.repostedByMe ? '#00ff88' : '#fff', fontSize: '1.15rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', padding: 0 }}
                      >
                        <span>🔁</span>
                        <span style={{ fontSize: '0.95rem' }}>{post.reposts}</span>
                      </button>

                      <button
                        onClick={() => {
                          setDmRecipient(post.author);
                          setShowDmDrawer(true);
                        }}
                        style={{ background: 'none', border: 'none', color: '#fff', fontSize: '1.15rem', cursor: 'pointer', padding: 0 }}
                        title="Invia Direct al DJ"
                      >
                        ✈️
                      </button>
                    </div>

                    <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                      <button
                        onClick={() => triggerToast(`💎 Hai supportato ${post.author} con ${post.price} FPM Coin!`)}
                        style={{
                          background: 'rgba(27, 97, 255, 0.2)',
                          border: '1px solid #00f0ff',
                          color: '#fff',
                          padding: '6px 14px',
                          borderRadius: '999px',
                          fontSize: '0.8rem',
                          fontWeight: 800,
                          cursor: 'pointer'
                        }}
                      >
                        💎 Tip {post.price} FPM
                      </button>

                      <button
                        onClick={() => handleToggleSave(post.id)}
                        style={{
                          background: post.savedByMe ? 'rgba(0, 240, 255, 0.2)' : 'rgba(255,255,255,0.06)',
                          border: post.savedByMe ? '1px solid #00f0ff' : '1px solid rgba(255,255,255,0.15)',
                          color: post.savedByMe ? '#00f0ff' : '#fff',
                          padding: '6px 11px',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontWeight: 800,
                          fontSize: '0.82rem'
                        }}
                      >
                        {post.savedByMe ? '🔖 In Crate' : '🔖 Salva'}
                      </button>
                    </div>
                  </div>

                  {/* Testo Post + Hashtags */}
                  <p style={{ margin: '0 0 8px 0', fontSize: '0.94rem', lineHeight: 1.55, color: '#e2e8f0' }}>
                    <strong style={{ color: '#fff', marginRight: '6px' }}>{post.author}</strong>
                    {post.content}
                  </p>

                  {post.hashtags && post.hashtags.length > 0 && (
                    <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '12px' }}>
                      {post.hashtags.map(tag => (
                        <span key={tag} style={{ color: '#00f0ff', fontSize: '0.8rem', fontWeight: 600 }}>
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Sezione Commenti */}
                  <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '10px', marginTop: '10px' }}>
                    {post.comments.map(c => (
                      <div key={c.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '6px', fontSize: '0.84rem' }}>
                        <div>
                          <strong style={{ color: '#fff', marginRight: '5px' }}>{c.author}</strong>
                          {c.verified && <span style={{ color: '#00f0ff', marginRight: '6px' }}>✓</span>}
                          <span style={{ color: '#cbd5e1' }}>{c.text}</span>
                        </div>
                        <span style={{ fontSize: '0.72rem', color: '#64748b', whiteSpace: 'nowrap', marginLeft: '8px' }}>{c.time}</span>
                      </div>
                    ))}

                    <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
                      <input
                        type="text"
                        value={commentInputs[post.id] || ''}
                        onChange={(e) => setCommentInputs(prev => ({ ...prev, [post.id]: e.target.value }))}
                        onKeyDown={(e) => { if (e.key === 'Enter') handleAddComment(post.id); }}
                        placeholder="Aggiungi un commento tecnico sull'equip o sulla traccia..."
                        style={{ flex: 1, padding: '9px 12px', borderRadius: '999px', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff', fontSize: '0.82rem' }}
                      />
                      <button
                        onClick={() => handleAddComment(post.id)}
                        style={{ background: 'rgba(0, 240, 255, 0.16)', border: '1px solid #00f0ff', color: '#00f0ff', padding: '8px 16px', borderRadius: '999px', fontWeight: 800, fontSize: '0.8rem', cursor: 'pointer' }}
                      >
                        Invia
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* SIDEBAR DESTRA: PROFILO DJ, TRENDING EQUIP & TOP DJs */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.4rem' }}>
          {/* Card Rapida DJ Creator */}
          <div style={{ background: 'rgba(14, 18, 32, 0.92)', border: '1px solid rgba(0, 240, 255, 0.25)', borderRadius: '18px', padding: '1.4rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <img
                src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80"
                alt="DJ Profile"
                style={{ width: '54px', height: '54px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #00f0ff' }}
              />
              <div>
                <div style={{ fontWeight: 900, fontSize: '1rem', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  Davide Squillace <span style={{ color: '#00f0ff' }}>✓</span>
                </div>
                <div style={{ fontSize: '0.76rem', color: '#00ff88', fontWeight: 700 }}>Modalità Superstar DJ Attiva</div>
              </div>
            </div>
            <p style={{ fontSize: '0.82rem', color: '#94a3b8', margin: '0 0 12px 0', lineHeight: 1.45 }}>
              Mostra ai fan e ai colleghi il tuo studio, tagga i tuoi synth/mixer direttamente sulle foto e vendi gli Stems in FPM.
            </p>
            <button
              onClick={() => setShowCreatorModal(true)}
              style={{
                width: '100%',
                padding: '11px',
                borderRadius: '10px',
                border: 'none',
                background: 'linear-gradient(90deg, #00f0ff, #00ff88)',
                color: '#040814',
                fontWeight: 900,
                cursor: 'pointer',
                fontSize: '0.88rem'
              }}
            >
              📸 Apri DJ Creator Studio
            </button>
          </div>

          {/* Box Trending Studio & Booth Equipment */}
          <div style={{ background: 'rgba(14, 18, 32, 0.92)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '18px', padding: '1.4rem' }}>
            <h3 style={{ margin: '0 0 12px 0', fontSize: '0.95rem', color: '#00f0ff', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span>🎛️ Equip Più Taggato dai Grandi DJ</span>
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {Object.entries(allEquipCounts).map(([eqName, count]) => (
                <button
                  key={eqName}
                  onClick={() => setSelectedEquipFilter(selectedEquipFilter === eqName ? null : eqName)}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '9px 12px',
                    borderRadius: '10px',
                    border: selectedEquipFilter === eqName ? '1px solid #00ff88' : '1px solid rgba(255,255,255,0.07)',
                    background: selectedEquipFilter === eqName ? 'rgba(0,255,136,0.14)' : 'rgba(255,255,255,0.03)',
                    color: '#fff',
                    cursor: 'pointer',
                    textAlign: 'left',
                    fontSize: '0.82rem'
                  }}
                >
                  <span style={{ fontWeight: 700 }}>{eqName}</span>
                  <span style={{ color: '#00ff88', fontSize: '0.74rem', fontWeight: 800 }}>{count} post</span>
                </button>
              ))}
            </div>
          </div>

          {/* Top Superstar DJs & Collab */}
          <div style={{ background: 'rgba(14, 18, 32, 0.92)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '18px', padding: '1.4rem' }}>
            <h3 style={{ margin: '0 0 12px 0', fontSize: '0.95rem', color: '#fff' }}>🎧 Superstar DJs su FlowGram</h3>
            {[
              { name: 'Boris Brejcha', handle: '@borisbrejcha', equip: 'Pultec + Operator FM', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80' },
              { name: 'Anyma', handle: '@anyma', equip: 'Prophet-6 + Virus TI2', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80' },
              { name: 'Charlotte de Witte', handle: '@charlottedewitte', equip: 'TB-303 + MODEL 1', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80' },
              { name: 'Keinemusik (Rampa)', handle: '@keinemusikcrue', equip: 'Analog Rytm + Moog', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80' }
            ].map(dj => (
              <div key={dj.handle} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <img src={dj.avatar} alt={dj.name} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover' }} />
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 800 }}>{dj.name} <span style={{ color: '#00f0ff' }}>✓</span></div>
                    <div style={{ fontSize: '0.72rem', color: '#94a3b8' }}>🎛️ {dj.equip}</div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setDmRecipient(dj.name);
                    setShowDmDrawer(true);
                  }}
                  style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', color: '#00f0ff', padding: '5px 10px', borderRadius: '8px', fontSize: '0.75rem', fontWeight: 800, cursor: 'pointer' }}
                >
                  Collab DM
                </button>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {/* FULL-SCREEN STORY VIEWER MODAL */}
      {activeStory && (
        <div
          onClick={() => setActiveStory(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(2, 4, 10, 0.94)',
            backdropFilter: 'blur(16px)',
            zIndex: 2200,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '430px',
              height: '760px',
              borderRadius: '24px',
              overflow: 'hidden',
              position: 'relative',
              border: '2px solid #00f0ff',
              boxShadow: '0 20px 60px rgba(0,0,0,0.9)'
            }}
          >
            <img src={activeStory.mediaUrl} alt={activeStory.author} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, rgba(0,0,0,0.75) 0%, transparent 30%, transparent 60%, rgba(0,0,0,0.92) 100%)' }} />

            {/* Story Top Progress & Author */}
            <div style={{ position: 'absolute', top: '14px', left: '14px', right: '14px' }}>
              <div style={{ height: '3px', background: 'rgba(255,255,255,0.3)', borderRadius: '2px', overflow: 'hidden', marginBottom: '12px' }}>
                <div style={{ width: '75%', height: '100%', background: '#00ff88' }} />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <img src={activeStory.avatar} alt={activeStory.author} style={{ width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover', border: '2px solid #00ff88' }} />
                  <div>
                    <div style={{ fontWeight: 800, fontSize: '0.92rem' }}>{activeStory.author} ✓</div>
                    <div style={{ fontSize: '0.72rem', color: '#00ff88' }}>📍 {activeStory.location} • {activeStory.time}</div>
                  </div>
                </div>
                <button onClick={() => setActiveStory(null)} style={{ background: 'rgba(0,0,0,0.6)', border: 'none', color: '#fff', width: '34px', height: '34px', borderRadius: '50%', cursor: 'pointer' }}>✕</button>
              </div>
            </div>

            {/* Sticker Equip al Centro/Basso */}
            <div style={{
              position: 'absolute',
              bottom: '130px',
              left: '20px',
              right: '20px',
              background: 'rgba(8, 12, 24, 0.9)',
              border: '1.5px solid #00f0ff',
              borderRadius: '16px',
              padding: '12px 16px'
            }}>
              <div style={{ fontSize: '0.72rem', color: '#00f0ff', fontWeight: 900 }}>🎛️ EQUIP IN USO NELLA STORIA ({activeStory.bpm} BPM):</div>
              <div style={{ fontSize: '0.95rem', fontWeight: 800, color: '#fff', margin: '3px 0' }}>{activeStory.equipHighlight}</div>
              <div style={{ fontSize: '0.84rem', color: '#cbd5e1' }}>{activeStory.caption}</div>
            </div>

            {/* Quick Reactions */}
            <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
              {['🔥', '💣', '🎛️', '🙌', '💎'].map(emo => (
                <button
                  key={emo}
                  onClick={() => {
                    triggerToast(`Hai inviato ${emo} alla storia di ${activeStory.author}!`);
                    setActiveStory(null);
                  }}
                  style={{ flex: 1, padding: '10px', borderRadius: '12px', background: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', fontSize: '1.3rem', cursor: 'pointer' }}
                >
                  {emo}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* DIRECT MESSAGES (DM) COLLAB DRAWER */}
      {showDmDrawer && (
        <div style={{
          position: 'fixed',
          top: '75px',
          right: '20px',
          width: '360px',
          background: 'rgba(12, 16, 30, 0.98)',
          border: '1.5px solid #00f0ff',
          borderRadius: '18px',
          padding: '1.2rem',
          zIndex: 2100,
          boxShadow: '0 20px 50px rgba(0,0,0,0.85)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px', marginBottom: '10px' }}>
            <strong style={{ color: '#00f0ff' }}>✈️ Direct DJ &amp; Scambio Stems ({dmRecipient})</strong>
            <button onClick={() => setShowDmDrawer(false)} style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>✕</button>
          </div>
          <div style={{ maxHeight: '220px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '10px' }}>
            {dmHistory.map((m, idx) => (
              <div key={idx} style={{ background: m.from === 'Tu' ? 'rgba(0,240,255,0.15)' : 'rgba(255,255,255,0.06)', padding: '8px 12px', borderRadius: '10px', fontSize: '0.82rem' }}>
                <div style={{ fontWeight: 800, color: '#00ff88', fontSize: '0.74rem' }}>{m.from} • {m.time}</div>
                <div>{m.text}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: '6px' }}>
            <input
              type="text"
              value={dmInput}
              onChange={(e) => setDmInput(e.target.value)}
              placeholder={`Scrivi a ${dmRecipient}...`}
              style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', background: '#060811', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', fontSize: '0.82rem' }}
            />
            <button
              onClick={() => {
                if (!dmInput.trim()) return;
                setDmHistory(prev => [...prev, { from: 'Tu', text: dmInput, time: 'Adesso' }]);
                setDmInput('');
              }}
              style={{ background: '#00f0ff', color: '#000', border: 'none', padding: '8px 12px', borderRadius: '8px', fontWeight: 800, cursor: 'pointer' }}
            >
              Invia
            </button>
          </div>
        </div>
      )}

      {/* CREATOR STUDIO MODAL */}
      {showCreatorModal && (
        <DJCreatorStudioModal
          onClose={() => setShowCreatorModal(false)}
          onPublished={() => {
            setPosts(loadFlowFeedPosts());
            setStories(loadFlowFeedStories());
          }}
        />
      )}

      <style>{`
        @media (max-width: 980px) {
          .flowfeed-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
