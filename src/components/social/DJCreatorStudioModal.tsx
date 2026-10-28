"use client";
import React, { useState, useRef } from 'react';
import {
  FeedPost,
  FeedStory,
  EquipmentTag,
  PRO_EQUIPMENT_CATALOG,
  VISUAL_FILTERS,
  CURATED_STUDIO_PHOTOS,
  addFlowFeedPost,
  addFlowFeedStory
} from '@/lib/social/FlowFeedStore';

interface DJCreatorStudioProps {
  embedded?: boolean;
  onClose?: () => void;
  onPublished?: (post?: FeedPost, story?: FeedStory) => void;
  defaultAuthor?: string;
  defaultHandle?: string;
  defaultAvatar?: string;
  defaultTicker?: string;
}

const PRESET_DJ_PROFILES = [
  {
    author: 'Davide Squillace',
    handle: '@davidesquillace',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80',
    badge: 'HEADLINER DJ • CIRCOLOCO',
    ticker: '$SQUILLACE'
  },
  {
    author: 'Anyma',
    handle: '@anyma',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    badge: 'AFTERLIFE • GENESYS',
    ticker: '$GENESYS'
  },
  {
    author: 'Boris Brejcha',
    handle: '@borisbrejcha',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    badge: 'HIGH-TECH MINIMAL KING',
    ticker: '$JOKER'
  },
  {
    author: 'Charlotte de Witte',
    handle: '@charlottedewitte',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    badge: 'KNTXT LABEL BOSS',
    ticker: '$KNTXT'
  },
  {
    author: 'Dario DJ (FlowPulse Resident)',
    handle: '@dariodj_official',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
    badge: 'FLOWPULSE ORACLE ARCHITECT',
    ticker: '$DARIO'
  }
];

