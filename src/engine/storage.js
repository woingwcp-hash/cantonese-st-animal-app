/* =========================================================================
   In-Memory Defaults (Cloud sync via Firestore when signed in with Google)
   No login wall for young learners; unauthenticated play stays ephemeral
   in memory without falling back to localStorage.
   ========================================================================= */

export function defaultSettings() {
  return {
    level: 2, // 1 (2-3yo), 2 (3-4yo), 3 (4-6yo)
    svoStructure: 'svo', // 'sv' | 'svo' | 'go_place_act' | 's_desc' | 'when_svo' | 'spvo' | 'free'
    activeClassifiers: ['隻', '條', '個', '本', '杯'],
    activeWhTypes: ['who', 'what_doing', 'where', 'when', 'why', 'infer'],
    seqCategory: 'routine', // 'routine' | 'story'
    sequencingSteps: 3, // 2 | 3 | 4 | 5
    autoSpeak: false, // manual-first: only speak when user taps speaker button
    expressiveMode: false, // hide choices initially ("先講後睇")
    fadeColors: false, // generalization mode: hide Colourful Semantics colors
    kidFocusMode: true, // collapse adult toolbars and enlarge picture cards for toddlers
    emphasisMode: false, // slow and brighten key Cantonese words (量詞/連詞/否定詞)
    rate: 0.72, // slow: 0.72, normal: 0.92
    textMode: 'text', // 'none' | 'text' | 'jyutping'
    lowMotion: false,
    scoringBar: false,
    voiceURI: ''
  };
}

export function emptyStats() {
  return {
    svo:        { ind: 0, prompt: 0, retry: 0 },
    classifier: { ind: 0, prompt: 0, retry: 0 },
    wh:         { ind: 0, prompt: 0, retry: 0 },
    sequencing: { ind: 0, prompt: 0, retry: 0 },
    listen:     { ind: 0, prompt: 0, retry: 0 },
    story4:     { ind: 0, prompt: 0, retry: 0 },
    spotdiff:   { ind: 0, prompt: 0, retry: 0 },
    social:     { ind: 0, prompt: 0, retry: 0 },
    concept:    { ind: 0, prompt: 0, retry: 0 },
    giveput:    { ind: 0, prompt: 0, retry: 0 }
  };
}
