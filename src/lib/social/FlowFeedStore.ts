"use client";

export interface EquipmentTag {
  id: string;
  name: string;
  brand: string;
  category: 'DJ Booth' | 'Analog Synth' | 'Drum Machine' | 'Outboard & Mastering' | 'DAW & Oracle' | 'Controller & FX';
  x: number; // 0..100 % sulla foto
  y: number; // 0..100 % sulla foto
  patchNote: string;
  priceEstimate?: string;
}

export interface FeedComment {
  id: string;
  author: string;
  handle: string;
  avatar: string;
  verified: boolean;
  text: string;
  time: string;
  likes: number;
}

export interface FeedPost {
  id: string;
  author: string;
  handle: string;
  avatar: string;
  verified: boolean;
  artistBadge: string;
  coinTicker: string;
  location: string;
  collaborators: string[];
  time: string;
  postType: 'post' | 'equip_rig' | 'reel' | 'stem_drop';
  content: string;
  hashtags: string[];
  images: string[];
  visualFilter: 'none' | 'afterlife' | 'dc10' | 'berghain' | 'acid' | 'vhs';
  aspectRatio: '1:1' | '4:5' | '16:9';
  equipmentTags: EquipmentTag[];
  signalChainSummary: string;
  audioTrack?: {
    title: string;
    genreStyle: 'tech_house' | 'melodic_techno' | 'minimal_brejcha' | 'warehouse_acid' | 'afro_house';
    bpm: number;
    musicalKey: string;
    lufs: string;
    durationSec: number;
    customAudioUrl?: string;
    hasStemsDownload: boolean;
    stemNames: string[];
  };
  likes: number;
  likedByMe: boolean;
  savedByMe: boolean;
  reposts: number;
  repostedByMe: boolean;
  price: string;
  locked: boolean;
  unlockedByMe?: boolean;
  comments: FeedComment[];
}

export interface FeedStory {
  id: string;
  author: string;
  handle: string;
  avatar: string;
  verified: boolean;
  isLive?: boolean;
  seen?: boolean;
  mediaUrl: string;
  caption: string;
  location: string;
  equipHighlight: string;
  genreStyle: 'tech_house' | 'melodic_techno' | 'minimal_brejcha' | 'warehouse_acid' | 'afro_house';
  bpm: number;
  time: string;
}

export interface EquipCatalogItem {
  name: string;
  brand: string;
  category: EquipmentTag['category'];
  defaultNote: string;
}

export const PRO_EQUIPMENT_CATALOG: EquipCatalogItem[] = [
  { name: 'Pioneer CDJ-3000', brand: 'AlphaTheta / Pioneer DJ', category: 'DJ Booth', defaultNote: 'Master Deck 4-Beat Loop + Key Sync attivo' },
  { name: 'Allen & Heath Xone:96', brand: 'Allen & Heath', category: 'DJ Booth', defaultNote: 'Filtro analogico VCF HPF 110Hz + Crunch Drive' },
  { name: 'PlayDifferently MODEL 1', brand: 'PlayDifferently', category: 'DJ Booth', defaultNote: 'Sculpt EQ semi-parametrico + Analog Overdrive' },
  { name: 'Pioneer DJM-V10', brand: 'AlphaTheta / Pioneer DJ', category: 'DJ Booth', defaultNote: 'Compressore per canale + 4-Band EQ + Shimmer Send' },
  { name: 'Roland TR-909 Rhythm Composer', brand: 'Roland', category: 'Drum Machine', defaultNote: 'Kick 50Hz Pultec Trick + Open Hat in levare' },
  { name: 'Roland TB-303 Bass Line', brand: 'Roland', category: 'Analog Synth', defaultNote: 'Sequenza 16th Acid con Accent + Slide risonante' },
  { name: 'Moog Subsequent 37', brand: 'Moog Music', category: 'Analog Synth', defaultNote: 'Rolling Sub-Bass 24dB Ladder + Multidrive 45%' },
  { name: 'Sequential Prophet-6', brand: 'Sequential', category: 'Analog Synth', defaultNote: 'Afterlife Brass Chords + Poly Mod Filter Sweep' },
  { name: 'Elektron Analog Rytm MKII', brand: 'Elektron', category: 'Drum Machine', defaultNote: 'Dual VCO Kick + Poliritmia Percussiva con Overbridge' },
  { name: 'Ableton Push 3 Standalone', brand: 'Ableton', category: 'Controller & FX', defaultNote: 'Controllo MPE Live + Clip Launcher & Drum Rack' },
  { name: 'Pultec EQP-1A Tube EQ', brand: 'Pulse Techniques', category: 'Outboard & Mastering', defaultNote: 'Low-End Trick: Boost +4dB a 50Hz + Scavo 265Hz' },
  { name: 'SSL Fusion Stereo Processor', brand: 'Solid State Logic', category: 'Outboard & Mastering', defaultNote: 'Vintage Drive + High Frequency Compressor + Stereo Image' },
  { name: 'Access Virus TI2 Polar', brand: 'Access Music', category: 'Analog Synth', defaultNote: '9-Voice Unison Hypersaw Lead + Pitch Scoop' },
  { name: 'FlowPulse DAW Hit-Record Oracle', brand: 'FlowPulse Pro', category: 'DAW & Oracle', defaultNote: 'Neurone per Stringa + Oxford Inflator 0.98 Peak' },
  { name: 'Technics SL-1210MK7', brand: 'Technics', category: 'DJ Booth', defaultNote: 'Vinile Dubplate 180g con testina Ortofon Concorde Club' },
  { name: 'Eventide H90 Harmonizer', brand: 'Eventide', category: 'Controller & FX', defaultNote: 'Blackhole Shimmer Reverb sul Send ausiliario del mixer' }
];

