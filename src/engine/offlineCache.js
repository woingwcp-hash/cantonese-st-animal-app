/* =========================================================================
   One-Tap Offline Full-Asset Precacher (PWA CacheStorage)
   Downloads all app illustrations in parallel batches of 6 so therapists
   can run 100% smoothly in classrooms without Wi-Fi.
   ========================================================================= */

import { ALL_ASSET_PATHS } from '../data/assetManifest.js';
import { ASSET_VERSION } from './art.js';

export const OFFLINE_CACHE_NAME = `hk-st-animal-v${ASSET_VERSION}`;

function toCacheUrl(relPath) {
  return relPath.includes('/assets/images/') ? `${relPath}?v=${ASSET_VERSION}` : relPath;
}

export async function getOfflineStatus() {
  const total = ALL_ASSET_PATHS.length;
  if (typeof window !== 'undefined' && window.__ST_INLINE_ASSETS) {
    return { done: total, total, pct: 100, ready: true, standalone: true };
  }
  if (typeof caches === 'undefined') {
    return { done: 0, total, pct: 0, ready: false, unsupported: true };
  }
  try {
    const cache = await caches.open(OFFLINE_CACHE_NAME);
    const keys = await cache.keys();
    const keySet = new Set(keys.map((req) => {
      try {
        const u = new URL(req.url);
        return `.${u.pathname}${u.search}`;
      } catch {
        return req.url;
      }
    }));
    let done = 0;
    for (const p of ALL_ASSET_PATHS) {
      if (keySet.has(toCacheUrl(p)) || keySet.has(p)) done += 1;
    }
    const pct = total ? Math.round((done / total) * 100) : 100;
    return { done, total, pct, ready: done >= total };
  } catch {
    return { done: 0, total, pct: 0, ready: false };
  }
}

export async function precacheAllAssets(onProgress) {
  const total = ALL_ASSET_PATHS.length;
  if (typeof window !== 'undefined' && window.__ST_INLINE_ASSETS) {
    const st = { done: total, total, pct: 100, ready: true, standalone: true };
    if (onProgress) onProgress(st);
    return st;
  }
  if (typeof caches === 'undefined') {
    const st = { done: 0, total, pct: 0, ready: false, unsupported: true };
    if (onProgress) onProgress(st);
    return st;
  }

  const cache = await caches.open(OFFLINE_CACHE_NAME);
  let done = 0;
  let failed = 0;
  const queue = ALL_ASSET_PATHS.slice();
  const report = () => {
    const pct = total ? Math.round((done / total) * 100) : 100;
    if (onProgress) onProgress({ done, total, pct, failed, ready: done >= total });
  };
  report();

  const concurrency = 6;
  const worker = async () => {
    while (queue.length) {
      const rel = queue.shift();
      const url = toCacheUrl(rel);
      try {
        const existing = await cache.match(url);
        if (!existing) {
          const res = await fetch(url, { cache: 'default' });
          if (res && res.ok) {
            await cache.put(url, res.clone());
          } else {
            failed += 1;
          }
        }
      } catch {
        failed += 1;
      }
      done += 1;
      if (done % 4 === 0 || done === total) report();
    }
  };

  await Promise.all(Array.from({ length: concurrency }, worker));
  const finalState = { done, total, pct: total ? Math.round((done / total) * 100) : 100, failed, ready: failed === 0 && done >= total };
  if (onProgress) onProgress(finalState);
  return finalState;
}