export default function DJCreatorStudioModal({
  embedded = false,
  onClose,
  onPublished,
  defaultAuthor = 'Davide Squillace',
  defaultHandle = '@davidesquillace',
  defaultAvatar = 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80',
  defaultTicker = '$SQUILLACE'
}: DJCreatorStudioProps) {
  const [selectedProfileIdx, setSelectedProfileIdx] = useState(0);
  const [author, setAuthor] = useState(defaultAuthor);
  const [handle, setHandle] = useState(defaultHandle);
  const [avatar, setAvatar] = useState(defaultAvatar);
  const [coinTicker, setCoinTicker] = useState(defaultTicker);
  const [artistBadge, setArtistBadge] = useState('HEADLINER DJ • CIRCOLOCO');

  const [mode, setMode] = useState<'post' | 'equip_rig' | 'reel' | 'stem_drop' | 'story'>('equip_rig');
  const [content, setContent] = useState(
    "Sessione in studio con il nuovo routing analogico + FlowPulse Oracle: Kick 909 nel Pultec EQP-1A (boost 52Hz / scavo 265Hz), basso rolling sul Moog Sub 37 e controllo live su Xone:96. Toccate i pin sulla foto per vedere tutte le impostazioni dell'equip! 🔥🎛️"
  );
  const [location, setLocation] = useState('DC10 Ibiza — Studio & Terrace Booth');
  const [collaboratorsInput, setCollaboratorsInput] = useState('@borisbrejcha, @anyma');
  const [hashtagsInput, setHashtagsInput] = useState('#StudioEquip #TechHouse #MoogSub37 #PultecTrick #Xone96 #FlowPulsePro');

  const [images, setImages] = useState<string[]>([CURATED_STUDIO_PHOTOS[0].url]);
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [visualFilter, setVisualFilter] = useState<FeedPost['visualFilter']>('dc10');
  const [aspectRatio, setAspectRatio] = useState<FeedPost['aspectRatio']>('4:5');

  // Equipment Pinning State ("Quello che facciamo con l'equip")
  const [equipmentTags, setEquipmentTags] = useState<EquipmentTag[]>([
    {
      id: 'tag_init_1',
      name: 'Allen & Heath Xone:96',
      brand: 'Allen & Heath',
      category: 'DJ Booth',
      x: 35,
      y: 60,
      patchNote: 'VCF Filter HPF 110Hz + Crunch analogico sul bus percussioni'
    },
    {
      id: 'tag_init_2',
      name: 'Moog Subsequent 37',
      brand: 'Moog Music',
      category: 'Analog Synth',
      x: 68,
      y: 48,
      patchNote: 'Sub <120Hz in Mono puro + Multidrive 45% + Cutoff 820Hz'
    },
    {
      id: 'tag_init_3',
      name: 'Pultec EQP-1A Tube EQ',
      brand: 'Pulse Techniques',
      category: 'Outboard & Mastering',
      x: 50,
      y: 28,
      patchNote: 'Low-End Trick +4.5dB @ 52Hz + Scavo fango @ 265Hz'
    }
  ]);
  const [selectedCatalogIdx, setSelectedCatalogIdx] = useState(0);
  const [customEquipName, setCustomEquipName] = useState('');
  const [customPatchNote, setCustomPatchNote] = useState('');
  const [pinPlacementActive, setPinPlacementActive] = useState(true);
  const [signalChainSummary, setSignalChainSummary] = useState(
    'Roland TR-909 + Moog Sub 37 ➔ Pultec EQP-1A ➔ Allen & Heath Xone:96 ➔ FlowPulse Hit-Record Oracle'
  );

  // Audio & Stems State
  const [includeAudio, setIncludeAudio] = useState(true);
  const [trackTitle, setTrackTitle] = useState('Midnight Equip Session (Original Club Mix)');
  const [genreStyle, setGenreStyle] = useState<'tech_house' | 'melodic_techno' | 'minimal_brejcha' | 'warehouse_acid' | 'afro_house'>('tech_house');
  const [bpm, setBpm] = useState(128);
  const [musicalKey, setMusicalKey] = useState('Cm');
  const [customAudioUrl, setCustomAudioUrl] = useState<string | undefined>(undefined);
  const [hasStemsDownload, setHasStemsDownload] = useState(true);
  const [stemNamesInput, setStemNamesInput] = useState('01_Kick_Pultec_52Hz.wav, 02_Moog_RollingSub.wav, 03_Analog_Lead_Unison.wav, 04_Xone96_PercBus.wav');

  // Web3 & Token Gate State
  const [locked, setLocked] = useState(false);
  const [price, setPrice] = useState('25.00');
  const [publishSuccessMsg, setPublishSuccessMsg] = useState('');

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const audioInputRef = useRef<HTMLInputElement | null>(null);

  const selectPresetProfile = (idx: number) => {
    setSelectedProfileIdx(idx);
    const p = PRESET_DJ_PROFILES[idx];
    if (p) {
      setAuthor(p.author);
      setHandle(p.handle);
      setAvatar(p.avatar);
      setArtistBadge(p.badge);
      setCoinTicker(p.ticker);
    }
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;
    Array.from(files).forEach(file => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setImages(prev => [...prev, reader.result as string]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleAudioUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    setCustomAudioUrl(url);
    setTrackTitle(file.name.replace(/\.[^/.]+$/, ''));
  };

  const handleImageClickForPin = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!pinPlacementActive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(8, Math.min(92, Math.round(((e.clientX - rect.left) / rect.width) * 100)));
    const y = Math.max(8, Math.min(92, Math.round(((e.clientY - rect.top) / rect.height) * 100)));

    const catItem = PRO_EQUIPMENT_CATALOG[selectedCatalogIdx] || PRO_EQUIPMENT_CATALOG[0];
    const equipName = customEquipName.trim() || catItem.name;
    const patchNote = customPatchNote.trim() || catItem.defaultNote;

    const newTag: EquipmentTag = {
      id: `eq_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      name: equipName,
      brand: catItem.brand,
      category: catItem.category,
      x,
      y,
      patchNote
    };
    setEquipmentTags(prev => [...prev, newTag]);
    setCustomEquipName('');
    setCustomPatchNote('');
  };

  const removeEquipTag = (id: string) => {
    setEquipmentTags(prev => prev.filter(t => t.id !== id));
  };

  const handlePublish = () => {
    if (mode === 'story') {
      const newStory: FeedStory = {
        id: `story_${Date.now()}`,
        author,
        handle,
        avatar,
        verified: true,
        isLive: true,
        seen: false,
        mediaUrl: images[0] || CURATED_STUDIO_PHOTOS[0].url,
        caption: content.slice(0, 140),
        location,
        equipHighlight: equipmentTags.map(t => t.name).slice(0, 2).join(' + ') || 'Setup Custom DJ',
        genreStyle,
        bpm,
        time: 'ADESSO • LIVE'
      };
      addFlowFeedStory(newStory);
      setPublishSuccessMsg('✅ Storia 24h pubblicata in cima al Flow Feed!');
      if (onPublished) onPublished(undefined, newStory);
      if (onClose) setTimeout(() => onClose(), 900);
      return;
    }

    const newPost: FeedPost = {
      id: `post_${Date.now()}`,
      author,
      handle,
      avatar,
      verified: true,
      artistBadge,
      coinTicker,
      location,
      collaborators: collaboratorsInput
        .split(/[,\s]+/)
        .map(s => s.trim())
        .filter(Boolean)
        .map(s => (s.startsWith('@') ? s : `@${s}`)),
      time: 'Adesso',
      postType: mode,
      content,
      hashtags: hashtagsInput
        .split(/[\s,]+/)
        .map(s => s.trim())
        .filter(Boolean)
        .map(s => (s.startsWith('#') ? s : `#${s}`)),
      images: images.length > 0 ? images : [CURATED_STUDIO_PHOTOS[0].url],
      visualFilter,
      aspectRatio,
      equipmentTags,
      signalChainSummary,
      audioTrack: includeAudio
        ? {
            title: trackTitle || 'Studio Session ID',
            genreStyle,
            bpm,
            musicalKey,
            lufs: '-6.0 LUFS (Hit-Record Master)',
            durationSec: 32,
            customAudioUrl,
            hasStemsDownload,
            stemNames: stemNamesInput.split(',').map(s => s.trim()).filter(Boolean)
          }
        : undefined,
      likes: 1,
      likedByMe: true,
      savedByMe: false,
      reposts: 0,
      repostedByMe: false,
      price: price || '20.00',
      locked,
      unlockedByMe: false,
      comments: []
    };

    addFlowFeedPost(newPost);
    setPublishSuccessMsg('🚀 Post + Equip Tag + Stems pubblicato sul Flow Feed Instagram!');
    if (onPublished) onPublished(newPost, undefined);
    if (onClose) setTimeout(() => onClose(), 900);
  };

  const activeImage = images[activeSlideIdx] || images[0] || CURATED_STUDIO_PHOTOS[0].url;
  const activeFilterCss = VISUAL_FILTERS[visualFilter]?.css || 'none';

  const studioBody = (
    <div style={{
      background: 'linear-gradient(165deg, rgba(16, 19, 34, 0.98), rgba(9, 11, 20, 0.99))',
      border: '1px solid rgba(0, 240, 255, 0.28)',
      borderRadius: '20px',
      padding: embedded ? '1.8rem' : '2rem',
      color: '#fff',
      boxShadow: '0 24px 60px rgba(0,0,0,0.85)',
      maxWidth: embedded ? '100%' : '1120px',
      width: '100%',
      margin: '0 auto'
    }}>
      {/* Top Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1.2rem', marginBottom: '1.5rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <span style={{ background: 'linear-gradient(90deg, #ff007a, #00f0ff)', padding: '5px 12px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '0.8px' }}>
              📸 INSTAGRAM PRO DJ CREATOR STUDIO
            </span>
            <span style={{ color: '#00ff88', fontSize: '0.82rem', fontWeight: 700 }}>
              🎛️ Equipment Tagging + Multi-Slide + Stem Drop
            </span>
          </div>
          <h2 style={{ margin: '8px 0 0 0', fontSize: '1.65rem' }}>
            Pubblica nel Flow Feed (Musica, Studio & Equip)
          </h2>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', width: '40px', height: '40px', borderRadius: '50%', fontSize: '1.2rem', cursor: 'pointer' }}
          >
            ✕
          </button>
        )}
      </div>

      {/* Selettore Rapido Profilo DJ (Per i Grandi DJ Ospiti) */}
      <div style={{ marginBottom: '1.4rem', background: 'rgba(255,255,255,0.03)', padding: '12px 16px', borderRadius: '14px', border: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ fontSize: '0.8rem', color: '#94a3b8', marginBottom: '8px', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.6px' }}>
          🎧 Identità DJ Attiva (Scegli un Top DJ o usa il tuo profilo):
        </div>
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
          {PRESET_DJ_PROFILES.map((p, idx) => (
            <button
              key={p.handle}
              type="button"
              onClick={() => selectPresetProfile(idx)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '6px 12px',
                borderRadius: '999px',
                border: selectedProfileIdx === idx ? '1.5px solid #00f0ff' : '1px solid rgba(255,255,255,0.14)',
                background: selectedProfileIdx === idx ? 'rgba(0, 240, 255, 0.16)' : 'rgba(0,0,0,0.4)',
                color: '#fff',
                cursor: 'pointer',
                fontSize: '0.84rem',
                fontWeight: selectedProfileIdx === idx ? 700 : 500
              }}
            >
              <img src={p.avatar} alt={p.author} style={{ width: '24px', height: '24px', borderRadius: '50%', objectFit: 'cover' }} />
              <span>{p.author}</span>
              <span style={{ color: '#00f0ff', fontSize: '0.75rem' }}>✓</span>
            </button>
          ))}
        </div>
      </div>

      {/* Selettore Formato Post (5 Modalità Social) */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
        {[
          { id: 'equip_rig', label: '🎛️ Rig & Equip Breakdown', desc: 'Tagga Synth, CDJ, Mixer & Outboard sulla foto' },
          { id: 'post', label: '📸 Post / Carousel', desc: 'Foto multiple + Audio Preview' },
          { id: 'reel', label: '🎬 Reel / Live Club Clip', desc: 'Formato verticale da club & festival' },
          { id: 'stem_drop', label: '💿 Stem & Sample Pack Drop', desc: 'Scaricabile coi Token / FPM Coin' },
          { id: 'story', label: '⚡ Story 24h Live', desc: 'Appare nel cerchio luminoso in alto' }
        ].map(tab => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setMode(tab.id as any)}
            style={{
              flex: '1 1 180px',
              textAlign: 'left',
              padding: '12px 14px',
              borderRadius: '12px',
              border: mode === tab.id ? '1.5px solid #00ff88' : '1px solid rgba(255,255,255,0.1)',
              background: mode === tab.id ? 'linear-gradient(135deg, rgba(0,255,136,0.16), rgba(0,240,255,0.08))' : 'rgba(255,255,255,0.03)',
              color: '#fff',
              cursor: 'pointer'
            }}
          >
            <div style={{ fontWeight: 800, fontSize: '0.92rem', color: mode === tab.id ? '#00ff88' : '#fff' }}>{tab.label}</div>
            <div style={{ fontSize: '0.74rem', color: '#94a3b8', marginTop: '3px' }}>{tab.desc}</div>
          </button>
        ))}
      </div>

      {/* Main 2-Column Creator Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '1.8rem' }}>
        
        {/* COLONNA SINISTRA: ANTEPRIMA INTERATTIVA + PIN EQUIP SULLA FOTO */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: '#00f0ff' }}>
              👆 CLICCA SULLA FOTO PER PIAZZARE IL TAG DELL&apos;EQUIP ({equipmentTags.length} attivi)
            </span>
            <div style={{ display: 'flex', gap: '6px' }}>
              {(['1:1', '4:5', '16:9'] as const).map(r => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setAspectRatio(r)}
                  style={{
                    padding: '3px 9px',
                    fontSize: '0.75rem',
                    borderRadius: '6px',
                    border: aspectRatio === r ? '1px solid #00f0ff' : '1px solid rgba(255,255,255,0.15)',
                    background: aspectRatio === r ? 'rgba(0,240,255,0.2)' : 'transparent',
                    color: '#fff',
                    cursor: 'pointer'
                  }}
                >
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Image Canvas */}
          <div
            onClick={handleImageClickForPin}
            style={{
              position: 'relative',
              width: '100%',
              height: aspectRatio === '4:5' ? '410px' : aspectRatio === '1:1' ? '360px' : '260px',
              borderRadius: '16px',
              overflow: 'hidden',
              border: '2px solid rgba(0, 240, 255, 0.35)',
              cursor: pinPlacementActive ? 'crosshair' : 'default',
              background: '#05070e'
            }}
          >
            <img
              src={activeImage}
              alt="Anteprima Post DJ"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                filter: activeFilterCss,
                transition: 'filter 0.25s ease'
              }}
            />

            {/* Badge In Alto */}
            <div style={{ position: 'absolute', top: '12px', left: '12px', background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(8px)', padding: '5px 11px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 700, color: '#00ff88', border: '1px solid rgba(0,255,136,0.4)' }}>
              🎛️ Click sulla foto = Aggiungi Pin Equip
            </div>

            {images.length > 1 && (
              <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(0,0,0,0.75)', padding: '4px 10px', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 700 }}>
                Slide {activeSlideIdx + 1}/{images.length}
              </div>
            )}

            {/* Pins dell'Equip piazzati sulla foto */}
            {equipmentTags.map((tag, idx) => (
              <div
                key={tag.id}
                onClick={(e) => {
                  e.stopPropagation();
                  removeEquipTag(tag.id);
                }}
                title="Clicca per rimuovere questo tag"
                style={{
                  position: 'absolute',
                  left: `${tag.x}%`,
                  top: `${tag.y}%`,
                  transform: 'translate(-50%, -50%)',
                  background: 'rgba(10, 14, 26, 0.92)',
                  border: '1.5px solid #00f0ff',
                  borderRadius: '12px',
                  padding: '5px 10px',
                  fontSize: '0.74rem',
                  color: '#fff',
                  boxShadow: '0 4px 16px rgba(0,240,255,0.4)',
                  whiteSpace: 'nowrap',
                  cursor: 'pointer',
                  zIndex: 5
                }}
              >
                <div style={{ fontWeight: 800, color: '#00f0ff', display: 'flex', alignItems: 'center', gap: '5px' }}>
                  <span>#{idx + 1} {tag.name}</span>
                  <span style={{ color: '#ff4d6d', fontSize: '0.7rem' }}>✕</span>
                </div>
                <div style={{ fontSize: '0.66rem', color: '#cbd5e1', maxWidth: '190px', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  {tag.patchNote}
                </div>
              </div>
            ))}
          </div>

          {/* Selettore Foto Studio / Upload dal PC */}
          <div style={{ marginTop: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '0.78rem', color: '#94a3b8', fontWeight: 700 }}>GALLERIA STUDIO / CLUB O CARICA FOTO TUE:</span>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                style={{ background: 'rgba(0, 240, 255, 0.15)', border: '1px solid #00f0ff', color: '#00f0ff', padding: '5px 12px', borderRadius: '8px', fontSize: '0.78rem', fontWeight: 700, cursor: 'pointer' }}
              >
                📤 Carica Foto / Carousel dal Dispositivo
              </button>
              <input ref={fileInputRef} type="file" accept="image/*" multiple onChange={handlePhotoUpload} style={{ display: 'none' }} />
            </div>

            <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '6px' }}>
              {CURATED_STUDIO_PHOTOS.map((photo, i) => (
                <div
                  key={i}
                  onClick={() => {
                    setImages([photo.url]);
                    setActiveSlideIdx(0);
                  }}
                  style={{
                    minWidth: '74px',
                    height: '58px',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    border: activeImage === photo.url ? '2px solid #00ff88' : '1px solid rgba(255,255,255,0.15)',
                    cursor: 'pointer',
                    position: 'relative'
                  }}
                  title={photo.label}
                >
                  <img src={photo.url} alt={photo.label} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          </div>

          {/* Filtri Visivi Club (Afterlife, DC10, Berghain, Acid) */}
          <div style={{ marginTop: '12px' }}>
            <div style={{ fontSize: '0.78rem', color: '#94a3b8', fontWeight: 700, marginBottom: '6px' }}>
              🎨 FILTRO VISIVO INSTAGRAM / CLUB:
            </div>
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
              {(Object.keys(VISUAL_FILTERS) as Array<FeedPost['visualFilter']>).map(fKey => (
                <button
                  key={fKey}
                  type="button"
                  onClick={() => setVisualFilter(fKey)}
                  style={{
                    padding: '6px 11px',
                    borderRadius: '8px',
                    border: visualFilter === fKey ? `1.5px solid ${VISUAL_FILTERS[fKey].badgeColor}` : '1px solid rgba(255,255,255,0.12)',
                    background: visualFilter === fKey ? 'rgba(255,255,255,0.12)' : 'rgba(0,0,0,0.4)',
                    color: '#fff',
                    fontSize: '0.76rem',
                    fontWeight: visualFilter === fKey ? 800 : 500,
                    cursor: 'pointer'
                  }}
                >
                  {VISUAL_FILTERS[fKey].label}
                </button>
              ))}
            </div>
          </div>

          {/* Box Configurazione Pin Equip */}
          <div style={{ marginTop: '14px', background: 'rgba(0, 240, 255, 0.05)', border: '1px solid rgba(0, 240, 255, 0.22)', borderRadius: '12px', padding: '12px' }}>
            <div style={{ fontSize: '0.82rem', fontWeight: 800, color: '#00f0ff', marginBottom: '8px' }}>
              🎛️ Seleziona Macchina / Synth / Mixer da piazzare al prossimo click sulla foto:
            </div>
            <select
              value={selectedCatalogIdx}
              onChange={(e) => setSelectedCatalogIdx(Number(e.target.value))}
              style={{ width: '100%', padding: '9px', borderRadius: '8px', background: '#0b0f1d', color: '#fff', border: '1px solid rgba(255,255,255,0.2)', marginBottom: '8px', fontSize: '0.85rem' }}
            >
              {PRO_EQUIPMENT_CATALOG.map((item, idx) => (
                <option key={item.name} value={idx}>
                  [{item.category}] {item.name} — {item.defaultNote}
                </option>
              ))}
            </select>
            <div style={{ display: 'flex', gap: '8px' }}>
              <input
                type="text"
                value={customEquipName}
                onChange={(e) => setCustomEquipName(e.target.value)}
                placeholder="Oppure scrivi nome equip custom..."
                style={{ flex: 1, padding: '8px 10px', borderRadius: '8px', background: '#0b0f1d', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', fontSize: '0.8rem' }}
              />
              <input
                type="text"
                value={customPatchNote}
                onChange={(e) => setCustomPatchNote(e.target.value)}
                placeholder="Nota patch (es. Boost 52Hz, Cutoff 800Hz)..."
                style={{ flex: 1.3, padding: '8px 10px', borderRadius: '8px', background: '#0b0f1d', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', fontSize: '0.8rem' }}
              />
            </div>
          </div>
        </div>

        {/* COLONNA DESTRA: CAPTION, SIGNAL CHAIN, AUDIO STEMS & TOKEN GATE */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#94a3b8', marginBottom: '5px' }}>
              ✍️ DESCRIZIONE POST / DIETRO LE QUINTE DELLO STUDIO:
            </label>
            <textarea
              rows={4}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Racconta come hai creato il suono, quale equip hai usato in studio o in consolle..."
              style={{ width: '100%', padding: '12px', borderRadius: '10px', background: 'rgba(0,0,0,0.55)', border: '1px solid rgba(255,255,255,0.18)', color: '#fff', fontSize: '0.92rem', lineHeight: 1.45 }}
            />
          </div>

          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: 700, color: '#00ff88', marginBottom: '5px' }}>
              🔌 CATENA DEL SEGNALE COMPLETA (SIGNAL CHAIN VISIBILE NEL POST):
            </label>
            <input
              type="text"
              value={signalChainSummary}
              onChange={(e) => setSignalChainSummary(e.target.value)}
              style={{ width: '100%', padding: '10px 12px', borderRadius: '10px', background: 'rgba(0, 255, 136, 0.06)', border: '1px solid rgba(0, 255, 136, 0.3)', color: '#e2e8f0', fontSize: '0.85rem' }}
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', color: '#94a3b8', marginBottom: '4px' }}>📍 Location Club / Studio</label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                style={{ width: '100%', padding: '9px 11px', borderRadius: '8px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', fontSize: '0.84rem' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '0.76rem', color: '#94a3b8', marginBottom: '4px' }}>🤝 Tag Colleghi DJ (Co-Producers)</label>
              <input
                type="text"
                value={collaboratorsInput}
                onChange={(e) => setCollaboratorsInput(e.target.value)}
                style={{ width: '100%', padding: '9px 11px', borderRadius: '8px', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', fontSize: '0.84rem' }}
              />
            </div>
          </div>

          {/* Modulo Audio & Stems Interattivi */}
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '12px', padding: '12px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 800, fontSize: '0.88rem', color: '#00f0ff', cursor: 'pointer' }}>
                <input type="checkbox" checked={includeAudio} onChange={(e) => setIncludeAudio(e.target.checked)} />
                🎵 Includi Player Waveform Interattivo + Isolatore Stems (Kick/Bass/Synth)
              </label>
              <button
                type="button"
                onClick={() => audioInputRef.current?.click()}
                style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', color: '#fff', padding: '4px 10px', borderRadius: '6px', fontSize: '0.75rem', cursor: 'pointer' }}
              >
                🎧 Carica WAV/MP3
              </button>
              <input ref={audioInputRef} type="file" accept="audio/*" onChange={handleAudioUpload} style={{ display: 'none' }} />
            </div>

            {includeAudio && (
              <>
                <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1.2fr 0.7fr 0.7fr', gap: '8px', marginBottom: '8px' }}>
                  <input
                    type="text"
                    value={trackTitle}
                    onChange={(e) => setTrackTitle(e.target.value)}
                    placeholder="Titolo Traccia / Live ID"
                    style={{ padding: '8px', borderRadius: '8px', background: '#0b0f1d', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', fontSize: '0.82rem' }}
                  />
                  <select
                    value={genreStyle}
                    onChange={(e) => setGenreStyle(e.target.value as any)}
                    style={{ padding: '8px', borderRadius: '8px', background: '#0b0f1d', border: '1px solid rgba(255,255,255,0.15)', color: '#fff', fontSize: '0.82rem' }}
                  >
                    <option value="tech_house">Tech House (DC10 / Chris Lake)</option>
                    <option value="melodic_techno">Melodic Techno (Anyma / Afterlife)</option>
                    <option value="minimal_brejcha">High-Tech Minimal (Boris Brejcha)</option>
                    <option value="warehouse_acid">Warehouse Acid 303 (Charlotte)</option>
                    <option value="afro_house">Afro House (Keinemusik)</option>
                  </select>
                  <input
                    type="number"
                    value={bpm}
                    onChange={(e) => setBpm(Number(e.target.value))}
                    style={{ padding: '8px', borderRadius: '8px', background: '#0b0f1d', border: '1px solid rgba(255,255,255,0.15)', color: '#00ff88', fontWeight: 700, fontSize: '0.82rem' }}
                  />
                  <input
                    type="text"
                    value={musicalKey}
                    onChange={(e) => setMusicalKey(e.target.value)}
                    style={{ padding: '8px', borderRadius: '8px', background: '#0b0f1d', border: '1px solid rgba(255,255,255,0.15)', color: '#00f0ff', fontWeight: 700, fontSize: '0.82rem' }}
                  />
                </div>
                <input
                  type="text"
                  value={stemNamesInput}
                  onChange={(e) => setStemNamesInput(e.target.value)}
                  placeholder="Stems allegati (separati da virgola)..."
                  style={{ width: '100%', padding: '7px 10px', borderRadius: '8px', background: '#0b0f1d', border: '1px solid rgba(255,255,255,0.12)', color: '#94a3b8', fontSize: '0.76rem' }}
                />
              </>
            )}
          </div>

          {/* Monetizzazione Web3 & Token Gate */}
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', background: 'rgba(138, 43, 226, 0.08)', border: '1px solid rgba(138, 43, 226, 0.3)', padding: '10px 14px', borderRadius: '12px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.84rem', fontWeight: 700, cursor: 'pointer', flex: 1 }}>
              <input type="checkbox" checked={locked} onChange={(e) => setLocked(e.target.checked)} />
              🔒 Contenuto Esclusivo Token Gate (Sbloccabile con FPM Coin)
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ fontSize: '0.78rem', color: '#cbd5e1' }}>Prezzo Stems/Tip:</span>
              <input
                type="text"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                style={{ width: '74px', padding: '6px 8px', borderRadius: '8px', background: '#0b0f1d', border: '1px solid #00f0ff', color: '#00ff88', fontWeight: 800, textAlign: 'center' }}
              />
              <span style={{ fontSize: '0.8rem', fontWeight: 800, color: '#00f0ff' }}>FPM</span>
            </div>
          </div>

          {publishSuccessMsg && (
            <div style={{ padding: '10px 14px', borderRadius: '10px', background: 'rgba(0, 255, 136, 0.18)', border: '1px solid #00ff88', color: '#00ff88', fontWeight: 800, textAlign: 'center' }}>
              {publishSuccessMsg}
            </div>
          )}

          <button
            type="button"
            onClick={handlePublish}
            style={{
              width: '100%',
              padding: '15px',
              borderRadius: '12px',
              border: 'none',
              background: 'linear-gradient(90deg, #00f0ff 0%, #00ff88 50%, #00f0ff 100%)',
              color: '#040814',
              fontWeight: 900,
              fontSize: '1.05rem',
              cursor: 'pointer',
              boxShadow: '0 10px 25px rgba(0, 255, 136, 0.35)',
              textTransform: 'uppercase',
              letterSpacing: '0.6px'
            }}
          >
            🚀 Pubblica Ora nel Flow Feed ({mode === 'story' ? 'Storia 24h' : `${equipmentTags.length} Equip Taggati`})
          </button>
        </div>

      </div>
    </div>
  );

  if (embedded) {
    return studioBody;
  }

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      background: 'rgba(3, 5, 12, 0.86)',
      backdropFilter: 'blur(14px)',
      zIndex: 2000,
      overflowY: 'auto',
      padding: '2rem 1rem',
      display: 'flex',
      alignItems: 'flex-start',
      justifyContent: 'center'
    }}>
      {studioBody}
    </div>
  );
}