export const VISUAL_FILTERS: Record<FeedPost['visualFilter'], { label: string; css: string; badgeColor: string }> = {
  none:      { label: 'Originale',        css: 'none',                                                       badgeColor: '#8899ac' },
  afterlife: { label: 'Afterlife Cyber',  css: 'contrast(1.18) saturate(1.25) hue-rotate(-12deg) brightness(0.96)', badgeColor: '#00f0ff' },
  dc10:      { label: 'DC10 Ibiza Warm',  css: 'contrast(1.12) saturate(1.35) sepia(0.18) brightness(1.03)', badgeColor: '#ff7b00' },
  berghain:  { label: 'Berghain Raw B&W', css: 'grayscale(0.92) contrast(1.38) brightness(0.92)',            badgeColor: '#e2e8f0' },
  acid:      { label: 'Acid Neon 303',    css: 'contrast(1.24) saturate(1.55) hue-rotate(22deg)',            badgeColor: '#00ff88' },
  vhs:       { label: 'Analog Tape 90s',  css: 'contrast(1.08) saturate(0.88) sepia(0.25) brightness(0.98)', badgeColor: '#ff3366' }
};

export const CURATED_STUDIO_PHOTOS = [
  {
    label: 'Studio Analog Synth & Modular',
    url: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=85'
  },
  {
    label: 'Club Mainstage Laser & Crowd',
    url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=85'
  },
  {
    label: 'CDJ-3000 & Mixer Booth Close-Up',
    url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=85'
  },
  {
    label: 'Outboard Mastering Rack & Console',
    url: 'https://images.unsplash.com/photo-1598653222000-6b7b7a552625?auto=format&fit=crop&w=1200&q=85'
  },
  {
    label: 'Afterlife Visual Monolith Show',
    url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=85'
  },
  {
    label: 'Vinyl Turntable & Dubplate Crate',
    url: 'https://images.unsplash.com/photo-1461784121038-f088ca1e7714?auto=format&fit=crop&w=1200&q=85'
  }
];

