export type Lang = 'en' | 'fr' | 'it';

export interface DeckCopy {
  ui: {
    part1Tag: string;
    part2Tag: string;
    prev: string;
    next: string;
    index: string;
    scrollMode: string;
    slideMode: string;
    printPdf: string;
    close: string;
    indexTitle: string;
    openPlatform: string;
  };
  s1: {
    pill: string;
    eyebrow: string;
    subBefore: string;
    subCyan: string;
    subMid: string;
    subPink: string;
    subAfter: string;
    p1Kicker: string;
    p1Title: string;
    p1Body: string;
    p2Kicker: string;
    p2Title: string;
    p2Body: string;
    footer: string;
  };
  s2: {
    pill: string;
    titleA: string;
    titleB: string;
    sub: string;
    kicker: string;
    cardTitle: string;
    bullets: [string, string][];
    quoteKicker: string;
    quote: string;
    quoteBodyA: string;
    quoteBodyBold: string;
    quoteBodyB: string;
    quoteBodyCyan: string;
    meetKicker: string;
    meetBody: string;
    footer: string;
  };
  s3: {
    pill: string;
    titleA: string;
    titleB: string;
    sub: string;
    cards: { kicker: string; title: string; text: string }[];
    footer: string;
  };
  s4: {
    pill: string;
    titleA: string;
    titleCyan: string;
    titleB: string;
    sub: string;
    layers: { kicker: string; title: string; text: string; tags: string[]; tone: 'violet' | 'cyan' | 'amber' }[];
    stats: { num: string; text: string; tone: 'cyan' | 'gold' | 'web3' }[];
    footer: string;
  };
  s5: {
    pill: string;
    titleA: string;
    titleCyan: string;
    titleB: string;
    sub: string;
    badKicker: string;
    badTitle: string;
    badList: [string, string][];
    badFoot: string;
    goodKicker: string;
    goodTitle: string;
    goodList: [string, string][];
    goodFoot: string;
    footer: string;
  };
  s6: {
    pill: string;
    titleA: string;
    titleCyan: string;
    sub: string;
    chartHead: string;
    legOld: string;
    legNew: string;
    bars: { label: string; delta: string; oldPct: number; newPct: number; gold?: boolean }[];
    metrics: { big: string; title: string; text: string; tone: 'cyan' | 'violet' | 'amber' }[];
    footer: string;
  };
  s7: {
    pill: string;
    titleA: string;
    titleCyan: string;
    sub: string;
    leftKicker: string;
    leftTitle: string;
    rows: { name: string; tag: string; color: string; steps: number[]; swing?: boolean }[];
    leftFoot: string;
    rightKicker: string;
    rightTitle: string;
    rightIntro: string;
    cmds: { q: string; a: string; border: string }[];
    rightFoot: string;
    footer: string;
  };
  s8: {
    pill: string;
    titleCyan: string;
    titleB: string;
    sub: string;
    c1Kicker: string;
    c1Title: string;
    c1Intro: string;
    c1List: string[];
    c2Kicker: string;
    c2Title: string;
    c2Intro: string;
    snaps: string[];
    c2Foot: string;
    c3Kicker: string;
    c3Title: string;
    c3Intro: string;
    c3List: [string, string][];
    footer: string;
  };
  s9: {
    pill: string;
    titleA: string;
    titleCyan: string;
    sub: string;
    steps: { num: string; title: string; text: string; border: string }[];
    exKicker: string;
    exTitle: string;
    exText: string;
    uKicker: string;
    uTitle: string;
    uList: string[];
    footer: string;
  };
  s10: {
    pill: string;
    titleA: string;
    titleCyan: string;
    sub: string;
    headers: [string, string, string];
    rows: [string, string, string, 'no' | 'mid' | 'ok'][];
    banner: string;
    bannerNext: string;
    footer: string;
  };
  s11: {
    pill: string;
    titleA: string;
    titleWeb3: string;
    sub: string;
    w2Kicker: string;
    w2Title: string;
    w2Text: string;
    w3Kicker: string;
    w3Title: string;
    w3Text: string;
    mods: { icon: string; title: string; text: string; route: string }[];
    footer: string;
  };
  s12: {
    pill: string;
    titleA: string;
    titleWeb3: string;
    titleB: string;
    sub: string;
    heroes: { big: string; title: string; text: string; tone: 'cyan' | 'violet' | 'amber' }[];
    sKicker: string;
    sTitle: string;
    sList: [string, string][];
    aKicker: string;
    aTitle: string;
    aText: string;
    footer: string;
  };
  s13: {
    pill: string;
    titleA: string;
    titleWeb3: string;
    sub: string;
    cards: { tag: string; meta: string; title: string; text: string; tone: 'cyan' | 'violet' | 'amber' }[];
    flowKicker: string;
    flowTitle: string;
    flowText: string;
    boxLines: [string, string][];
    footer: string;
  };
  s14: {
    pill: string;
    titleA: string;
    titleCyan: string;
    titleB: string;
    sub: string;
    pillars: { kicker: string; title: string; text: string; bullets: string[]; tag: string; tone: 'cyan' | 'crimson' | 'amber' }[];
    footer: string;
  };
  s15: {
    pill: string;
    eyebrow: string;
    titleA: string;
    titleCyan: string;
    titleB: string;
    sub: string;
    steps: { kicker: string; title: string; text: string; tone: 'cyan' | 'amber' | 'violet' }[];
    ctaLabel: string;
    tagline: string;
    footer: string;
  };
  slideTitles: string[];
}

