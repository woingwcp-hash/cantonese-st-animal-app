/* =========================================================================
   Local Custom Family Photo Story Cards (IndexedDB — 100% On-Device Privacy)
   Compresses uploaded/camera photos to 4:3 max 800x600 WebP/JPEG data URLs
   for real-life generalization inside Story4 ("時地人事故事屋").
   Photos are NEVER uploaded to any cloud server.
   ========================================================================= */

const DB_NAME = 'st-animal-custom-cards';
const STORE_NAME = 'cards';
const DB_VER = 1;

export function compressImageFile(file, maxW = 800, maxH = 600, quality = 0.80) {
  return new Promise((resolve, reject) => {
    if (!file) return reject(new Error('未揀選相片'));
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('讀取相片失敗'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('相片格式不支援'));
      img.onload = () => {
        const targetRatio = maxW / maxH;
        const iw = img.naturalWidth || img.width;
        const ih = img.naturalHeight || img.height;
        const curRatio = iw / Math.max(1, ih);
        let sx = 0, sy = 0, sw = iw, sh = ih;
        if (curRatio > targetRatio) {
          sw = Math.round(ih * targetRatio);
          sx = Math.round((iw - sw) / 2);
        } else if (curRatio < targetRatio) {
          sh = Math.round(iw / targetRatio);
          sy = Math.round((ih - sh) / 2);
        }
        const scale = Math.min(1, maxW / sw, maxH / sh);
        const dw = Math.max(1, Math.round(sw * scale));
        const dh = Math.max(1, Math.round(sh * scale));
        const canvas = document.createElement('canvas');
        canvas.width = dw;
        canvas.height = dh;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, sx, sy, sw, sh, 0, 0, dw, dh);
        let dataUrl = '';
        try {
          dataUrl = canvas.toDataURL('image/webp', quality);
          if (!dataUrl.startsWith('data:image/webp')) {
            dataUrl = canvas.toDataURL('image/jpeg', quality);
          }
        } catch {
          dataUrl = canvas.toDataURL('image/jpeg', quality);
        }
        resolve(dataUrl);
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

export const CUSTOM_CARDS = (() => {
  let cards = [];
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
            db.createObjectStore(STORE_NAME, { keyPath: 'id' });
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
    if (initialized) return getAll();
    initialized = true;
    const db = await openDb();
    if (!db) return [];
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE_NAME, 'readonly');
        const req = tx.objectStore(STORE_NAME).getAll();
        req.onsuccess = () => {
          cards = (Array.isArray(req.result) ? req.result : [])
            .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
          resolve(getAll());
        };
        req.onerror = () => resolve([]);
      } catch {
        resolve([]);
      }
    });
  }

  function getAll() {
    return cards.slice();
  }

  async function saveCard(card) {
    const id = card.id || `cc_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
    const record = {
      id,
      title: String(card.title || '').trim().slice(0, 40) || '我的故事相片',
      imgDataUrl: String(card.imgDataUrl || ''),
      when: String(card.when || '').trim().slice(0, 20),
      placeLabel: String(card.placeLabel || '').trim().slice(0, 24),
      whoName: String(card.whoName || '').trim().slice(0, 24),
      eventLabel: String(card.eventLabel || '').trim().slice(0, 40),
      sentence: String(card.sentence || '').trim().slice(0, 120),
      createdAt: card.createdAt || Date.now()
    };
    cards = [record, ...cards.filter((c) => c.id !== id)].slice(0, 30);
    const db = await openDb();
    if (db) {
      await new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).put(record);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch {
          resolve(false);
        }
      });
    }
    return record;
  }

  async function deleteCard(id) {
    cards = cards.filter((c) => c.id !== id);
    const db = await openDb();
    if (db) {
      await new Promise((resolve) => {
        try {
          const tx = db.transaction(STORE_NAME, 'readwrite');
          tx.objectStore(STORE_NAME).delete(id);
          tx.oncomplete = () => resolve(true);
          tx.onerror = () => resolve(false);
        } catch {
          resolve(false);
        }
      });
    }
    return true;
  }

  return {
    init,
    getAll,
    saveCard,
    deleteCard,
    compressImageFile
  };
})();