export const INITIAL_STORIES: FeedStory[] = [
  {
    id: 'story_squillace',
    author: 'Davide Squillace',
    handle: '@davidesquillace',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80',
    verified: true,
    isLive: true,
    seen: false,
    mediaUrl: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1000&q=85',
    caption: 'Soundcheck finito al DC10 Ibiza! Xone:96 + Modulare collegato per stanotte 🔥',
    location: 'DC10 Ibiza — Circoloco',
    equipHighlight: 'Allen & Heath Xone:96 + Moog Sub 37',
    genreStyle: 'tech_house',
    bpm: 128,
    time: 'LIVE ORA'
  },
  {
    id: 'story_anyma',
    author: 'Anyma',
    handle: '@anyma',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    verified: true,
    isLive: false,
    seen: false,
    mediaUrl: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1000&q=85',
    caption: 'Programmazione del nuovo Horn Lead a 9 voci su Prophet-6 + FlowPulse Oracle 🌌',
    location: 'Sphere Las Vegas — Afterlife',
    equipHighlight: 'Sequential Prophet-6 + FlowPulse Oracle',
    genreStyle: 'melodic_techno',
    bpm: 126,
    time: '35m fa'
  },
  {
    id: 'story_brejcha',
    author: 'Boris Brejcha',
    handle: '@borisbrejcha',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
    verified: true,
    isLive: false,
    seen: false,
    mediaUrl: 'https://images.unsplash.com/photo-1598653222000-6b7b7a552625?auto=format&fit=crop&w=1000&q=85',
    caption: 'Nuovo Kick 3-Stage 49Hz con Pultec Trick pronto per il tour High-Tech Minimal 🃏',
    location: 'FCKNG SERIOUS Studio, Germany',
    equipHighlight: 'Pultec EQP-1A + FlowPulse DAW Oracle',
    genreStyle: 'minimal_brejcha',
    bpm: 125,
    time: '1h fa'
  },
  {
    id: 'story_charlotte',
    author: 'Charlotte de Witte',
    handle: '@charlottedewitte',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    verified: true,
    isLive: false,
    seen: false,
    mediaUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=85',
    caption: 'TB-303 Acid + Cassa 909 Ducked Rumble a 136 BPM. Ci vediamo stanotte in warehouse 💣',
    location: 'Flanders Expo — KNTXT',
    equipHighlight: 'Roland TB-303 + TR-909 + Pioneer DJM-V10',
    genreStyle: 'warehouse_acid',
    bpm: 136,
    time: '2h fa'
  },
  {
    id: 'story_keinemusik',
    author: 'Keinemusik (Rampa)',
    handle: '@keinemusikcrue',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    verified: true,
    isLive: false,
    seen: false,
    mediaUrl: 'https://images.unsplash.com/photo-1461784121038-f088ca1e7714?auto=format&fit=crop&w=1000&q=85',
    caption: 'Percussioni in legno + Marimba fisica registrate all’alba 🌴☁️',
    location: 'Tulum Beach — Kloud Stage',
    equipHighlight: 'Elektron Analog Rytm MKII + Moog Sub 37',
    genreStyle: 'afro_house',
    bpm: 120,
    time: '4h fa'
  }
];

