/* =========================================================================
   Local Custom Voice Studio Engine (IndexedDB — 100% On-Device Privacy)
   Allows parents / STs to record authentic Cantonese voice clips for common
   phrases or custom photo story cards. Recordings never leave the device.
   ========================================================================= */

const DB_NAME = 'st-animal-custom-voices';
const STORE_NAME = 'clips';
const DB_VER = 1;

export const PRESET_VOICE_PHRASES = [
  '你好呀！歡迎嚟到粵語動物說話樂園，一齊講廣東話啦！',
  '好叻呀！答啱晒！',
  '再試一次呀！你可以嘅！',
  '好眼力呀！搵到唔同喇！',
  '睇吓圖片，一齊拼一句完整嘅句子啦！',
  '先自己講一次，再撳下面掣！',
  '首先',
  '跟住',
  '最後',
  '係喇！一條香蕉！',
  '係喇！一個蘋果！',
  '唔係呢度喎，再聽多次指令呀！'
];

export function normalizePhraseKey(str) {
  return String(str || '').replace(/[！!。？?，,、\s｜|]/g, '').trim();
}

export const CUSTOM_VOICE = (() => {
  const memMap = new Map(); // normalizedKey -> { key, label, url, updatedAt }
  let dbPromise = null;
  let initialized = false;

  function openDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve) => {
      try {
        if (typeof indexedDB === 'undefined') return resolve(null);
        const req = indexedDB.open(DB_NAME, DB_VER);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE_NAME)) {
            db.createObjectStore(STORE_NAME, { keyPath: 'key' });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    return dbPromise;
  }

  async function init() {
    if (initialized) return listClips();
    initialized = true;
    const db = await openDb();
    if (!db) return [];
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const store = tx.objectStore(STORE_NAME);
        const req = store.getAll();
        req.onsuccess = () => {
          const rows = Array.isArray(req.result) ? req.result : [];
          rows.forEach((row) => {
            if (row && row.key && row.blob) {
              const prev = memMap.get(row.key);
              if (prev && prev.url) {
                try { URL.revokeObjectURL(prev.url); } catch {}
              }
              memMap.set(row.key, {
                key: row.key,
                label: row.label || row.key,
                url: URL.createObjectURL(row.blob),
                updatedAt: row.updatedAt || Date.now()
              });
            }
          });
          resolve(listClips());
        };
        req.onerror = () => resolve([]);
      } catch {
        resolve([]);
      }
    });
  }

  function getUrl(text) {
    const key = normalizePhraseKey(text);
    if (!key) return '';
    const entry = memMap.get(key);
    return entry ? entry.url : '';
  }

  async function saveClip(label, blob) {
    const cleanLabel = String(label || '').trim().slice(0, 120);
    const key = normalizePhraseKey(cleanLabel);
    if (!key || !blob) return null;
    const updatedAt = Date.now();
    const prev = memMap.get(key);
    if (prev && prev.url) {
      try { URL.revokeObjectURL(prev.url); } catch {}
    }
    const url = URL.createObjectURL(blob);
    memMap.set(key, { key, label: cleanLabel, url, updatedAt });

    const db = await openDb();
    if (db) {
      await new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).put({ key, label: cleanLabel, blob, updatedAt });
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch {
          resolve(false);
        }
      });
    }
    return { key, label: cleanLabel, url, updatedAt };
  }

  async function deleteClip(keyOrLabel) {
    const key = normalizePhraseKey(keyOrLabel);
    const prev = memMap.get(key);
    if (prev && prev.url) {
      try { URL.revokeObjectURL(prev.url); } catch {}
    }
    memMap.delete(key);
    const db = await openDb();
    if (db) {
      await new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).delete(key);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch {
          resolve(false);
        }
      });
    }
    return true;
  }

  async function clearAll() {
    memMap.forEach((entry) => {
      if (entry.url) {
        try { URL.revokeObjectURL(entry.url); } catch {}
      }
    });
    memMap.clear();
    const db = await openDb();
    if (db) {
      await new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).clear();
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch {
          resolve(false);
        }
      });
    }
    return true;
  }

  function listClips() {
    return Array.from(memMap.values()).sort((a, b) => b.updatedAt - a.updatedAt);
  }

  return {
    init,
    getUrl,
    saveClip,
    deleteClip,
    clearAll,
    listClips,
    count: () => memMap.size
  };
})();
