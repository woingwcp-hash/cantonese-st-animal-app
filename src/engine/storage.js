/* =========================================================================
   Safe localStorage Persistence for Settings, Stars & 4-Module Stats
   ========================================================================= */

const STORAGE_KEY = 'hk_st_animal_paradise_v2';

export function defaultSettings() {
  return {
    level: 2, // 1 (2-3yo), 2 (3-4yo), 3 (4-6yo)
    svoStructure: 'svo', // 'sv' | 'svo' | 'spvo' | 'free'
    activeClassifiers: ['隻', '條', '個', '本', '杯'],
    activeWhTypes: ['who', 'what_doing', 'where'],
    sequencingSteps: 3, // 2 | 3 | 4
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
    sequencing: { ind: 0, prompt: 0, retry: 0 }
  };
}

export function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw);
  } catch (e) {
    return null;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      settings: state.settings,
      stars: state.stars,
      stats: state.stats
    }));
  } catch (e) {}
}