export const INITIAL_POSTS: FeedPost[] = [
  {
    id: 'post_squillace_studio',
    author: 'Davide Squillace',
    handle: '@davidesquillace',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80',
    verified: true,
    artistBadge: 'HEADLINER DJ • CIRCOLOCO',
    coinTicker: '$SQUILLACE',
    location: 'DC10 Ibiza / FlowPulse Analog Lab',
    collaborators: ['@borisbrejcha', '@dariodj_official'],
    time: '42 minuti fa',
    postType: 'equip_rig',
    content: "Sessione notturna conclusa. Vi mostro esattamente la catena hardware + Oracle con cui abbiamo scolpito 'Ibiza Sunrise (DC10 Terrace Mix)': Kick 909 passato nel Pultec EQP-1A (boost a 50Hz e taglio a 265Hz), basso rolling sul Moog Sub 37 in mono sotto i 120Hz e stabs analogici sul Prophet-6. Cliccate sui pin della foto per vedere le impostazioni di ogni macchina e ascoltate gli Stems isolati qui sotto! 🔥🎛️",
    hashtags: ['#DavideSquillace', '#DC10Ibiza', '#StudioEquip', '#TechHouse', '#MoogSub37', '#PultecTrick', '#FlowPulsePro'],
    images: [
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1598653222000-6b7b7a552625?auto=format&fit=crop&w=1200&q=85'
    ],
    visualFilter: 'dc10',
    aspectRatio: '4:5',
    equipmentTags: [
      {
        id: 'eq_1',
        name: 'Moog Subsequent 37',
        brand: 'Moog Music',
        category: 'Analog Synth',
        x: 28,
        y: 62,
        patchNote: 'Rolling Bass 16th • Cutoff 780Hz, Multidrive 42%, Sub <120Hz 100% Mono'
      },
      {
        id: 'eq_2',
        name: 'Roland TR-909 Rhythm Composer',
        brand: 'Roland',
        category: 'Drum Machine',
        x: 68,
        y: 54,
        patchNote: 'Kick 3-Stage Phase-Locked (Click 3.2kHz + Knock 110Hz + Sub 50Hz)'
      },
      {
        id: 'eq_3',
        name: 'Pultec EQP-1A Tube EQ',
        brand: 'Pulse Techniques',
        category: 'Outboard & Mastering',
        x: 52,
        y: 26,
        patchNote: 'Low-End Trick +4.5dB @ 52Hz + Scavo -3.5dB @ 265Hz sul Bus Kick/Bass'
      },
      {
        id: 'eq_4',
        name: 'FlowPulse DAW Hit-Record Oracle',
        brand: 'FlowPulse Pro',
        category: 'DAW & Oracle',
        x: 45,
        y: 78,
        patchNote: 'Neurone Stringa Kick & Bass + Sonnox Oxford Inflator a -0.15 dBFS'
      }
    ],
    signalChainSummary: 'TR-909 + Moog Sub 37 ➔ Pultec EQP-1A (52Hz Boost / 265Hz Cut) ➔ Allen & Heath Xone:96 ➔ FlowPulse Hit-Record Oracle (Oxford Inflator)',
    audioTrack: {
      title: 'Ibiza Sunrise (DC10 Terrace Master & Stems)',
      genreStyle: 'tech_house',
      bpm: 128,
      musicalKey: 'Cm',
      lufs: '-6.2 LUFS',
      durationSec: 32,
      hasStemsDownload: true,
      stemNames: ['01_Kick_Pultec_50Hz.wav', '02_MoogSub37_RollingBass.wav', '03_Prophet6_Stabs.wav', '04_909_Hats_Clap.wav']
    },
    likes: 4820,
    likedByMe: false,
    savedByMe: true,
    reposts: 615,
    repostedByMe: false,
    price: '15.00',
    locked: false,
    comments: [
      {
        id: 'c_1',
        author: 'Boris Brejcha',
        handle: '@borisbrejcha',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
        verified: true,
        text: 'Quel taglio a 265Hz sul Pultec fa respirare il Moog da paura! Suona grossissimo fratello 🃏🔥',
        time: '28m fa',
        likes: 184
      },
      {
        id: 'c_2',
        author: 'Dario DJ',
        handle: '@dariodj_official',
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80',
        verified: true,
        text: 'Ho già clonato la catena del Kick nel Neurone Oracle della DAW, in consolle spacca tutto!',
        time: '15m fa',
        likes: 92
      }
    ]
  },
  {
    id: 'post_anyma_afterlife',
    author: 'Anyma',
    handle: '@anyma',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    verified: true,
    artistBadge: 'AFTERLIFE FOUNDER • GENESYS',
    coinTicker: '$GENESYS',
    location: 'Sphere Las Vegas — Afterlife Stage',
    collaborators: ['@charlottedewitte'],
    time: '2 ore fa',
    postType: 'stem_drop',
    content: "Dietro le quinte del nuovo lead monumentale per lo show allo Sphere. Abbiamo stratificato 9 voci di SuperSaw detuned sul Virus TI2 con un'ottava bassa di Brass analogico sul Sequential Prophet-6 e compressione multibanda OTT. Tocca i tag sull'immagine per esplorare il routing completo della consolle.",
    hashtags: ['#Anyma', '#Afterlife', '#MelodicTechno', '#Prophet6', '#CDJ3000', '#SynthPatch'],
    images: [
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=85'
    ],
    visualFilter: 'afterlife',
    aspectRatio: '4:5',
    equipmentTags: [
      {
        id: 'eq_a1',
        name: 'Sequential Prophet-6',
        brand: 'Sequential',
        category: 'Analog Synth',
        x: 34,
        y: 58,
        patchNote: 'Sub-Octave Brass Horn Layer (-12st) + Apertura Filtro Lenta sul Drop'
      },
      {
        id: 'eq_a2',
        name: 'Access Virus TI2 Polar',
        brand: 'Access Music',
        category: 'Analog Synth',
        x: 66,
        y: 48,
        patchNote: '9-Voice Unison Hypersaw + Pitch Scoop (-0.7st -> 0st in 15ms) + Ping-Pong Echo'
      },
      {
        id: 'eq_a3',
        name: 'Pioneer CDJ-3000',
        brand: 'AlphaTheta / Pioneer DJ',
        category: 'DJ Booth',
        x: 50,
        y: 80,
        patchNote: '4 Deck Show Timecode Sync + Master Out 96kHz digitale su DJM-V10'
      }
    ],
    signalChainSummary: 'Prophet-6 (Sub Brass) + Virus TI2 (9x SuperSaw) ➔ Eventide H90 Blackhole ➔ SSL Fusion ➔ Pioneer DJM-V10',
    audioTrack: {
      title: 'Consciousness Sphere ID (9-Voice Brass & Rolling Bass)',
      genreStyle: 'melodic_techno',
      bpm: 126,
      musicalKey: 'F#m',
      lufs: '-5.8 LUFS',
      durationSec: 36,
      hasStemsDownload: true,
      stemNames: ['01_Afterlife_Kick_47Hz.wav', '02_Rolling_16th_SubBass.wav', '03_9Voice_Horn_Lead.wav']
    },
    likes: 12940,
    likedByMe: true,
    savedByMe: true,
    reposts: 1890,
    repostedByMe: false,
    price: '35.00',
    locked: false,
    comments: [
      {
        id: 'c_a1',
        author: 'Davide Squillace',
        handle: '@davidesquillace',
        avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=150&q=80',
        verified: true,
        text: 'Il layer di Prophet-6 un’ottava sotto al lead cambia completamente il peso dell’impianto. Capolavoro!',
        time: '1h fa',
        likes: 312
      }
    ]
  },
  {
    id: 'post_charlotte_warehouse',
    author: 'Charlotte de Witte',
    handle: '@charlottedewitte',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
    verified: true,
    artistBadge: 'KNTXT LABEL BOSS',
    coinTicker: '$KNTXT',
    location: 'Berghain / KNTXT Warehouse',
    collaborators: [],
    time: '5 ore fa',
    postType: 'reel',
    content: "Setup live ibrido per stanotte: Roland TB-303 originale mandata nell'Overdrive del PlayDifferently MODEL 1, cassa 909 con coda Sub-Rumble in-key a 45Hz e rullante 909 compresso in parallelo. Esclusiva per i possessori del Token (clicca Sblocca per ascoltare e scaricare gli Stems Acid 136 BPM). 💣🖤",
    hashtags: ['#CharlotteDeWitte', '#KNTXT', '#AcidTechno', '#TB303', '#Model1', '#WarehouseRumble'],
    images: [
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?auto=format&fit=crop&w=1200&q=85'
    ],
    visualFilter: 'berghain',
    aspectRatio: '4:5',
    equipmentTags: [
      {
        id: 'eq_c1',
        name: 'Roland TB-303 Bass Line',
        brand: 'Roland',
        category: 'Analog Synth',
        x: 42,
        y: 64,
        patchNote: 'Cutoff 1650Hz, Resonance 82%, Accent + Diode Distortion sul quarto movimento'
      },
      {
        id: 'eq_c2',
        name: 'PlayDifferently MODEL 1',
        brand: 'PlayDifferently',
        category: 'DJ Booth',
        x: 64,
        y: 52,
        patchNote: 'Drive analogico +6dB sul canale Acid + Sculpt EQ +3dB @ 1.8kHz'
      }
    ],
    signalChainSummary: 'Roland TB-303 + Elektron Analog Rytm MKII ➔ PlayDifferently MODEL 1 Overdrive ➔ Sub-Rumble Ducked Chain',
    audioTrack: {
      title: 'Overdrive 303 Warehouse ID (136 BPM)',
      genreStyle: 'warehouse_acid',
      bpm: 136,
      musicalKey: 'Am',
      lufs: '-5.4 LUFS',
      durationSec: 30,
      hasStemsDownload: true,
      stemNames: ['01_Kick_Rumble_45Hz.wav', '02_TB303_Acid_Line.wav', '03_909_Hat_Sizzle.wav']
    },
    likes: 8740,
    likedByMe: false,
    savedByMe: false,
    reposts: 1120,
    repostedByMe: false,
    price: '50.00',
    locked: true,
    unlockedByMe: false,
    comments: []
  }
];