export const DECK_COPY: Record<Lang, DeckCopy> = {
  en: {
    ui: {
      part1Tag: 'PART I · DAW',
      part2Tag: 'PART II · WEB3',
      prev: '← Prev',
      next: 'Next →',
      index: '⊞ Index',
      scrollMode: '↕ Scroll',
      slideMode: '◫ Slides',
      printPdf: '⎙ PDF',
      close: '✕ Close',
      indexTitle: 'FlowPulse Pro × Traumer — 15-Slide Overview',
      openPlatform: 'Open FlowPulseM Live ↗'
    },
    slideTitles: [
      'Cover — FlowPulse Pro × Traumer',
      'Why Traumer — Studio Affinity',
      '6 Structural Limits of Classic DAWs',
      'FlowPulse Pro — Hybrid Audio Architecture',
      'Oracle AI — Editable Co-Producer',
      'Workflow Speed: 8 Hours to 8 Minutes',
      'Rominimal Micro-Swing & In-Place Surgery',
      'Track String Neurons & Live Mic Oracle',
      'Universal Web Vocal Extraction & Collimation',
      'Head-to-Head: FlowPulse Pro vs Classic DAWs',
      'FlowPulseM — Global Web3 Ecosystem',
      '$FPM Crypto Economy & 0% Creator Fee',
      'Decentralized Stems & Vinyl NFT Marketplace',
      'SIAE Certificate, Proof of Dance & DAO',
      'Personal Invitation to Traumer'
    ],
    s1: {
      pill: 'EXCLUSIVE ARTIST DECK · PARIS / GLOBAL',
      eyebrow: 'TAILORED EXCLUSIVELY FOR ROMAIN REYNAUD · GETTRAUM · TATUM',
      subBefore: "We're not here to pitch generic AI hype. ",
      subCyan: 'We want to put our DAW directly under your ears',
      subMid: ' and show how it cuts 85% of mechanical studio friction — while ',
      subPink: 'FlowPulseM',
      subAfter: ' returns 100% of value back to artists.',
      p1Kicker: 'PART I · SLIDES 01 — 10',
      p1Title: 'FlowPulse Pro DAW & Oracle AI',
      p1Body: 'Disadvantages of classic DAWs, 10× workflow acceleration, minimal micro-swing, Track String Neurons & web vocal extraction.',
      p2Kicker: 'PART II · SLIDES 11 — 15',
      p2Title: 'FlowPulseM Web App & Crypto Economy',
      p2Body: '0% creator commission, $FPM token on Polygon (Alchemy), Stems & Vinyl NFT Marketplace, SIAE Certificate & Proof of Dance.',
      footer: 'CONFIDENTIAL ARTIST BRIEFING · TRAUMER (ROMAIN REYNAUD)'
    },
    s2: {
      pill: '01 · ARTISTIC PROFILE & AFFINITY',
      titleA: 'Why we want ',
      titleB: "Traumer's honest judgment",
      sub: 'An artist who masters hypnotic micro-groove, instinctive studio speed, and label independence is the ultimate stress-test for a next-generation DAW.',
      kicker: 'SONIC DOSSIER · ROMAIN REYNAUD',
      cardTitle: 'From Avignon to Paris: Architect of the Groove',
      bullets: [
        ['Techno to Hypnotic Minimal:', 'from peak-time weapons like Hoodlum (Skryptöm, Cocoon, Desolat) to the elastic minimal/rominimal evolution of Ijah, Whisky Roll, and Classroom.'],
        ['Independent Label Boss:', 'founder of gettraum (2016) and Tatum (2021), plus key releases on FUSE London, Berg Audio, All Inn, and Cosmo.'],
        ['Multi-Alias Versatility:', 'Traumer (minimal/micro-house), Roman Poncet (raw techno), Jinger (deep/breakbeat), and Sergie Rezza (with DJ Deep).'],
        ['True Hybrid Workflow:', 'Ableton Live as central hub + hardware/modular stems + surgical sound design (Bazille, Omnisphere, Arturia, Guitar Rig, Output).']
      ],
      quoteKicker: 'YOUR GOLDEN STUDIO RULE',
      quote: '“Every percussion loop must groove as much as possible once you add a clap on it.”',
      quoteBodyA: 'And your famous habit of ',
      quoteBodyBold: 'creative speed',
      quoteBodyB: ' — forged early on using a DAW trial with "Save" disabled — proves an undeniable truth: ',
      quoteBodyCyan: 'the slower and more bureaucratic a DAW is, the faster it kills instinct.',
      meetKicker: 'THE MEETING POINT',
      meetBody: 'FlowPulse Pro was engineered specifically to protect that pure flow state: turning a rhythmic spark into a full club arrangement before inspiration cools down.',
      footer: 'FLOWPULSE PRO × TRAUMER · PART I: THE DAW'
    },
    s3: {
      pill: '02 · PROBLEM DIAGNOSIS',
      titleA: 'The 6 structural flaws of ',
      titleB: 'Classic DAWs',
      sub: 'Ableton Live, Logic Pro, Cubase, and FL Studio made history — yet their passive "blank canvas" architecture slows down modern producers.',
      cards: [
        { kicker: '01 · 8-BAR LOOP TRAP', title: 'Bureaucracy Before Music', text: 'Hours wasted setting up buses, sidechains, drum racks, and routing before hearing an arrangement. Result: hundreds of 8-bar loops never finished.' },
        { kicker: '02 · MUSICAL DEAFNESS', title: 'Zero Groove Intelligence', text: 'Traditional DAWs have no idea what Call & Response is, cannot hear Lead masking a Vocal at 2 kHz, and ignore Kick/Sub collisions at 52 Hz.' },
        { kicker: '03 · SAMPLE FATIGUE', title: 'Endless Library Digging', text: 'Hours lost scrolling Splice folders, downloading external clips, manually slicing video/film audio, and matching key/BPM just to find one pocket.' },
        { kicker: '04 · FRAGILE MICRO-EDITING', title: 'Fear of Breaking the Mix', text: 'Want to rebuild only the drop at 4:10 or audition 4 bass timbres keeping the groove intact? On a classic DAW you risk losing that first magical vibe.' },
        { kicker: '05 · PLUGIN TAX & CPU SPIKES', title: 'High Cost & UI Stutter', text: 'Club-ready sound demands €2,000–€5,000 in third-party VSTs, licenses, iLok dongles, and constant freezing to prevent buffer underruns.' },
        { kicker: '06 · MARKET ISOLATION', title: 'Export Done… Now What?', text: 'Classic DAWs stop at "Export WAV". Zero master ownership certification, zero stem remix royalties, leaving artists trapped in Web2 platforms taking up to 80%.' }
      ],
      footer: 'FLOWPULSE PRO × TRAUMER · CLASSIC DAW DISADVANTAGES'
    },
    s4: {
      pill: '03 · ENGINE ARCHITECTURE',
      titleA: 'FlowPulse Pro: ',
      titleCyan: '32/64-Bit Hybrid Engine',
      titleB: ' + AI Core',
      sub: 'A native desktop DAW uniting Ableton-style speed, Logic/Nuendo studio synthesis, and a real-time cognitive production brain.',
      layers: [
        { kicker: 'LAYER 1 · COGNITIVE BRAIN', title: 'Oracle AI & 10,000 Word-Oracles', text: 'Understands natural producer language (EN/IT), genre, BPM, key, mood, exact track count, and surgical section or sound edits.', tags: ['100 Managers', 'Live Market Research'], tone: 'violet' },
        { kicker: 'LAYER 2 · NATIVE AUDIO CORE', title: 'Zero-Latency Triple-Hybrid DSP', text: 'Analog, wavetable & FM synthesis, multi-stage sampling, dynamic sidechain, anti-mud EQ, 32/64-bit Master Bus & live audio device switching.', tags: ['32-Bit Mix', '64-Bit Master'], tone: 'cyan' },
        { kicker: 'LAYER 3 · 60 FPS UI & ABLETON BRIDGE', title: 'Virtualized Timeline & .ALS Import', text: 'GPU Canvas meters at zero React re-renders, horizontal virtualization across 192 bars, and native Ableton (.als) import to teach Oracle your personal DNA.', tags: ['Zero Stutter', '.ALS DNA Import'], tone: 'amber' }
      ],
      stats: [
        { num: '60 FPS', text: 'Fluid GPU Canvas metering even with 16 tracks and 4,600+ active clips.', tone: 'cyan' },
        { num: '192 Bar', text: 'Full 6-minute club arrangements: DJ Intro, Break, Build-Up, Drop & Outro.', tone: 'cyan' },
        { num: '.ALS', text: 'Direct bridge with Ableton Live: import existing projects & train your DNA.', tone: 'gold' },
        { num: '64-Bit', text: 'Separate stem exports, 32-bit mix & 64-bit master ready for club systems.', tone: 'web3' }
      ],
      footer: 'FLOWPULSE PRO × TRAUMER · ENGINE ARCHITECTURE'
    },
    s5: {
      pill: '04 · STUDIO ARTIFICIAL INTELLIGENCE',
      titleA: 'Oracle AI: ',
      titleCyan: 'Editable Co-Producer',
      titleB: ', never a "black box"',
      sub: 'Consumer AI generators (Suno, Udio) spit out flat, uneditable MP3s no serious DJ would ever play at Rex Club. FlowPulse Pro does the exact opposite.',
      badKicker: 'WHAT FLOWPULSE PRO IS NOT',
      badTitle: 'Consumer "Black Box" AI Audio',
      badList: [
        ['Flat uneditable audio:', 'a baked stereo file where you cannot swap the kick, nudge a hi-hat, or pull down a pad by 2 dB.'],
        ['Metallic artifacts & broken phase:', 'unusable on a Funktion-One or L-Acoustics club rig.'],
        ['Zero artistic signature:', 'generic elevator-average sound with no micro-swing or human personality.'],
        ['Replaces the artist:', 'turns the musician into a passive button-pusher.']
      ],
      badFoot: '✗ INCOMPATIBLE WITH UNDERGROUND & GETTRAUM STANDARDS',
      goodKicker: 'WHAT ORACLE AI IS IN FLOWPULSE PRO',
      goodTitle: 'Real Multi-Track Compositional Engine',
      goodList: [
        ['100% Real Separate Tracks:', 'generates Kick, Sub, Hat, Clap, Perc, Dub Chords, Lead, Pad, Vocal & FX as independent editable MIDI + Audio lanes.'],
        ['Artistic Arrangement Direction:', '8 rotating structural dramaturgies with progressive entries/exits, Call & Response & 60 FPS Bezier filter automation.'],
        ['Deep Producer Semantics:', 'understands exclusions ("no bells"), exact counts ("6 minimal elements"), and feel ("hypnotic, warm, analog").'],
        ['Total Control for the DJ:', 'Oracle lays down a rock-solid club base in seconds; you sculpt every fader, timbre, pattern, or export stems to Ableton.']
      ],
      goodFoot: '✓ 100% CREATIVE OWNERSHIP · SURGICAL CONTROL OVER EVERY STEM',
      footer: 'FLOWPULSE PRO × TRAUMER · ORACLE AI CO-PRODUCER'
    },
    s6: {
      pill: '05 · WORKFLOW ACCELERATION',
      titleA: 'Workflow Acceleration: ',
      titleCyan: '8 Hours down to 8 Minutes',
      sub: 'We remove the technical friction between the groove in your head and testing it loud — matching the fast-finishing instinct you built your sound on.',
      chartHead: 'TIME COMPARISON FOR A FULL 192-BAR CLUB TRACK',
      legOld: '■ Classic DAW',
      legNew: '■ FlowPulse Pro',
      bars: [
        { label: '1. Template Setup, Routing, Buses & Sidechain', delta: '45 min → 0 sec', oldPct: 32, newPct: 2 },
        { label: '2. Sample Digging, Vocal Slicing & Key/BPM Match', delta: '90 min → 10 sec', oldPct: 55, newPct: 4 },
        { label: '3. Full 6-Min Arrangement, Entries/Exits & Automation', delta: '180 min → 15 sec', oldPct: 100, newPct: 5 },
        { label: '4. Pre-Mix, Anti-Masking & Timbre Variations', delta: '120 min → 2 min', oldPct: 72, newPct: 9 },
        { label: '5. Human Signature & Creative Refinement', delta: 'Saved time → 100% ART', oldPct: 40, newPct: 88, gold: true }
      ],
      metrics: [
        { big: '-88%', title: 'Mechanical Work Eliminated', text: 'No more hours lost on routing and preliminary gain staging: jump straight into pure sonic sculpture.', tone: 'cyan' },
        { big: '10×', title: 'Multi-Alias Speed on Tour', text: 'On a flight between Paris, London & Berlin, sketch a Traumer groove, a Roman Poncet weapon & a Jinger cut in 20 minutes.', tone: 'violet' },
        { big: '0', title: 'Blank-Canvas Blocks', text: 'Every session starts from a living, breathing pocket ready to be bent and twisted by your ears.', tone: 'amber' }
      ],
      footer: 'FLOWPULSE PRO × TRAUMER · WORKFLOW ACCELERATION'
    },
    s7: {
      pill: '06 · MINIMAL PRECISION & SURGICAL EDITING',
      titleA: 'Speaks your language: ',
      titleCyan: 'Micro-Swing & In-Place Surgery',
      sub: 'Rhythmic architectures calibrated for Minimal House & Rominimal, plus targeted editing of any single track or timestamp without touching the rest.',
      leftKicker: 'NATIVE MINIMAL / MICRO-HOUSE DNA',
      leftTitle: 'Anatomy of an Elastic 123–125 BPM Groove',
      rows: [
        { name: 'KICK · 52Hz Pillowy Short (155ms)', tag: '4×4 Clean Sub', color: '#00f5d4', steps: [0, 4, 8, 12] },
        { name: 'CLAP / RIMSHOT · Pocket Anchor', tag: 'Traumer Rule', color: '#ff2e63', steps: [4, 12] },
        { name: 'MICRO-PERC / HATS · 57% MPC Swing', tag: 'Elastic Off-Grid', color: '#fbbf24', steps: [1, 3, 5, 6, 9, 11, 13, 15], swing: true },
        { name: 'SUB-BASS · Syncopated + Ghost Notes', tag: 'Zero Clash', color: '#a855f7', steps: [2, 3, 6, 9, 10, 13, 15] }
      ],
      leftFoot: '+ Warm Dub Minor-9th Chords (75% negative space) and organic 60 FPS Bezier filter sweeps across the entire track.',
      rightKicker: 'IN-PLACE SURGICAL EDITING (ANTI-DELETE SHIELD)',
      rightTitle: 'Change one detail — 100% of the rest stays intact',
      rightIntro: 'When the groove hits right but one element needs work, give a natural directive and Oracle operates exclusively on that clause:',
      cmds: [
        { q: '“Swap only the bass timbre — make it warmer and analog, keep the exact MIDI notes.”', a: '→ Replaces only the Sub synthesis engine while keeping pattern, kick & mix untouched.', border: '#00f5d4' },
        { q: '“Around minute 4:10 the drop attack feels flat — rebuild only that section.”', a: '→ Adds Pre-Drop strip-back + fresh downbeat impact; everything before & after stays locked.', border: '#fbbf24' },
        { q: '“Open the chord filter, pull hi-hats down 2 dB, and push BPM to 125.”', a: '→ Real-time multi-clause mix calibration without breaking your creative flow.', border: '#a855f7' }
      ],
      rightFoot: '🛡️ AUTOMATIC ANTI-DELETE PROTECTION ALWAYS ACTIVE',
      footer: 'FLOWPULSE PRO × TRAUMER · MINIMAL GROOVE & IN-PLACE SURGERY'
    },
    s8: {
      pill: '07 · TACTILE SOUND DESIGN & SONIC MEMORY',
      titleCyan: 'Track String Neurons',
      titleB: ', Snapshots & Live Mic Oracle',
      sub: 'Every single track has its own dedicated sound-design brain, an independent timbre history, and direct live microphone control.',
      c1Kicker: 'TRACK STRING NEURONS',
      c1Title: 'A Dedicated Brain per Track',
      c1Intro: 'Open the String Neuron on Kick, Bass, Synth, Pad or Perc and sculpt its character with hardware-inspired engines:',
      c1List: [
        'Moog Sub 37 / SH-101 / TB-303 Acid',
        'Juno-106 Dub Chords / Prophet / CS-80',
        'TR-909 / SP-1200 / Buchla Modular Perc',
        'Instant in-context audition over your active groove'
      ],
      c2Kicker: 'INSTANT SONIC HISTORY',
      c2Title: 'Never Lose Your First Magic Sound',
      c2Intro: 'Every timbre or pattern experiment saves an independent per-track Snapshot (timbre + MIDI + mix):',
      snaps: ['🥇 1st Sound (Original)', '🥈 Var. 2 · Warm SH-101 Sub', '🥉 Var. 3 · Open Dub Chords'],
      c2Foot: 'Say “Go back to the first sound” to restore it in milliseconds — instant A/B with zero regret.',
      c3Kicker: 'LIVE MIC ORACLE ENGINE',
      c3Title: 'From Your Voice to the Grid',
      c3Intro: 'No need to type: hit the mic and speak, beatbox a rhythm, or sing an idea straight into the DAW:',
      c3List: [
        ['Voice Direction:', 'conduct arrangement changes hands-free while monitoring on studio headphones.'],
        ['Direct Vocal Capture:', 'record your real voice or percussion groove with club-ready studio DSP.'],
        ['Dynamic Translation:', 'converts vocal energy & brightness into filter cutoff and groove dynamics.']
      ],
      footer: 'FLOWPULSE PRO × TRAUMER · STRING NEURONS & LIVE MIC'
    },
    s9: {
      pill: '08 · NEXT-GEN CREATIVE SAMPLING',
      titleA: 'Web Vocal & Sample Engine: ',
      titleCyan: 'Extract + Auto-Collimate',
      sub: 'A superpower for sample-driven producers: zero manual downloading, exact-second slicing from any source, and automatic arrangement collimation.',
      steps: [
        { num: 'STEP 01 · REQUEST', title: 'YouTube, Web or Local File', text: 'Give any title/link + exact timestamp (e.g. “at 1:20 of…”) or drop your own WAV/MP3/MP4 stem.', border: '#38bdf8' },
        { num: 'STEP 02 · REAL EXTRACT', title: 'Exact-Second Cut + Voice Iso', text: 'Native yt-dlp + FFmpeg pipeline extracts real 48kHz WAV at the exact second and isolates vocals (185Hz HPF + center focus) or keeps full stereo.', border: '#00f5d4' },
        { num: 'STEP 03 · ACOUSTIC AI', title: 'Key, BPM & Natural Phrases', text: 'Detects key (Krumhansl Chroma), rhythmic BPM, spoken dialogue vs sung vocal, and splits phrases on natural breaths (VAD).', border: '#a855f7' },
        { num: 'STEP 04 · COLLIMATION', title: 'Carving & Breakdown Pocket', text: 'Locks phrases onto club grid, carves Lead/Synth in Call & Response, and strips the Kick during Breakdowns so the sample cuts clean.', border: '#ff2e63' }
      ],
      exKicker: 'REAL LIVE-VERIFIED EXAMPLE',
      exTitle: '“Underground 122 BPM tech-house base with vocal at 1:20 of Pulp Fiction”',
      exText: 'In ~4 seconds FlowPulse extracts the real audio slice at exact 1:20, isolates the Uma Thurman & John Travolta dialogue, generates a 10-track warm-up base at 122 BPM, automatically carves 24 clashing Lead notes, and clears 14 Breakdown kicks before the Drop.',
      uKicker: 'UNIVERSAL FOR EVERY PRODUCER',
      uTitle: 'Works for Both New Bases & In-Place Edits',
      uList: [
        'Toggle between ✂️ Phrases in Breaks or 📼 Continuous Block with one click.',
        'Instant 🔊 Audition preview before placing onto the timeline.',
        'Ideal for testing rare interviews, film dialogue, or obscure vinyl cuts on top of your minimal groove in seconds.'
      ],
      footer: 'FLOWPULSE PRO × TRAUMER · WEB VOCAL EXTRACTION & COLLIMATION'
    },
    s10: {
      pill: '09 · HEAD-TO-HEAD COMPARISON',
      titleA: 'FlowPulse Pro DAW vs ',
      titleCyan: 'Classic DAWs',
      sub: 'Objective operational comparison against Ableton Live, Logic Pro, Cubase & FL Studio — with full hybrid compatibility (.als & WAV stems).',
      headers: ['Studio Dimension', 'Classic DAW (Ableton / Logic / FL)', '⚡ FlowPulse Pro DAW'],
      rows: [
        ['Idea to full 192-bar structure', '✗ 6–14 hours of setup, looping & copy-paste', '✓ Under 60 seconds with real club dramaturgy', 'no'],
        ['Groove & Mix Intelligence', '✗ Zero awareness of masking or Call & Response', '✓ Oracle AI + automatic anti-masking carving', 'no'],
        ['Targeted Section Reworks', '△ Manual, slow, risk of breaking automations', '✓ In-Place Surgery (e.g. “rebuild drop at 4:10”)', 'mid'],
        ['Vocal Sampling & Web Slicing', '✗ External downloaders, manual cutting & EQ', '✓ Built-in exact-second extraction + collimation', 'no'],
        ['Per-Track Timbre History', '✗ Global linear undo (loses subsequent work)', '✓ Track String Neurons + per-lane Snapshots', 'no'],
        ['VST Costs & UI Stability', '✗ €2,000–€5,000 plugins + CPU/meter spikes', '✓ Triple-Hybrid Engine included + 60 FPS GPU UI', 'no'],
        ['Hybrid Studio Compatibility', '✓ Industry standard (.als / WAV)', '✓ Imports Ableton .ALS + exports 32/64-bit Stems', 'ok'],
        ['Direct Monetization', '✗ None (stops at local WAV export)', '✓ Native bridge to FlowPulseM Web3 (0% Artist Fee)', 'no']
      ],
      banner: 'Part I Takeaway: FlowPulse Pro does not ask you to abandon Ableton or hardware — it multiplies your studio by 10×.',
      bannerNext: 'NEXT: WEB3 & CRYPTO →',
      footer: 'FLOWPULSE PRO × TRAUMER · END OF PART I (THE DAW)'
    },
    s11: {
      pill: 'PART II · SLIDES 11–15 · WEB & CRYPTO',
      titleA: 'From Studio to the World: ',
      titleWeb3: 'FlowPulseM Web App',
      sub: 'Once the track leaves the DAW, FlowPulseM removes Web2 middlemen and connects the DJ directly to fans, collectors, and fellow artists globally.',
      w2Kicker: 'THE BROKEN WEB2 MODEL',
      w2Title: 'Up to 80% of Value Captured by Middlemen',
      w2Text: 'Centralized streaming platforms and distributors pay fractions of a cent per stream, capture up to 80% of revenues, and hide the direct relationship with your real supporters.',
      w3Kicker: 'THE FLOWPULSEM SOLUTION (ALREADY LIVE)',
      w3Title: 'Global Platform on Web, iOS & Android',
      w3Text: 'Live right now at web-app-self-iota-54.vercel.app (Next.js + Supabase + Polygon Web3): one ecosystem where you produce, certify, release, and get paid directly.',
      mods: [
        { icon: '🎛️', title: 'Cloud Studio & Mixer', text: 'Browser access to /studio & /mixer to preview mixes, test transitions, and upload tracks from anywhere.', route: '/studio · /mixer' },
        { icon: '📊', title: 'DJ & Fan Dashboards', text: 'Full control over catalog, live sales, connected wallet, and top supporter tiers (Obsidian / Gold).', route: '/dashboard/dj' },
        { icon: '🔥', title: 'Flow Feed & Explore', text: 'Organic music discovery free from toxic algorithms: audio clips, unreleased previews & verified profiles (/dj/traumer).', route: '/feed · /explore' },
        { icon: '🤝', title: 'Meet & Club Network', text: 'Direct connection hub between DJs, promoters, producers, and real dancefloor fans tied to live events.', route: '/meet · /artists' }
      ],
      footer: 'FLOWPULSEM WEB APP · https://web-app-self-iota-54.vercel.app'
    },
    s12: {
      pill: '12 · CRYPTO SALES & $FPM TOKENOMICS',
      titleA: 'Crypto Economy ',
      titleWeb3: '$FPM',
      titleB: ': 0% Commission for Creators',
      sub: 'An artist-first economic architecture powered by Polygon PoS Blockchain via Alchemy Web3 Node: instant, green, and radically transparent.',
      heroes: [
        { big: '0%', title: 'Creator Commission', text: 'Artists keep 100% net revenue. Zero hidden platform tax on track or stem sales.', tone: 'cyan' },
        { big: 'Polygon', title: 'PoS Blockchain + Alchemy', text: '2-second finality and gas fees under €0.01 — ideal for digital vinyls & instant royalties.', tone: 'violet' },
        { big: '5%', title: 'Lifetime Scout Program', text: 'Anyone onboarding new artists or labels earns a lifetime 5% share of ecosystem volume.', tone: 'amber' }
      ],
      sKicker: 'MARKET SUSTAINABILITY',
      sTitle: 'Supply (Artists) vs Demand (Market)',
      sList: [
        ['Creators (Supply):', 'bring music, dubplates, NFT vinyls & cultural gravity — pay 0%.'],
        ['Investors & Collectors (Demand):', 'fund platform infrastructure via the market spread when purchasing $FPM.'],
        ['Instant Settlement:', 'no 6–12 month waits for distributor or royalty statements.']
      ],
      aKicker: '“SECOND ZERO” AMBASSADOR OPPORTUNITY',
      aTitle: 'From User to Founding Co-Owner',
      aText: 'Early Founding DJ Ambassadors don’t just receive a one-off promo fee: they unlock a dedicated Ground Zero $FPM allocation, growing directly alongside the global value of FlowPulseM — just like early partners in iconic tech companies.',
      footer: 'FLOWPULSEM WEB3 · TOKENOMICS & POLYGON ALCHEMY NODE'
    },
    s13: {
      pill: '13 · MONETIZATION FOR GETTRAUM & TATUM',
      titleA: 'Decentralized Marketplace: ',
      titleWeb3: 'Dubplates, Vinyl NFTs & Stems',
      sub: 'How a respected underground catalog like gettraum or Tatum turns unreleased cuts, numbered editions, and stems into certified assets with lifetime royalties.',
      cards: [
        { tag: 'LIMITED VINYL NFT', meta: '100 ON-CHAIN COPIES', title: 'Numbered Collector Editions', text: 'Release 50 or 100 numbered copies of an unreleased club weapon (24-bit lossless WAV + on-chain certificate). Scarce like vinyl, global in 1 second.', tone: 'cyan' },
        { tag: 'STEMS MARKETPLACE', meta: 'AUTO-ROYALTY', title: 'Decentralized Remix Economy', text: 'Sell separate stems (percussion loops, basslines, dub chords) to fellow producers: the Smart Contract automatically routes royalties on every remix or resale.', tone: 'violet' },
        { tag: 'TOP SUPPORTERS', meta: 'OBSIDIAN / GOLD', title: 'Direct Fan Patronage', text: 'Bandcamp-style Top Supporter grid evolved for Web3: your most loyal collectors fund releases and unlock early access to private promos.', tone: 'amber' }
      ],
      flowKicker: 'AUTOMATIC SMART CONTRACT PIPELINE',
      flowTitle: 'One Click from DAW to Wallet',
      flowText: 'Craft the groove in FlowPulse Pro DAW → Export Master + Stems → Instant Mint on Polygon (Alchemy) → Sell in $FPM on the Marketplace → Immediate payout + automated secondary royalties forever, even across 20 resales.',
      boxLines: [
        ['Primary Sale', '100% Artist'],
        ['Secondary Resale', 'Auto-Royalty'],
        ['Stem Remix Use', 'On-Chain Split']
      ],
      footer: 'FLOWPULSEM MARKETPLACE · /marketplace'
    },
    s14: {
      pill: '14 · LEGAL PROTECTION, LIVE CLUBS & DAO',
      titleA: 'Beyond Crypto: ',
      titleCyan: 'SIAE Certificate',
      titleB: ', Proof of Dance & DAO',
      sub: 'Three real-world pillars turning Web3 from buzzword into tangible career infrastructure for an international touring DJ.',
      pillars: [
        {
          kicker: 'TRADING CHAMBER · /compravendita',
          title: 'Secondary Market + Auto SIAE PDF',
          text: 'A unique bridge between Web3 and real copyright law: whenever a track is sold peer-to-peer in $FPM, FlowPulseM transfers ownership on-chain and generates a nominal SIAE Certificate PDF automatically.',
          bullets: ['Legal proof of ownership', 'Stops leaked/pirated dubplates', 'Ready for clubs, radio & licensing'],
          tag: 'Automated SIAE PDF',
          tone: 'cyan'
        },
        {
          kicker: 'PROOF OF DANCE · /drops',
          title: 'GPS Geo-Airdrops Inside Clubs',
          text: 'Picture a gettraum showcase at Rex Club Paris, Fabric London, or Ibiza: fans physically on the dancefloor unlock an exclusive GPS Drop (unreleased edit, collector badge, or backstage pass).',
          bullets: ['Rewards real clubbers on the floor', 'Organic virality at every tour stop', 'Connects physical nights to your catalog'],
          tag: 'GPS Club Drop · Live',
          tone: 'crimson'
        },
        {
          kicker: 'DAO GOVERNANCE · /governance',
          title: 'Owned by Those Who Build It',
          text: 'Staking $FPM grants voting power (vFPM) to shape the roadmap, treasury grants, and internal platform economics democratically:',
          bullets: ['Vote on Treasury & emerging DJ tour funds', 'Collective control over internal fees', 'Curate shared showcases & releases'],
          tag: 'Staking $FPM → vFPM',
          tone: 'amber'
        }
      ],
      footer: 'FLOWPULSEM · LEGAL PROTECTION, CLUB DROPS & DAO'
    },
    s15: {
      pill: '15 · PERSONAL FOUNDER INVITATION',
      eyebrow: 'NO EMPTY PROMISES · PURE SOUND & REAL PROOF',
      titleA: 'Romain, we want to hear ',
      titleCyan: 'what our DAW says',
      titleB: ' under your hands.',
      sub: 'Honest feedback from one of the world’s masters of minimal groove is worth more than a thousand ad campaigns. Here are the 3 concrete steps we propose:',
      steps: [
        { kicker: 'STEP 01 · 1-ON-1 STUDIO TEST', title: 'Live Stress-Test of FlowPulse Pro', text: 'A private 30-minute hands-on session where you push Oracle AI, Rominimal micro-swing, String Neurons & Web Vocal Extraction on a real idea.', tone: 'cyan' },
        { kicker: 'STEP 02 · GETTRAUM DNA', title: 'Personal .ALS Calibration', text: 'We import one of your Ableton projects together to test how the DAW learns your signature sound, speeds up tour sketches & pairs with hardware.', tone: 'amber' },
        { kicker: 'STEP 03 · AMBASSADOR SEAT', title: 'Founding Access on FlowPulseM', text: 'If the engine earns your respect, we reserve a Founding Ambassador seat (0% fees forever, dedicated gettraum/Tatum hub & Proof of Dance drops).', tone: 'violet' }
      ],
      ctaLabel: 'EXPLORE THE LIVE PLATFORM RIGHT NOW',
      tagline: 'Built for Producers. Powered by AI. Owned by Artists.',
      footer: 'THANK YOU ROMAIN · READY FOR YOUR STUDIO TEST'
    }
  },

  fr: {
    ui: {
      part1Tag: 'PARTIE I · DAW',
      part2Tag: 'PARTIE II · WEB3',
      prev: '← Préc',
      next: 'Suiv →',
      index: '⊞ Index',
      scrollMode: '↕ Défiler',
      slideMode: '◫ Slides',
      printPdf: '⎙ PDF',
      close: '✕ Fermer',
      indexTitle: 'FlowPulse Pro × Traumer — Sommaire des 15 Slides',
      openPlatform: 'Ouvrir FlowPulseM Live ↗'
    },
    slideTitles: [
      'Cover — FlowPulse Pro × Traumer',
      'Pourquoi Traumer — Affinité Studio',
      '6 Limites des DAW Classiques',
      'FlowPulse Pro — Architecture Hybride',
      'Oracle AI — Co-Producteur Éditable',
      'Accélération : de 8 Heures à 8 Minutes',
      'Micro-Swing Rominimal & Chirurgie In-Place',
      'Neurones de Piste & Live Mic Oracle',
      'Extraction Vocale Web & Collimation Auto',
      'Face-à-Face : FlowPulse Pro vs DAW Classiques',
      'FlowPulseM — Écosystème Web3 Global',
      'Économie Crypto $FPM & 0% Commission',
      'Marketplace Stems & Vinyles NFT',
      'Certificat SIAE, Proof of Dance & DAO',
      'Invitation Personnelle à Traumer'
    ],
    s1: {
      pill: 'DECK ARTISTE EXCLUSIF · PARIS / GLOBAL',
      eyebrow: 'CONÇU SUR MESURE POUR ROMAIN REYNAUD · GETTRAUM · TATUM',
      subBefore: 'Nous ne sommes pas là pour vendre du vent autour de l’IA. ',
      subCyan: 'Nous voulons soumettre notre DAW à tes oreilles',
      subMid: ' pour te montrer comment elle supprime 85 % du travail mécanique — et comment ',
      subPink: 'FlowPulseM',
      subAfter: ' rend 100 % de la valeur aux artistes.',
      p1Kicker: 'PARTIE I · SLIDES 01 — 10',
      p1Title: 'FlowPulse Pro DAW & Oracle AI',
      p1Body: 'Limites des DAW classiques, accélération 10× du workflow, micro-swing minimal, Neurones de Piste et extraction vocale web.',
      p2Kicker: 'PARTIE II · SLIDES 11 — 15',
      p2Title: 'FlowPulseM Web App & Économie Crypto',
      p2Body: '0 % de commission artiste, token $FPM sur Polygon (Alchemy), Marketplace Stems & Vinyles NFT, Certificat SIAE et Proof of Dance.',
      footer: 'BRIEFING ARTISTE CONFIDENTIEL · TRAUMER (ROMAIN REYNAUD)'
    },
    s2: {
      pill: '01 · PROFIL ARTISTIQUE & AFFINITÉ',
      titleA: 'Pourquoi nous voulons l’avis de ',
      titleB: 'Traumer',
      sub: 'Un artiste qui maîtrise le micro-groove hypnotique, la vitesse instinctive en studio et l’indépendance discographique est le juge ultime pour une DAW nouvelle génération.',
      kicker: 'DOSSIER SONORE · ROMAIN REYNAUD',
      cardTitle: 'D’Avignon à Paris : Architecte du Groove',
      bullets: [
        ['De la Techno à la Minimal Hypnotique :', 'des armes club comme Hoodlum (Skryptöm, Cocoon, Desolat) au tournant minimal/rominimal de Ijah, Whisky Roll et Classroom.'],
        ['Label Boss Indépendant :', 'fondateur de gettraum (2016) et Tatum (2021), plus des sorties marquantes sur FUSE London, Berg Audio, All Inn et Cosmo.'],
        ['Polyvalence Multi-Alias :', 'Traumer (minimal/micro-house), Roman Poncet (techno brute), Jinger (deep/breakbeat) et Sergie Rezza (avec DJ Deep).'],
        ['Workflow Hybride Réel :', 'Ableton Live en hub central + hardware/modulaire enregistré en stems + sound design chirurgical (Bazille, Omnisphere, Arturia, Output).']
      ],
      quoteKicker: 'TA RÈGLE D’OR EN STUDIO',
      quote: '« Every percussion loop must groove as much as possible once you add a clap on it. »',
      quoteBodyA: 'Et ton habitude célèbre de ',
      quoteBodyBold: 'vitesse créative',
      quoteBodyB: ' — née à tes débuts sur une DAW d’essai sans bouton "Save" — prouve une vérité absolue : ',
      quoteBodyCyan: 'plus un logiciel est lent et bureaucratique, plus il tue l’instinct.',
      meetKicker: 'LE POINT DE RENCONTRE',
      meetBody: 'FlowPulse Pro a été conçu exactement pour protéger cet état de flow pur : transformer une étincelle rythmique en structure club complète avant que l’inspiration ne retombe.',
      footer: 'FLOWPULSE PRO × TRAUMER · PARTIE I : LA DAW'
    },
    s3: {
      pill: '02 · DIAGNOSTIC DU PROBLÈME',
      titleA: 'Les 6 limites structurelles des ',
      titleB: 'DAW Classiques',
      sub: 'Ableton Live, Logic Pro, Cubase et FL Studio ont écrit l’histoire, mais leur architecture passive « page blanche » freine aujourd’hui les producteurs pro.',
      cards: [
        { kicker: '01 · PIÈGE DES 8 MESURES', title: 'Bureaucratie Avant la Musique', text: 'Des heures perdues en routing, bus, sidechain et templates avant d’entendre un vrai arrangement. Résultat : des centaines de boucles jamais finies.' },
        { kicker: '02 · SURDITÉ MUSICALE', title: 'Zéro Intelligence de Groove', text: 'Une DAW classique ignore le Call & Response, n’entend pas le Lead masquer une voix à 2 kHz et laisse le Sub heurter le Kick à 52 Hz.' },
        { kicker: '03 · SAMPLE FATIGUE', title: 'Chasse Infinie aux Samples', text: 'Des heures à fouiller Splice, télécharger des extraits externes, découper à la main et caler tonalité/BPM pour un seul pocket.' },
        { kicker: '04 · MICRO-ÉDITION FRAGILE', title: 'Peur de Casser le Mix', text: 'Refaire uniquement le drop à 4:10 ou tester 4 timbres de basse en gardant le groove intact oblige à dupliquer des chaînes au risque de perdre la magie.' },
        { kicker: '05 · TAXE PLUGINS & CPU', title: 'Coûts Élevés & Saccades UI', text: 'Sonner « club » coûte 2 000 € à 5 000 € de VST tiers, licences, iLok et freezes constants pour éviter les craquements audio.' },
        { kicker: '06 · ISOLEMENT DU MARCHÉ', title: 'Export Fini… et Ensuite ?', text: 'Les DAW classiques s’arrêtent au bouton Export WAV. Aucune certification on-chain ni royalties stems, face à un Web2 qui prend jusqu’à 80 %.' }
      ],
      footer: 'FLOWPULSE PRO × TRAUMER · INCONVÉNIENTS DES DAW CLASSIQUES'
    },
    s4: {
      pill: '03 · ARCHITECTURE DU MOTEUR',
      titleA: 'FlowPulse Pro : ',
      titleCyan: 'Moteur Hybride 32/64-Bit',
      titleB: ' + IA',
      sub: 'Une DAW desktop native réunissant la rapidité d’Ableton, la synthèse studio Logic/Nuendo et un cerveau cognitif temps réel.',
      layers: [
        { kicker: 'COUCHE 1 · CERVEAU COGNITIF', title: 'Oracle AI & 10 000 Oracles-Mots', text: 'Comprend le langage naturel producteur, genre, BPM, tonalité, atmosphère, nombre exact de pistes et retouches chirurgicales.', tags: ['100 Managers', 'Web Market Research'], tone: 'violet' },
        { kicker: 'COUCHE 2 · MOTEUR AUDIO NATIF', title: 'DSP Triple-Hybride Zéro Latence', text: 'Synthèse analogique, wavetable & FM, sampling multi-étages, sidechain dynamique, EQ anti-mud, Master Bus 32/64-bit sans coupure.', tags: ['Mix 32-Bit', 'Master 64-Bit'], tone: 'cyan' },
        { kicker: 'COUCHE 3 · UI 60 FPS & PONT ABLETON', title: 'Timeline Virtualisée & Import .ALS', text: 'Vumètres GPU Canvas sans saccade sur 192 mesures et import natif de projets Ableton (.als) pour apprendre ton ADN à l’Oracle.', tags: ['Zéro Saccade', 'Import .ALS'], tone: 'amber' }
      ],
      stats: [
        { num: '60 FPS', text: 'Fluidité GPU Canvas même avec 16 pistes et 4 600+ clips actifs.', tone: 'cyan' },
        { num: '192 Bar', text: 'Structures club complètes (~6 min) : Intro DJ, Break, Build-Up, Drop, Outro.', tone: 'cyan' },
        { num: '.ALS', text: 'Pont direct avec Ableton Live : importe tes projets et calibre ton ADN.', tone: 'gold' },
        { num: '64-Bit', text: 'Export stems séparés, mix 32-bit et master 64-bit prêts pour le club.', tone: 'web3' }
      ],
      footer: 'FLOWPULSE PRO × TRAUMER · ARCHITECTURE MOTEUR'
    },
    s5: {
      pill: '04 · INTELLIGENCE ARTIFICIELLE STUDIO',
      titleA: 'Oracle AI : ',
      titleCyan: 'Co-Producteur Éditable',
      titleB: ', jamais « boîte noire »',
      sub: 'Les IA grand public (Suno, Udio) crachent un MP3 plat inexploitable au Rex Club. FlowPulse Pro fait exactement l’inverse.',
      badKicker: 'CE QUE FLOWPULSE PRO N’EST PAS',
      badTitle: 'IA Générative « Boîte Noire »',
      badList: [
        ['Audio plat non éditable :', 'un fichier stéréo figé où tu ne peux ni changer le kick ni baisser un pad de 2 dB.'],
        ['Artefacts métalliques & phase détruite :', 'injouable sur un système Funktion-One ou L-Acoustics.'],
        ['Zéro signature artistique :', 'son générique sans micro-swing ni personnalité humaine.'],
        ['Remplace l’artiste :', 'réduit le musicien à un simple spectateur passif.']
      ],
      badFoot: '✗ INCOMPATIBLE AVEC L’EXIGENCE UNDERGROUND & GETTRAUM',
      goodKicker: 'CE QU’EST ORACLE AI DANS FLOWPULSE PRO',
      goodTitle: 'Véritable Moteur Multi-Pistes Éditable',
      goodList: [
        ['100 % Pistes Séparées Réelles :', 'génère Kick, Sub, Hat, Clap, Perc, Dub Chords, Lead, Pad, Vocal & FX en pistes MIDI + Audio indépendantes.'],
        ['Direction Artistique de l’Arrangement :', '8 dramaturgies avec entrées/sorties progressives, Call & Response et automations filtre Bezier 60 FPS.'],
        ['Sémantique Producteur :', 'comprend exclusions (« sans cloches »), quantités exactes (« 6 sons essentiels ») et textures (« chaud, analogique »).'],
        ['Contrôle Total au DJ :', 'Oracle pose une base club solide en secondes ; tu sculptes chaque fader, timbre, pattern ou exportes les stems.']
      ],
      goodFoot: '✓ 100 % PROPRIÉTÉ CRÉATIVE · CONTRÔLE CHIRURGICAL SUR CHAQUE STEM',
      footer: 'FLOWPULSE PRO × TRAUMER · ORACLE AI CO-PRODUCTEUR'
    },
    s6: {
      pill: '05 · ACCÉLÉRATION DU WORKFLOW',
      titleA: 'Accélération du Temps : ',
      titleCyan: 'de 8 Heures à 8 Minutes',
      sub: 'Nous éliminons la friction technique entre l’idée dans ta tête et le premier test sur enceintes — dans le pur esprit fast-finishing.',
      chartHead: 'COMPARAISON DU TEMPS POUR UN TRACK CLUB COMPLET (192 MESURES)',
      legOld: '■ DAW Classique',
      legNew: '■ FlowPulse Pro',
      bars: [
        { label: '1. Setup Template, Routing, Bus & Sidechain', delta: '45 min → 0 sec', oldPct: 32, newPct: 2 },
        { label: '2. Sample Digging, Découpe Vocale & Key/BPM Match', delta: '90 min → 10 sec', oldPct: 55, newPct: 4 },
        { label: '3. Arrangement 6 Min, Entrées/Sorties & Automations', delta: '180 min → 15 sec', oldPct: 100, newPct: 5 },
        { label: '4. Pré-Mix, Anti-Masquage & Variations Timbrales', delta: '120 min → 2 min', oldPct: 72, newPct: 9 },
        { label: '5. Touche d’Auteur & Finition Créative Humaine', delta: 'Temps gagné → 100 % ART', oldPct: 40, newPct: 88, gold: true }
      ],
      metrics: [
        { big: '-88%', title: 'Travail Mécanique Supprimé', text: 'Fini les heures en routing et gain staging préliminaire : tu passes tout de suite à la sculpture sonore.', tone: 'cyan' },
        { big: '10×', title: 'Vitesse Multi-Alias en Tournée', text: 'En vol entre Paris, Londres et Berlin, esquisse en 20 min un groove Traumer, une arme Roman Poncet et un cut Jinger.', tone: 'violet' },
        { big: '0', title: 'Syndrome de la Page Blanche', text: 'Chaque session démarre sur un groove vivant prêt à être tordu et réinventé à ton oreille.', tone: 'amber' }
      ],
      footer: 'FLOWPULSE PRO × TRAUMER · ACCÉLÉRATION WORKFLOW'
    },
    s7: {
      pill: '06 · PRÉCISION MINIMAL & CHIRURGIE IN-PLACE',
      titleA: 'Parle ton langage : ',
      titleCyan: 'Micro-Swing & Chirurgie In-Place',
      sub: 'Grooves calibrés Minimal House / Rominimal et édition ciblée d’une seule piste ou d’une minute précise sans jamais casser le reste.',
      leftKicker: 'ADN MINIMAL / MICRO-HOUSE NATIF',
      leftTitle: 'Anatomie d’un Groove Élastique à 123–125 BPM',
      rows: [
        { name: 'KICK · 52Hz Pillowy Court (155ms)', tag: '4×4 Sub Propre', color: '#00f5d4', steps: [0, 4, 8, 12] },
        { name: 'CLAP / RIMSHOT · Ancre du Pocket', tag: 'Règle Traumer', color: '#ff2e63', steps: [4, 12] },
        { name: 'MICRO-PERC / HATS · 57% MPC Swing', tag: 'Élastique Off-Grid', color: '#fbbf24', steps: [1, 3, 5, 6, 9, 11, 13, 15], swing: true },
        { name: 'SUB-BASS · Syncopé + Ghost Notes', tag: 'Zéro Conflit', color: '#a855f7', steps: [2, 3, 6, 9, 10, 13, 15] }
      ],
      leftFoot: '+ Accords Dub Minor-9th (75 % d’espace vide) et automations filtre Bezier organiques sur tout le morceau.',
      rightKicker: 'ÉDITION CHIRURGICALE IN-PLACE (ANTI-EFFACEMENT)',
      rightTitle: 'Change un détail — 100 % du reste intact',
      rightIntro: 'Quand le groove tourne mais qu’un seul élément coince, donne une consigne naturelle et Oracle n’intervient que sur ce point :',
      cmds: [
        { q: '« Change juste le timbre de la basse, plus chaud et analogique, garde les notes. »', a: '→ Remplace uniquement le moteur Sub en gardant MIDI, kick et mix intacts.', border: '#00f5d4' },
        { q: '« Autour de 4:10 l’attaque manque d’impact, reconstruis juste cette section. »', a: '→ Pre-Drop strip-back + nouvel impact sur le temps ; avant et après restent intacts.', border: '#fbbf24' },
        { q: '« Ouvre le filtre des accords, baisse les hats de 2 dB et passe à 125 BPM. »', a: '→ Calibration multi-clauses temps réel sans casser ton élan créatif.', border: '#a855f7' }
      ],
      rightFoot: '🛡️ PROTECTION ANTI-EFFACEMENT AUTOMATIQUE ACTIVE',
      footer: 'FLOWPULSE PRO × TRAUMER · MICRO-SWING & CHIRURGIE IN-PLACE'
    },
    s8: {
      pill: '07 · SOUND DESIGN TACTILE & MÉMOIRE SONORE',
      titleCyan: 'Neurones de Piste',
      titleB: ', Snapshots & Live Mic Oracle',
      sub: 'Chaque piste dispose de son propre cerveau timbral, d’un historique indépendant et d’une commande vocale directe au micro.',
      c1Kicker: 'TRACK STRING NEURONS',
      c1Title: 'Un Cerveau par Piste',
      c1Intro: 'Ouvre le Neurone de Piste sur Kick, Bass, Synth, Pad ou Perc et sculpte le timbre via des architectures inspirées du hardware :',
      c1List: [
        'Moog Sub 37 / SH-101 / TB-303 Acid',
        'Juno-106 Dub Chords / Prophet / CS-80',
        'TR-909 / SP-1200 / Buchla Modular Perc',
        'Audition immédiate dans le contexte du groove'
      ],
      c2Kicker: 'HISTORIQUE SONORE INSTANTANÉ',
      c2Title: 'Ne Perds Plus Jamais ton 1er Son',
      c2Intro: 'Chaque variation sauvegarde automatiquement un Snapshot complet par piste (timbre + MIDI + mix) :',
      snaps: ['🥇 1er Son (Original)', '🥈 Var. 2 · Basse SH-101 Chaude', '🥉 Var. 3 · Dub Chords Ouverts'],
      c2Foot: 'Dis « Reviens au premier son » pour le restaurer à la milliseconde — A/B sans regrets.',
      c3Kicker: 'LIVE MIC ORACLE ENGINE',
      c3Title: 'De Ta Voix à la Grille',
      c3Intro: 'Plus besoin d’écrire : parle, fais un beatbox ou chante un motif directement dans la DAW :',
      c3List: [
        ['Direction Vocale :', 'pilote l’arrangement à la voix sans lâcher ton casque studio.'],
        ['Capture Directe :', 'enregistre ta voix ou percussion avec traitement club intégré.'],
        ['Traduction Dynamique :', 'convertit énergie et brillance vocale en cutoff et groove.']
      ],
      footer: 'FLOWPULSE PRO × TRAUMER · NEURONES DE PISTE & LIVE MIC'
    },
    s9: {
      pill: '08 · SAMPLING CRÉATIF NOUVELLE GÉNÉRATION',
      titleA: 'Extraction Vocale Web : ',
      titleCyan: 'Découpe + Collimation Auto',
      sub: 'Zéro téléchargement externe : découpe au temps exact sur YouTube/Web et base musicale sculptée pour coller parfaitement au sample.',
      steps: [
        { num: 'ÉTAPE 01 · DEMANDE', title: 'YouTube, Web ou Fichier PC', text: 'Indique un titre/lien + minute exacte (ex. « à 1:20 de… ») ou glisse ton propre WAV/MP3/MP4.', border: '#38bdf8' },
        { num: 'ÉTAPE 02 · EXTRACTION', title: 'Cut Exact + Isolation Voix', text: 'Pipeline natif yt-dlp + FFmpeg : extrait le WAV 48kHz réel au temps exact et isole la voix (HPF 185Hz + focus central) ou garde la stéréo.', border: '#00f5d4' },
        { num: 'ÉTAPE 03 · ANALYSE IA', title: 'Tonalité, BPM & Phrases VAD', text: 'Détecte tonalité (Chroma), BPM rythmique, dialogue parlé vs chanté et segmente sur les respirations naturelles.', border: '#a855f7' },
        { num: 'ÉTAPE 04 · COLLIMATION', title: 'Carving & Breakdown Pocket', text: 'Place les phrases sur la grille club, creuse Lead/Synth en Call & Response et retire le Kick dans le Breakdown.', border: '#ff2e63' }
      ],
      exKicker: 'EXEMPLE RÉEL TESTÉ EN DIRECT',
      exTitle: '« Base underground 122 BPM avec le vocal à 1:20 de Pulp Fiction »',
      exText: 'En ~4 secondes FlowPulse extrait le vrai WAV à 1:20, isole le dialogue d’Uma Thurman & John Travolta, génère 10 pistes warm-up à 122 BPM, retire 24 notes Lead en conflit et libère 14 coups de Kick dans le Breakdown.',
      uKicker: 'UNIVERSEL POUR TOUT PRODUCTEUR',
      uTitle: 'Nouvelle Base ou Insertion In-Place',
      uList: [
        'Bascule en un clic entre ✂️ Phrases dans les Breaks et 📼 Bloc Continu.',
        'Écoute immédiate 🔊 avant même de générer ou d’insérer sur la piste active.',
        'Idéal pour tester en 10 secondes une interview rare, un film ou un vieux vinyle sur ton groove minimal.'
      ],
      footer: 'FLOWPULSE PRO × TRAUMER · EXTRACTION VOCALE & COLLIMATION'
    },
    s10: {
      pill: '09 · COMPARATIF OPÉRATIONNEL',
      titleA: 'FlowPulse Pro DAW vs ',
      titleCyan: 'DAW Classiques',
      sub: 'Comparaison objective face à Ableton Live, Logic Pro, Cubase et FL Studio — avec pleine compatibilité hybride (.als & stems WAV).',
      headers: ['Critère Studio', 'DAW Classique (Ableton / Logic / FL)', '⚡ FlowPulse Pro DAW'],
      rows: [
        ['De l’idée à 192 mesures', '✗ 6–14 h de setup, boucles et copier-coller', '✓ Moins de 60 secondes avec vraie dramaturgie club', 'no'],
        ['Intelligence Groove & Mix', '✗ Zéro conscience du masquage / Call & Response', '✓ Oracle AI + carving anti-masquage automatique', 'no'],
        ['Retouches ciblées de section', '△ Manuelles, lentes, risque sur les automations', '✓ Chirurgie In-Place (« refais le drop à 4:10 »)', 'mid'],
        ['Sampling Vocal & Web Cut', '✗ Outils externes, téléchargements, EQ manuel', '✓ Extraction intégrée à la seconde + collimation', 'no'],
        ['Historique Timbral par Piste', '✗ Undo global linéaire (perte du travail suivant)', '✓ Neurones de Piste + Snapshots indépendants', 'no'],
        ['Coût VST & Stabilité UI', '✗ 2 000–5 000 € de VST + pics CPU', '✓ Moteur Triple-Hybride inclus + UI GPU 60 FPS', 'no'],
        ['Compatibilité Hybride', '✓ Standard du marché (.als / WAV)', '✓ Import .ALS Ableton + export Stems 32/64-bit', 'ok'],
        ['Monétisation Directe', '✗ Aucune (export fichier local uniquement)', '✓ Pont natif vers FlowPulseM Web3 (0 % frais)', 'no']
      ],
      banner: 'Conclusion Partie I : FlowPulse Pro ne remplace pas ton studio Ableton/hardware — il le multiplie par 10.',
      bannerNext: 'SUITE : WEB3 & CRYPTO →',
      footer: 'FLOWPULSE PRO × TRAUMER · FIN PARTIE I (LA DAW)'
    },
    s11: {
      pill: 'PARTIE II · SLIDES 11–15 · WEB & CRYPTO',
      titleA: 'Du Studio au Monde : ',
      titleWeb3: 'FlowPulseM Web App',
      sub: 'Une fois le morceau sorti de la DAW, FlowPulseM supprime les intermédiaires du Web2 et relie directement le DJ à ses fans et collectionneurs.',
      w2Kicker: 'LE MODÈLE WEB2 BRISÉ',
      w2Title: 'Jusqu’à 80 % Captés par les Intermédiaires',
      w2Text: 'Plateformes streaming et distributeurs paient des fractions de centime, prélèvent jusqu’à 80 % des revenus et coupent le lien direct avec ton vrai public.',
      w3Kicker: 'LA SOLUTION FLOWPULSEM (DÉJÀ EN LIGNE)',
      w3Title: 'Plateforme Globale Web, iOS & Android',
      w3Text: 'Déjà live sur web-app-self-iota-54.vercel.app (Next.js + Supabase + Polygon Web3) : un seul hub pour produire, certifier, publier et encaisser en direct.',
      mods: [
        { icon: '🎛️', title: 'Studio & Mixer Cloud', text: 'Accès navigateur /studio et /mixer pour tester tes mixes et publier où que tu sois.', route: '/studio · /mixer' },
        { icon: '📊', title: 'Dashboard DJ & Fan', text: 'Catalogue, ventes temps réel, wallet connecté et communauté Top Supporters (Obsidian / Gold).', route: '/dashboard/dj' },
        { icon: '🔥', title: 'Flow Feed & Explore', text: 'Découverte sans algorithme toxique : previews unreleased et profils vérifiés (/dj/traumer).', route: '/feed · /explore' },
        { icon: '🤝', title: 'Meet & Réseau Club', text: 'Connexion directe entre DJs, promoteurs, producteurs et vrais clubbers liés aux événements.', route: '/meet · /artists' }
      ],
      footer: 'FLOWPULSEM WEB APP · https://web-app-self-iota-54.vercel.app'
    },
    s12: {
      pill: '12 · VENTES CRYPTO & TOKENOMICS $FPM',
      titleA: 'Économie Crypto ',
      titleWeb3: '$FPM',
      titleB: ' : 0 % Commission Artiste',
      sub: 'Une infrastructure pensée pour l’artiste sur Blockchain Polygon PoS via nœud Alchemy : instantanée, sobre et transparente.',
      heroes: [
        { big: '0%', title: 'Commission Créateurs', text: 'Les artistes gardent 100 % net. Zéro taxe cachée sur les ventes de morceaux et stems.', tone: 'cyan' },
        { big: 'Polygon', title: 'Blockchain PoS + Alchemy', text: 'Confirmation en 2 secondes et frais sous 0,01 € — parfait pour vinyles NFT et royalties.', tone: 'violet' },
        { big: '5%', title: 'Programme Scout à Vie', text: 'Chaque talent ou label invité génère une part à vie de 5 % sur les volumes de l’écosystème.', tone: 'amber' }
      ],
      sKicker: 'MODÈLE ÉCONOMIQUE',
      sTitle: 'Supply (Artistes) vs Demand (Marché)',
      sList: [
        ['Créateurs (Supply) :', 'apportent musique, dubplates et valeur culturelle — paient 0 %.'],
        ['Investisseurs & Collectionneurs (Demand) :', 'financent l’infrastructure via le spread d’achat de $FPM.'],
        ['Liquidité Immédiate :', 'fini les 6 à 12 mois d’attente des distributeurs classiques.']
      ],
      aKicker: 'OPPORTUNITÉ AMBASSADOR « SECOND ZERO »',
      aTitle: 'D’Utilisateur à Partenaire Fondateur',
      aText: 'Les premiers DJs Ambassadors ne reçoivent pas une simple pub ponctuelle : ils accèdent à une allocation $FPM Ground Zero pour grandir avec la valeur globale de FlowPulseM.',
      footer: 'FLOWPULSEM WEB3 · TOKENOMICS & NŒUD ALCHEMY POLYGON'
    },
    s13: {
      pill: '13 · MONÉTISATION POUR GETTRAUM & TATUM',
      titleA: 'Marketplace Décentralisé : ',
      titleWeb3: 'Dubplates, Vinyles NFT & Stems',
      sub: 'Comment un catalogue culte comme gettraum ou Tatum transforme inédits, éditions limitées et stems en actifs certifiés avec royalties à vie.',
      cards: [
        { tag: 'VINYLE NFT LIMITÉ', meta: '100 COPIES ON-CHAIN', title: 'Éditions Numérotées Collector', text: 'Sors 50 ou 100 copies numérotées d’un unreleased club (WAV 24-bit lossless + certificat on-chain). Rare comme le vinyle, mondial en 1 seconde.', tone: 'cyan' },
        { tag: 'STEMS MARKETPLACE', meta: 'AUTO-ROYALTY', title: 'Économie Décentralisée des Remix', text: 'Vends tes stems séparés (percus, basses, dub chords) : le Smart Contract te reverse automatiquement une royalty sur chaque remix ou revente.', tone: 'violet' },
        { tag: 'TOP SUPPORTERS', meta: 'OBSIDIAN / GOLD', title: 'Mécénat Direct des Fans', text: 'Grille Top Supporters façon Bandcamp Web3 : tes fans les plus fidèles financent les sorties et accèdent en avant-première aux promos.', tone: 'amber' }
      ],
      flowKicker: 'PIPELINE SMART CONTRACT AUTOMATIQUE',
      flowTitle: '1 Clic de la DAW au Wallet',
      flowText: 'Crée sur FlowPulse Pro DAW → Exporte Master + Stems → Mint instantané sur Polygon (Alchemy) → Vente en $FPM sur le Marketplace → Paiement immédiat + royalties secondaires perpétuelles.',
      boxLines: [
        ['Vente Primaire', '100 % Artiste'],
        ['Revente Secondaire', 'Auto-Royalty'],
        ['Usage Stem / Remix', 'Split On-Chain']
      ],
      footer: 'FLOWPULSEM MARKETPLACE · /marketplace'
    },
    s14: {
      pill: '14 · PROTECTION LÉGALE, CLUBS & DAO',
      titleA: 'Au-delà de la Crypto : ',
      titleCyan: 'Certificat SIAE',
      titleB: ', Proof of Dance & DAO',
      sub: 'Trois piliers concrets qui transforment le Web3 en véritable outil de carrière pour un DJ international et son public.',
      pillars: [
        {
          kicker: 'CHAMBRE D’ÉCHANGE · /compravendita',
          title: 'Marché Secondaire + Certificat PDF',
          text: 'Pont unique entre Web3 et droit d’auteur réel : lors d’une cession privée en $FPM, FlowPulseM transfère le token au wallet et génère automatiquement le certificat nominatif PDF.',
          bullets: ['Preuve légale du propriétaire', 'Stop aux dubplates leakés', 'Prêt pour clubs, radio et licences'],
          tag: 'Certificat PDF Auto',
          tone: 'cyan'
        },
        {
          kicker: 'PROOF OF DANCE · /drops',
          title: 'Géo-Airdrops Exclusifs en Club',
          text: 'Imagine un showcase gettraum au Rex Club à Paris, au Fabric à Londres ou à Ibiza : ceux présents physiquement sur le dancefloor débloquent via GPS un Drop exclusif (edit inédit ou badge).',
          bullets: ['Récompense le vrai public en club', 'Viralité organique à chaque date', 'Relie la piste physique au catalogue'],
          tag: 'GPS Club Drop · Live',
          tone: 'crimson'
        },
        {
          kicker: 'GOUVERNANCE DAO · /governance',
          title: 'La Plateforme Appartient aux Artistes',
          text: 'En stakant des $FPM tu obtiens du pouvoir de vote (vFPM) pour orienter la feuille de route et financer la scène :',
          bullets: ['Vote sur les fonds tournée & Treasury', 'Décisions collectives sur les frais', 'Curation de showcases et sorties'],
          tag: 'Staking $FPM → vFPM',
          tone: 'amber'
        }
      ],
      footer: 'FLOWPULSEM · PROTECTION, CLUBS LIVE & GOUVERNANCE DAO'
    },
    s15: {
      pill: '15 · INVITATION PERSONNELLE DU FONDATEUR',
      eyebrow: 'AUCUNE PROMESSE EN L’AIR · SEUL LE SON COMPTE',
      titleA: 'Romain, nous voulons voir ',
      titleCyan: 'ce que dit notre DAW',
      titleB: ' entre tes mains.',
      sub: 'Le retour sincère d’un des maîtres mondiaux du groove minimal vaut plus que mille campagnes pub. Voici nos 3 propositions concrètes :',
      steps: [
        { kicker: 'ÉTAPE 01 · TEST STUDIO 1-ON-1', title: 'Stress-Test Live sur FlowPulse Pro', text: 'Une session privée de 30 minutes pour pousser Oracle AI, micro-swing Rominimal, Neurones de Piste et extraction vocale sur une vraie idée.', tone: 'cyan' },
        { kicker: 'ÉTAPE 02 · ADN GETTRAUM', title: 'Calibration Personnelle .ALS', text: 'Nous importons un de tes projets Ableton pour tester comment la DAW apprend ta patte sonore, accélère tes maquettes en tournée et dialogue avec ton hardware.', tone: 'amber' },
        { kicker: 'ÉTAPE 03 · AMBASSADOR SEAT', title: 'Accès Founding sur FlowPulseM', text: 'Si le moteur te convainc, nous te réservons un siège Founding Ambassador (0 % frais à vie, espace dédié gettraum/Tatum et Proof of Dance en club).', tone: 'violet' }
      ],
      ctaLabel: 'DÉCOUVRE LA PLATEFORME LIVE DÈS MAINTENANT',
      tagline: 'Built for Producers. Powered by AI. Owned by Artists.',
      footer: 'MERCI ROMAIN · PRÊTS POUR TON TEST STUDIO'
    }
  },

  it: {
    ui: {
      part1Tag: 'PARTE I · DAW',
      part2Tag: 'PARTE II · WEB3',
      prev: '← Prec',
      next: 'Succ →',
      index: '⊞ Indice',
      scrollMode: '↕ Scorri',
      slideMode: '◫ Slide',
      printPdf: '⎙ PDF',
      close: '✕ Chiudi',
      indexTitle: 'FlowPulse Pro × Traumer — Indice delle 15 Slide',
      openPlatform: 'Apri FlowPulseM Live ↗'
    },
    slideTitles: [
      'Cover — FlowPulse Pro × Traumer',
      'Perché Traumer — Affinità di Studio',
      'I 6 Svantaggi delle DAW Classiche',
      'FlowPulse Pro — Architettura Audio',
      'Oracle AI — Co-Produttore Editabile',
      'Accelerazione: da 8 Ore a 8 Minuti',
      'Micro-Swing Rominimal & Chirurgia In-Place',
      'Neuroni di Stringa & Live Mic Oracle',
      'Estrazione Vocal Web & Collimazione Auto',
      'Confronto: FlowPulse Pro vs DAW Classiche',
      'FlowPulseM — Ecosistema Web Globale',
      'Economia Crypto $FPM & 0% Fee Creatori',
      'Marketplace Stems & Vinili NFT',
      'Camera SIAE, Proof of Dance & DAO',
      'Invito Personale a Traumer'
    ],
    s1: {
      pill: 'EXCLUSIVE ARTIST DECK · PARIS / GLOBAL',
      eyebrow: 'PREPARATO AD HOC PER ROMAIN REYNAUD · GETTRAUM · TATUM',
      subBefore: "Non vogliamo raccontarti la solita teoria sull'IA. ",
      subCyan: 'Vogliamo mettere la nostra DAW sotto le tue orecchie',
      subMid: " e mostrarti come elimina l'85% del lavoro meccanico in studio — e come ",
      subPink: 'FlowPulseM',
      subAfter: ' restituisce il 100% del valore ai creatori.',
      p1Kicker: 'PARTE I · SLIDE 01 — 10',
      p1Title: 'FlowPulse Pro DAW & Oracle AI',
      p1Body: 'Svantaggi delle DAW classiche, accelerazione 10× del workflow, micro-swing minimal, Neuroni di Stringa ed estrazione vocale web.',
      p2Kicker: 'PARTE II · SLIDE 11 — 15',
      p2Title: 'FlowPulseM Web App & Economia Crypto',
      p2Body: '0% commissioni ai creatori, token $FPM su Polygon (Alchemy), Marketplace Stems & Vinili NFT, Camera SIAE e Proof of Dance.',
      footer: 'CONFIDENTIAL ARTIST BRIEFING · TRAUMER (ROMAIN REYNAUD)'
    },
    s2: {
      pill: '01 · PROFILO ARTISTICO & AFFINITÀ',
      titleA: 'Perché vogliamo il giudizio di ',
      titleB: 'Traumer',
      sub: "Chi padroneggia il micro-groove ipnotico, la velocità istintiva e l'indipendenza discografica è il banco di prova definitivo per una nuova DAW.",
      kicker: 'IDENTIKIT SONORO · ROMAIN REYNAUD',
      cardTitle: 'Da Avignone a Parigi: Architetto del Groove',
      bullets: [
        ['Dalla Techno alla Minimal Ipnotica:', 'dai weapon come Hoodlum (Skryptöm, Cocoon, Desolat) alla svolta minimal/rominimal di Ijah, Whisky Roll e Classroom.'],
        ['Label Boss Indipendente:', 'fondatore di gettraum (2016) e Tatum (2021), più release su FUSE London, Berg Audio, All Inn e Cosmo.'],
        ['Versatilità Multi-Alias:', 'Traumer (minimal/micro-house), Roman Poncet (raw techno), Jinger (deep/breakbeat), Sergie Rezza (con DJ Deep).'],
        ['Workflow Ibrido Reale:', 'Ableton Live come hub centrale + hardware/modulare in audio + sound design chirurgico (Bazille, Omnisphere, Arturia, Output).']
      ],
      quoteKicker: "LA TUA REGOLA D'ORO IN STUDIO",
      quote: '“Every percussion loop must groove as much as possible once you add a clap on it.”',
      quoteBodyA: 'E la tua celebre abitudine alla ',
      quoteBodyBold: 'velocità creativa',
      quoteBodyB: ' — nata agli inizi su una DAW senza tasto "Save" — dimostra una verità assoluta: ',
      quoteBodyCyan: "più il software è lento e burocratico, più uccide l'istinto.",
      meetKicker: "IL PUNTO D'INCONTRO",
      meetBody: "FlowPulse Pro nasce esattamente per proteggere quel momento di flusso puro: trasformare un'intuizione ritmica in una struttura completa prima che l'ispirazione si raffreddi.",
      footer: 'FLOWPULSE PRO × TRAUMER · PARTE I: LA DAW'
    },
    s3: {
      pill: '02 · DIAGNOSI DEL PROBLEMA',
      titleA: 'I 6 limiti strutturali delle ',
      titleB: 'DAW Classiche',
      sub: 'Ableton Live, Logic Pro, Cubase e FL Studio hanno fatto la storia, ma la loro architettura passiva a "tela vuota" oggi frena i produttori pro.',
      cards: [
        { kicker: '01 · LOOP TRAP (8 BATTUTE)', title: 'Burocrazia prima della Musica', text: 'Ore spese ad aprire bus, sidechain, drum rack e routing prima di sentire un arrangiamento. Risultato: centinaia di loop a 8 battute mai finiti.' },
        { kicker: '02 · SORDITÀ MUSICALE', title: 'Zero Intelligenza di Groove', text: 'Una DAW tradizionale non sa cos’è un Call & Response, non sente il Lead mascherare la Voce nei 2 kHz e ignora le collisioni Kick/Sub a 52 Hz.' },
        { kicker: '03 · SAMPLE FATIGUE', title: 'Caccia Infinita tra Librerie', text: 'Ore perse tra cartelle Splice, download esterni, tagli manuali da video/film e pitch-matching per trovare un campione nel pocket.' },
        { kicker: '04 · MICRO-EDITING FRAGILE', title: 'Rischio di Rompere il Mix', text: 'Rifare solo l’attacco al minuto 4:10 o provare 4 timbri di basso mantenendo il groove significa rischiare di perdere il primo suono magico.' },
        { kicker: '05 · COSTI & STRESS CPU', title: 'Tassa Plugin & Scatti UI', text: 'Per suonare da club servono 2.000€–5.000€ di VST terzi, licenze, iLok e continui freeze per evitare buffer underrun e scatti grafici.' },
        { kicker: '06 · ISOLAMENTO DAL MERCATO', title: 'Export Finito… e Poi?', text: 'Le DAW classiche finiscono sul tasto Export WAV. Non certificano l’opera, non gestiscono royalty di stems e ti lasciano al Web2 che trattiene fino all’80%.' }
      ],
      footer: 'FLOWPULSE PRO × TRAUMER · SVANTAGGI DELLA DAW CLASSICA'
    },
    s4: {
      pill: '03 · ARCHITETTURA DEL MOTORE',
      titleA: 'FlowPulse Pro: ',
      titleCyan: 'Motore Ibrido 32/64-Bit',
      titleB: ' + Cervello AI',
      sub: 'Una DAW desktop nativa che unisce ergonomia Ableton, sintesi da studio Logic/Nuendo e un nucleo cognitivo in tempo reale.',
      layers: [
        { kicker: 'LAYER 1 · CERVELLO COGNITIVO', title: 'Oracle AI & 10.000 Oracoli-Parola', text: 'Comprende linguaggio umano (IT/EN), genere, BPM, tonalità, emozioni, numero esatto di suoni e richieste chirurgiche di sezione o timbro.', tags: ['100 Manager', 'Web Market Research'], tone: 'violet' },
        { kicker: 'LAYER 2 · MOTORE AUDIO NATIVO', title: 'Triple-Hybrid DSP Zero-Latenza', text: 'Sintesi analogica, wavetable & FM, campionamento multi-stadio, Sidechain dinamico, EQ anti-mud, Master Bus 32/64-bit senza blocchi.', tags: ['Mix 32-Bit', 'Master 64-Bit'], tone: 'cyan' },
        { kicker: 'LAYER 3 · UI 60 FPS & BRIDGE ABLETON', title: 'Timeline Virtualizzata & Import .ALS', text: 'Meter GPU su Canvas a 0 re-render su 192 battute e importazione diretta di file Ableton (.als) per insegnare all’Oracle il tuo DNA.', tags: ['Zero Stutter', '.ALS DNA Import'], tone: 'amber' }
      ],
      stats: [
        { num: '60 FPS', text: 'UI fluida con GPU Canvas metering anche con 16 tracce e 4.600+ clip.', tone: 'cyan' },
        { num: '192 Bar', text: 'Strutture club complete (~6 minuti): Intro DJ, Break, Build-Up, Drop, Outro.', tone: 'cyan' },
        { num: '.ALS', text: 'Ponte diretto con Ableton Live: importi progetti e addestri il tuo DNA.', tone: 'gold' },
        { num: '64-Bit', text: 'Export stems separati, mix 32-bit e master 64-bit pronti per i club.', tone: 'web3' }
      ],
      footer: 'FLOWPULSE PRO × TRAUMER · ARCHITETTURA MOTORE'
    },
    s5: {
      pill: '04 · INTELLIGENZA ARTIFICIALE DA STUDIO',
      titleA: 'Oracle AI: ',
      titleCyan: 'Co-Produttore Editabile',
      titleB: ', mai "scatola chiusa"',
      sub: 'I generatori AI consumer (Suno, Udio) sputano un MP3 piatto e immodificabile. FlowPulse Pro fa l’esatto opposto.',
      badKicker: 'COSA NON È FLOWPULSE PRO',
      badTitle: 'AI Generativa "Scatola Chiusa"',
      badList: [
        ['Audio piatto non editabile:', 'file stereo incollato dove non puoi cambiare kick, spostare un hat o abbassare il pad di 2 dB.'],
        ['Artefatti metallici & fase rotta:', 'inutilizzabile su un impianto Funktion-One o L-Acoustics.'],
        ['Zero firma personale:', 'suona generico senza micro-swing né identità dell’artista.'],
        ['Rimpiazza l’artista:', 'trasforma il musicista in uno spettatore passivo.']
      ],
      badFoot: '✗ INCOMPATIBILE CON LO STANDARD UNDERGROUND & GETTRAUM',
      goodKicker: 'COSA È ORACLE AI IN FLOWPULSE PRO',
      goodTitle: 'Motore Compositivo Multi-Traccia Reale',
      goodList: [
        ['100% Tracce Separate Reali:', 'genera Kick, Sub, Hat, Clap, Perc, Dub Chords, Lead, Pad, Vocal & FX su canali indipendenti MIDI + Audio.'],
        ['Direzione Artistica Strutturale:', '8 drammaturgie con entrate/uscite progressive, Call & Response e automazioni filtro Bezier 60 FPS.'],
        ['Comprensione Semantica Profonda:', 'capisce esclusioni ("senza campane"), quantità esatte ("6 suoni") e sensazioni ("ipnotico, caldo").'],
        ['Pieno Potere al DJ:', 'l’Oracle costruisce la base in secondi; tu intervieni su ogni fader, filtro, timbro o esporti gli stems.']
      ],
      goodFoot: '✓ 100% PROPRIETÀ CREATIVA · CONTROLLO CHIRURGICO SU OGNI STEM',
      footer: 'FLOWPULSE PRO × TRAUMER · ORACLE AI CO-PRODUCER'
    },
    s6: {
      pill: '05 · ACCELERAZIONE DEL WORKFLOW',
      titleA: 'Accelerazione del Tempo: ',
      titleCyan: 'da 8 Ore a 8 Minuti',
      sub: 'Eliminiamo l’attrito tecnico tra l’idea nella tua testa e il primo test su cassa. Esattamente lo spirito fast-finishing che hai sempre difeso.',
      chartHead: 'CONFRONTO TEMPO PER TRACCIA CLUB COMPLETA (192 BAR)',
      legOld: '■ DAW Classica',
      legNew: '■ FlowPulse Pro',
      bars: [
        { label: '1. Setup Template, Routing, Bus & Sidechain', delta: '45 min → 0 sec', oldPct: 32, newPct: 2 },
        { label: '2. Ricerca Sample, Vocal Digging & Key/BPM Match', delta: '90 min → 10 sec', oldPct: 55, newPct: 4 },
        { label: '3. Arrangiamento 6 Minuti, Entrate/Uscite & Automazioni', delta: '180 min → 15 sec', oldPct: 100, newPct: 5 },
        { label: '4. Pre-Mix, Anti-Mascheramento & Variazioni Timbriche', delta: '120 min → 2 min', oldPct: 72, newPct: 9 },
        { label: '5. Tocco d’Autore & Rifinitura Creativa Umana', delta: 'Tempo risparmiato → 100% ARTE', oldPct: 40, newPct: 88, gold: true }
      ],
      metrics: [
        { big: '-88%', title: 'Lavoro Meccanico Tagliato', text: 'Niente più ore buttate su routing e gain staging: arrivi subito alla scultura sonora.', tone: 'cyan' },
        { big: '10×', title: 'Velocità Multi-Alias in Tour', text: 'In volo tra Parigi, Berlino e Londra abbozzi in 20 min un groove Traumer, un weapon Roman Poncet e un cut Jinger.', tone: 'violet' },
        { big: '0', title: 'Blocchi da Pagina Bianca', text: 'Ogni sessione parte da un groove vivo che respira, pronto per essere stravolto dal tuo orecchio.', tone: 'amber' }
      ],
      footer: 'FLOWPULSE PRO × TRAUMER · ACCELERAZIONE WORKFLOW'
    },
    s7: {
      pill: '06 · PRECISIONE MINIMAL & CHIRURGIA IN-PLACE',
      titleA: 'Parla la tua lingua: ',
      titleCyan: 'Micro-Swing & Chirurgia In-Place',
      sub: 'Architetture ritmiche calibrate per Minimal/Rominimal, più la modifica mirata di una singola traccia o minuto senza distruggere il resto.',
      leftKicker: 'DNA MINIMAL / MICRO-HOUSE NATIVO',
      leftTitle: 'Anatomia di un Groove elastico a 123–125 BPM',
      rows: [
        { name: 'KICK · 52Hz Pillowy Short (155ms)', tag: '4×4 Clean Sub', color: '#00f5d4', steps: [0, 4, 8, 12] },
        { name: 'CLAP / RIMSHOT · Pocket Anchor', tag: 'Traumer Rule', color: '#ff2e63', steps: [4, 12] },
        { name: 'MICRO-PERC / HATS · 57% MPC Swing', tag: 'Elastic Off-Grid', color: '#fbbf24', steps: [1, 3, 5, 6, 9, 11, 13, 15], swing: true },
        { name: 'SUB-BASS · Sincopato + Ghost Notes', tag: 'Zero Clash', color: '#a855f7', steps: [2, 3, 6, 9, 10, 13, 15] }
      ],
      leftFoot: '+ Accordi Dub Minor-9th (75% respiro vuoto) e Automazioni Filtro Bezier 60 FPS lungo tutta la traccia.',
      rightKicker: 'MODIFICA CHIRURGICA IN-PLACE (ANTI-CANCELLAZIONE)',
      rightTitle: 'Cambi un dettaglio, il resto resta intatto al 100%',
      rightIntro: 'Quando il groove funziona ma un solo elemento non convince, dai un comando naturale e l’Oracle opera solo lì:',
      cmds: [
        { q: '“Cambia solo il timbro del basso, rendilo più caldo e analogico, note intatte.”', a: '→ Sostituisce il motore del Sub preservando MIDI, kick e mix.', border: '#00f5d4' },
        { q: '“Al minuto 4:10 l’attacco non convince, ricostruisci solo quella sezione.”', a: '→ Pre-Drop strip-back + nuovo impatto in battere; prima e dopo restano invariati.', border: '#fbbf24' },
        { q: '“Apri il filtro degli accordi, abbassa gli hat di 2 dB e alza il BPM a 125.”', a: '→ Calibrazione multi-clausola simultanea in tempo reale.', border: '#a855f7' }
      ],
      rightFoot: '🛡️ PROTEZIONE AUTOMATICA ANTI-CANCELLAZIONE SEMPRE ATTIVA',
      footer: 'FLOWPULSE PRO × TRAUMER · MINIMAL GROOVE & CHIRURGIA IN-PLACE'
    },
    s8: {
      pill: '07 · SOUND DESIGN TATTILE & MEMORIA SONORA',
      titleCyan: 'Neuroni di Stringa',
      titleB: ', Snapshot & Live Mic Oracle',
      sub: 'Ogni singola traccia ha il proprio cervello timbrico, una memoria storica infallibile e ingresso diretto dalla tua voce.',
      c1Kicker: 'TRACK STRING NEURONS',
      c1Title: 'Un Cervello per Ogni Traccia',
      c1Intro: 'Apri il Neurone di Stringa su Kick, Bass, Synth, Pad o Perc e scolpisci il timbro con motori ispirati a synth iconici:',
      c1List: [
        'Moog Sub 37 / SH-101 / TB-303 Acid',
        'Juno-106 Dub Chords / Prophet / CS-80',
        'TR-909 / SP-1200 / Buchla Modular Perc',
        'Audizione immediata in-context col groove'
      ],
      c2Kicker: 'CRONOLOGIA SONORA ISTANTANEA',
      c2Title: 'Mai più paura di perdere il 1° Suono',
      c2Intro: 'Ogni variazione salva automaticamente uno Snapshot completo per traccia (timbro + note + mix):',
      snaps: ['🥇 1° Suono (Originale)', '🥈 Var. 2 · Basso SH-101 Caldo', '🥉 Var. 3 · Dub Chords Aperti'],
      c2Foot: 'Ti basta dire “Torna al primo suono” per ripristinarlo al millisecondo (A/B senza rimpianti).',
      c3Kicker: 'LIVE MIC ORACLE ENGINE',
      c3Title: 'Dalla Tua Voce alla Griglia',
      c3Intro: 'Non serve scrivere: premi il microfono e parla, batti un ritmo o canticchia direttamente nel DAW:',
      c3List: [
        ['Dettatura Produttiva:', 'dirigi l’arrangiamento a voce mentre ascolti in cuffia.'],
        ['Registrazione Diretta:', 'cattura voce reale o beatbox con catena da studio club.'],
        ['Analisi Dinamica:', 'traduce energia e brillantezza vocale in cutoff e groove.']
      ],
      footer: 'FLOWPULSE PRO × TRAUMER · NEURONI DI STRINGA & LIVE MIC'
    },
    s9: {
      pill: '08 · SAMPLING CREATIVO DI NUOVA GENERAZIONE',
      titleA: 'Sampling & Vocal Web: ',
      titleCyan: 'Estrazione + Collimazione Auto',
      sub: 'Zero download manuali esterni: tagli qualsiasi audio/vocal da YouTube o Web al secondo esatto e la base collima in automatico.',
      steps: [
        { num: 'STEP 01 · RICHIESTA', title: 'YouTube, Web o File PC', text: 'Scrivi un titolo/link + minuto esatto (es. “al minuto 1:20 di…”) o trascini un tuo WAV/MP3/MP4.', border: '#38bdf8' },
        { num: 'STEP 02 · ESTRAZIONE', title: 'Cut Millimetrico + Isola Voce', text: 'Pipeline yt-dlp + FFmpeg: estrae il WAV 48kHz reale al secondo esatto e isola la voce (HPF 185Hz + focus centrale) o mantiene lo stereo.', border: '#00f5d4' },
        { num: 'STEP 03 · ANALISI AI', title: 'Key, BPM & Frasi Naturali', text: 'Rileva tonalità (Chroma), BPM ritmico, dialogo parlato vs cantato e segmenta sulle pause di respiro (VAD).', border: '#a855f7' },
        { num: 'STEP 04 · COLLIMAZIONE', title: 'Carving & Breakdown Pocket', text: 'Piazza le frasi su griglia club, scolpisce Lead/Synth in Call & Response e svuota il Kick nel Breakdown.', border: '#ff2e63' }
      ],
      exKicker: 'ESEMPIO REALE GIÀ TESTATO LIVE',
      exTitle: '“Base underground 122 BPM col vocal al minuto 1:20 di Pulp Fiction”',
      exText: 'In ~4 secondi FlowPulse estrae il vero spezzone audio dal minuto 1:20, isola il dialogo di Uma Thurman & John Travolta, genera 10 tracce warm-up a 122 BPM, rimuove 24 note Lead in conflitto e scava 14 colpi di cassa nel Breakdown.',
      uKicker: 'UNIVERSALE PER QUALSIASI ARTISTA',
      uTitle: 'Funziona sia su Nuova Base sia In-Place',
      uList: [
        'Alterna con un clic ✂️ Frasi nei Break oppure 📼 Blocco Continuo.',
        'Anteprima immediata 🔊 Ascolta prima ancora di generare o inserire.',
        'Perfetto per testare al volo un sample raro, un’intervista o un film sul tuo groove minimal.'
      ],
      footer: 'FLOWPULSE PRO × TRAUMER · ESTRAZIONE VOCAL & COLLIMAZIONE'
    },
    s10: {
      pill: '09 · TESTA A TESTA OPERATIVO',
      titleA: 'FlowPulse Pro vs ',
      titleCyan: 'DAW Classiche',
      sub: 'Sintesi oggettiva dei vantaggi operativi rispetto ad Ableton Live, Logic Pro, Cubase e FL Studio (con piena compatibilità ibrida).',
      headers: ['Dimensione di Studio', 'DAW Classica (Ableton / Logic / FL)', '⚡ FlowPulse Pro DAW'],
      rows: [
        ['Da idea a struttura 192 bar', '✗ 6–14 ore di setup, loop e copia-incolla', '✓ Meno di 60 secondi con drammaturgia club reale', 'no'],
        ['Intelligenza di Groove & Mix', '✗ Zero comprensione conflitti & Call & Response', '✓ Oracle AI + Carving anti-mascheramento auto', 'no'],
        ['Modifiche mirate di sezione', '△ Manuali, lente, rischio rottura automazioni', '✓ Chirurgia In-Place (“rifai solo attacco al 4:10”)', 'mid'],
        ['Sampling Vocal & Web Cut', '✗ Software esterni, download, tagli e EQ manuali', '✓ Estrazione integrata al secondo + collimazione', 'no'],
        ['Cronologia Timbrica per Traccia', '✗ Undo lineare globale (perdi il lavoro dopo)', '✓ Neuroni di Stringa + Snapshot indipendenti', 'no'],
        ['Costi VST & Stabilità Grafica', '✗ 2.000€–5.000€ plugin terzi + picchi CPU', '✓ Engine Triple-Hybrid incluso + UI GPU 60 FPS', 'no'],
        ['Compatibilità Studio Esistente', '✓ Standard di settore (.als / WAV)', '✓ Importa .ALS Ableton + Stems 32/64-bit', 'ok'],
        ['Distribuzione & Monetizzazione', '✗ Nessuna (solo export file locale)', '✓ Ponte nativo FlowPulseM Web3 (0% Fee artisti)', 'no']
      ],
      banner: 'Conclusione Parte I: FlowPulse Pro non ti chiede di abbandonare Ableton o hardware — lo moltiplica per 10.',
      bannerNext: 'NEXT: WEB3 & CRYPTO →',
      footer: 'FLOWPULSE PRO × TRAUMER · FINE PARTE I (DAW)'
    },
    s11: {
      pill: 'PARTE II · SLIDE 11–15 · WEB & CRYPTO',
      titleA: 'Dallo Studio al Mondo: ',
      titleWeb3: 'FlowPulseM Web App',
      sub: 'Una volta creata la traccia nella DAW, FlowPulseM elimina gli intermediari Web2 e connette il DJ ai suoi fan, collezionisti e colleghi nel mondo.',
      w2Kicker: 'IL FALLIMENTO DEL WEB2 MUSICALE',
      w2Title: "L'80% del Valore Bruciato dagli Intermediari",
      w2Text: 'Piattaforme streaming e distributori pagano frazioni di centesimo, trattengono fino all’80% dei ricavi e nascondono il contatto diretto con chi compra i tuoi dischi.',
      w3Kicker: 'LA SOLUZIONE FLOWPULSEM (GIÀ LIVE ONLINE)',
      w3Title: 'Piattaforma Globale Web, iOS & Android',
      w3Text: 'Online ora su web-app-self-iota-54.vercel.app (Next.js + Supabase + Polygon Web3): un unico ecosistema dove produci, certifichi, pubblichi e incassi senza intermediari.',
      mods: [
        { icon: '🎛️', title: 'Studio & Mixer Cloud', text: 'Accesso browser /studio e /mixer per ascoltare, testare transizioni e caricare tracce ovunque.', route: '/studio · /mixer' },
        { icon: '📊', title: 'Dashboard DJ & Fan', text: 'Catalogo, vendite in tempo reale, wallet connesso e Top Supporters (Obsidian / Gold).', route: '/dashboard/dj' },
        { icon: '🔥', title: 'Flow Feed & Explore', text: 'Scoperta musicale senza algoritmi tossici, unreleased previews e profili verificati (/dj/traumer).', route: '/feed · /explore' },
        { icon: '🤝', title: 'Meet & Network Club', text: 'Connessione diretta tra DJ, promoter, producer e fan reali collegata agli eventi live.', route: '/meet · /artists' }
      ],
      footer: 'FLOWPULSEM WEB APP · https://web-app-self-iota-54.vercel.app'
    },
    s12: {
      pill: '12 · VENDITA CRYPTO & TOKENOMICS $FPM',
      titleA: 'Economia Crypto ',
      titleWeb3: '$FPM',
      titleB: ': 0% Commissioni a Chi Crea',
      sub: 'Un modello economico dalla parte dell’artista su Blockchain Polygon PoS tramite nodo Alchemy: veloce, ecologico e trasparente.',
      heroes: [
        { big: '0%', title: 'Commissioni ai Creatori', text: 'Chi produce musica trattiene il 100% netto. Zero tasse occulte sulle vendite.', tone: 'cyan' },
        { big: 'Polygon', title: 'Blockchain PoS + Alchemy', text: 'Conferme in 2 secondi e gas sotto 0,01€: ideale per vinili digitali e royalty live.', tone: 'violet' },
        { big: '5%', title: 'Scout Program a Vita', text: 'Chi porta nuovi talenti o etichette riceve il 5% a vita sui volumi generati.', tone: 'amber' }
      ],
      sKicker: 'COME SI SOSTIENE IL MERCATO',
      sTitle: 'Supply (Artisti) vs Demand (Mercato)',
      sList: [
        ['Creatori (Supply):', 'portano musica, dubplate, vinili NFT e valore culturale — pagano 0%.'],
        ['Investitori & Collezionisti (Demand):', 'sostengono l’infrastruttura tramite lo spread all’acquisto di $FPM.'],
        ['Liquidità Immediata:', 'niente attese di 6–12 mesi da distributori tradizionali.']
      ],
      aKicker: 'OPPORTUNITÀ "SECOND ZERO" PER AMBASSADOR',
      aTitle: 'Da Semplice Utente a Co-Protagonista',
      aText: 'I primissimi DJ Ambassador nella fase fondativa accedono a un’allocazione dedicata di $FPM a condizioni Ground Zero, crescendo insieme al valore globale della piattaforma.',
      footer: 'FLOWPULSEM WEB3 · TOKENOMICS & POLYGON ALCHEMY NODE'
    },
    s13: {
      pill: '13 · MONETIZZAZIONE PER GETTRAUM & TATUM',
      titleA: 'Marketplace Decentralizzato: ',
      titleWeb3: 'Dubplate, Vinili NFT & Stems',
      sub: 'Come un catalogo cult come gettraum o Tatum trasforma inediti, edizioni limitate e stems in asset certificati con royalty eterne.',
      cards: [
        { tag: 'LIMITED VINYL NFT', meta: '100 COPIE ON-CHAIN', title: 'Edizioni Numerate da Collezione', text: 'Lancia 50 o 100 copie numerate di un unreleased club (WAV 24-bit lossless + certificato on-chain). Scarso come il vinile, globale in 1 secondo.', tone: 'cyan' },
        { tag: 'STEMS MARKETPLACE', meta: 'AUTO-ROYALTY', title: 'Economia Decentralizzata Remix', text: 'Vendi i tuoi Stems separati (percussioni, bassline, dub chords): lo Smart Contract accredita royalty automatiche su ogni remix o rivendita.', tone: 'violet' },
        { tag: 'TOP SUPPORTERS', meta: 'OBSIDIAN / GOLD', title: 'Mecenatismo Diretto dei Fan', text: 'Griglia Top Supporters stile Bandcamp evoluto in Web3: i fan più fedeli finanziano le release e accedono in anteprima ai promo.', tone: 'amber' }
      ],
      flowKicker: 'FLUSSO SMART CONTRACT AUTOMATICO',
      flowTitle: '1 Clic dalla DAW al Wallet',
      flowText: 'Crei su FlowPulse Pro DAW → Esporti Master + Stems → Mint istantaneo su Polygon (Alchemy) → Vendita in $FPM sul Marketplace → Accredito immediato + royalty secondarie per sempre.',
      boxLines: [
        ['Primary Sale', '100% Artista'],
        ['Secondary Resale', 'Auto-Royalty'],
        ['Stem Remix Use', 'Split On-Chain']
      ],
      footer: 'FLOWPULSEM MARKETPLACE · /marketplace'
    },
    s14: {
      pill: '14 · TUTELA LEGALE, LIVE CLUB & DAO',
      titleA: 'Oltre la Crypto: ',
      titleCyan: 'Certificato SIAE',
      titleB: ', Proof of Dance & DAO',
      sub: 'Tre pilastri concreti che trasformano il Web3 in strumento reale per la carriera di un DJ internazionale e della sua community.',
      pillars: [
        {
          kicker: 'CAMERA DI COMPRAVENDITA · /compravendita',
          title: 'Mercato Secondario + Certificato SIAE PDF',
          text: 'Quando una traccia viene ceduta tra privati in $FPM, FlowPulseM trasferisce il token al wallet e genera in automatico il Certificato SIAE Nominale in PDF.',
          bullets: ['Tracciabilità legale del proprietario', 'Stop pirateria & dubplate leakati', 'Pronto per club, radio e licensing'],
          tag: 'PDF SIAE Automatico',
          tone: 'cyan'
        },
        {
          kicker: 'PROOF OF DANCE · /drops',
          title: 'Geo-Airdrop Esclusivi nei Club',
          text: 'Durante uno showcase gettraum al Rex Club, al Fabric o a Ibiza, chi è fisicamente sul dancefloor sblocca via GPS un Drop esclusivo (unreleased edit o badge).',
          bullets: ['Premia il pubblico vero in pista', 'Viralità organica ad ogni data', 'Collega il club fisico al tuo catalogo'],
          tag: 'GPS Club Drop · Live',
          tone: 'crimson'
        },
        {
          kicker: 'GOVERNANCE DAO · /governance',
          title: 'La Piattaforma Appartiene a Chi la Usa',
          text: 'Mettendo in stake $FPM si ottiene potere di voto (vFPM) per decidere attivamente il futuro della piattaforma e finanziare nuovi talenti:',
          bullets: ['Voto su proposte Treasury & fondi tour', 'Decisioni collettive sulle fee interne', 'Curatela di showcase e release condivise'],
          tag: 'Staking $FPM → vFPM',
          tone: 'amber'
        }
      ],
      footer: 'FLOWPULSEM · TUTELA, CLUB LIVE & GOVERNANCE'
    },
    s15: {
      pill: '15 · INVITO PERSONALE DEL FONDATORE',
      eyebrow: 'NESSUNA PROMESSA VUOTA · SOLO SUONO E RISULTATI',
      titleA: 'Romain, vogliamo vedere ',
      titleCyan: 'cosa dice la nostra DAW',
      titleB: ' sotto le tue mani.',
      sub: 'Il feedback di uno dei maestri mondiali del groove minimal vale più di mille campagne marketing. Ecco i 3 passi concreti:',
      steps: [
        { kicker: 'PASSO 01 · STUDIO TEST 1-ON-1', title: 'Stress-Test Live di FlowPulse Pro', text: 'Sessione privata di 30 minuti per mettere alla prova Oracle AI, micro-swing Rominimal, Neuroni di Stringa ed estrazione vocal web su una tua idea reale.', tone: 'cyan' },
        { kicker: 'PASSO 02 · DNA GETTRAUM', title: 'Calibrazione Personale .ALS', text: 'Importiamo un tuo progetto Ableton per testare come la DAW apprende il tuo timbro, velocizza i bozzetti in tour e dialoga col tuo setup hardware.', tone: 'amber' },
        { kicker: 'PASSO 03 · AMBASSADOR SEAT', title: 'Accesso Founding su FlowPulseM', text: 'Se il motore ti convince, ti riserviamo un posto Founding Ambassador (0% fee per sempre, spazio gettraum/Tatum e Proof of Dance nei club).', tone: 'violet' }
      ],
      ctaLabel: 'ESPLORA ORA LA PIATTAFORMA LIVE',
      tagline: 'Built for Producers. Powered by AI. Owned by Artists.',
      footer: 'GRAZIE ROMAIN · PRONTI PER IL TUO TEST IN STUDIO'
    }
  }
};