const STORAGE_KEY_POSTS = 'flowpulse_social_posts_v3';
const STORAGE_KEY_STORIES = 'flowpulse_social_stories_v3';

export function loadFlowFeedPosts(): FeedPost[] {
  if (typeof window === 'undefined') return INITIAL_POSTS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_POSTS);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY_POSTS, JSON.stringify(INITIAL_POSTS));
      return INITIAL_POSTS;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_POSTS;
  } catch {
    return INITIAL_POSTS;
  }
}

export function saveFlowFeedPosts(posts: FeedPost[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY_POSTS, JSON.stringify(posts));
    window.dispatchEvent(new CustomEvent('flowfeed:updated'));
  } catch (e) {
    console.warn('Errore salvataggio FlowFeed:', e);
  }
}

export function addFlowFeedPost(newPost: FeedPost): FeedPost[] {
  const current = loadFlowFeedPosts();
  const updated = [newPost, ...current];
  saveFlowFeedPosts(updated);
  return updated;
}

export function loadFlowFeedStories(): FeedStory[] {
  if (typeof window === 'undefined') return INITIAL_STORIES;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_STORIES);
    if (!raw) {
      window.localStorage.setItem(STORAGE_KEY_STORIES, JSON.stringify(INITIAL_STORIES));
      return INITIAL_STORIES;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_STORIES;
  } catch {
    return INITIAL_STORIES;
  }
}

export function addFlowFeedStory(newStory: FeedStory): FeedStory[] {
  const current = loadFlowFeedStories();
  const updated = [newStory, ...current];
  if (typeof window !== 'undefined') {
    window.localStorage.setItem(STORAGE_KEY_STORIES, JSON.stringify(updated));
    window.dispatchEvent(new CustomEvent('flowfeed:updated'));
  }
  return updated;
}
