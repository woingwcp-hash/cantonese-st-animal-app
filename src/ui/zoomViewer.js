/* =========================================================================
   Universal Interactive Zoom & Drag/Pinch Lightbox (v3.3 — iPad Friendly)
   Mounted directly onto #app outside render() churn so dragging, pinching,
   double-tapping, and wheel zooming stay silky-smooth at 60fps.
   ========================================================================= */

function esc(str) {
  return String(str == null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export const ZOOM_VIEWER = (() => {
  let overlay = null;
  let viewport = null;
  let target = null;
  let pctEl = null;

  let scale = 1;
  let panX = 0;
  let panY = 0;

  const pointers = new Map(); // pointerId -> { x, y }
  let dragStart = null; // { x, y, panX, panY }
  let pinchStart = null; // { dist, scale }
  let lastTapTime = 0;
  let keyHandler = null;

  function clampPan() {
    if (!viewport) return;
    const vw = viewport.clientWidth || 1;
    const vh = viewport.clientHeight || 1;
    const maxX = Math.max(0, (vw * (scale - 1)) / 2 + 40);
    const maxY = Math.max(0, (vh * (scale - 1)) / 2 + 40);
    panX = Math.min(maxX, Math.max(-maxX, panX));
    panY = Math.min(maxY, Math.max(-maxY, panY));
    if (scale <= 1.01) {
      panX = 0;
      panY = 0;
    }
  }

  function applyTransform(smooth = false) {
    if (!target) return;
    target.style.transition = smooth ? 'transform 0.18s cubic-bezier(0.22, 1, 0.36, 1)' : 'none';
    target.style.transform = `translate3d(${panX.toFixed(1)}px, ${panY.toFixed(1)}px, 0) scale(${scale.toFixed(3)})`;
    if (pctEl) pctEl.textContent = `${Math.round(scale * 100)}%`;
  }

  function setScale(nextScale, smooth = true) {
    scale = Math.min(4.0, Math.max(1.0, nextScale));
    clampPan();
    applyTransform(smooth);
  }

  function reset() {
    scale = 1;
    panX = 0;
    panY = 0;
    applyTransform(true);
  }

  function getPinchDistance() {
    const pts = Array.from(pointers.values());
    if (pts.length < 2) return 0;
    return Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y);
  }

  function close() {
    if (keyHandler) {
      window.removeEventListener('keydown', keyHandler);
      keyHandler = null;
    }
    pointers.clear();
    dragStart = null;
    pinchStart = null;
    if (overlay && overlay.parentNode) overlay.parentNode.removeChild(overlay);
    overlay = null;
    viewport = null;
    target = null;
    pctEl = null;
  }

  function onPointerDown(e) {
    if (!viewport) return;
    viewport.setPointerCapture?.(e.pointerId);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.size === 2) {
      pinchStart = { dist: Math.max(10, getPinchDistance()), scale };
      dragStart = null;
    } else if (pointers.size === 1) {
      const now = Date.now();
      if (now - lastTapTime < 280) {
        // Double-tap / double-click toggles 1x <-> 2.2x
        setScale(scale > 1.3 ? 1.0 : 2.2, true);
        lastTapTime = 0;
        dragStart = null;
        return;
      }
      lastTapTime = now;
      dragStart = { x: e.clientX, y: e.clientY, panX, panY };
    }
  }

  function onPointerMove(e) {
    if (!pointers.has(e.pointerId)) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointers.size >= 2 && pinchStart) {
      const d = getPinchDistance();
      if (d > 5) {
        scale = Math.min(4.0, Math.max(1.0, pinchStart.scale * (d / pinchStart.dist)));
        clampPan();
        applyTransform(false);
      }
    } else if (pointers.size === 1 && dragStart && scale > 1.01) {
      panX = dragStart.panX + (e.clientX - dragStart.x);
      panY = dragStart.panY + (e.clientY - dragStart.y);
      clampPan();
      applyTransform(false);
    }
  }

  function onPointerUp(e) {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinchStart = null;
    if (pointers.size === 1) {
      const remaining = Array.from(pointers.values())[0];
      dragStart = { x: remaining.x, y: remaining.y, panX, panY };
    } else {
      dragStart = null;
    }
  }

  function onWheel(e) {
    e.preventDefault();
    const delta = e.deltaY < 0 ? 0.25 : -0.25;
    setScale(scale + delta, false);
  }

  function open({ title = '放大細睇圖卡', src = '', stageHtml = '' } = {}) {
    close();
    const app = document.getElementById('app') || document.body;

    scale = 1;
    panX = 0;
    panY = 0;

    overlay = document.createElement('div');
    overlay.className = 'st-zoom-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', title);

    const innerMedia = src
      ? `<img src="${esc(src)}" alt="${esc(title)}" class="st-zoom-img" draggable="false" />`
      : `<div class="st-zoom-stage-clone">${stageHtml}</div>`;

    overlay.innerHTML = `
      <div class="st-zoom-top">
        <div class="st-zoom-title">${esc(title)}</div>
        <button type="button" class="st-btn !min-h-[42px] !px-4 !rounded-full !text-sm" data-zoom-cmd="close">✕ 關閉</button>
      </div>
      <div class="st-zoom-viewport" id="st-zoom-viewport">
        <div class="st-zoom-target" id="st-zoom-target">
          ${innerMedia}
        </div>
      </div>
      <div class="st-zoom-bar">
        <span class="st-zoom-hint hidden sm:inline">拖動移動・雙指縮放・雙擊放大</span>
        <div class="flex items-center gap-2">
          <button type="button" class="st-zoom-ctrl-btn" data-zoom-cmd="out" aria-label="縮小">➖</button>
          <span class="st-zoom-pct" id="st-zoom-pct">100%</span>
          <button type="button" class="st-zoom-ctrl-btn" data-zoom-cmd="in" aria-label="放大">➕</button>
          <button type="button" class="st-zoom-ctrl-btn !px-3.5" data-zoom-cmd="reset" aria-label="重設比例">↺ 重設</button>
        </div>
      </div>
    `;

    app.appendChild(overlay);
    viewport = overlay.querySelector('#st-zoom-viewport');
    target = overlay.querySelector('#st-zoom-target');
    pctEl = overlay.querySelector('#st-zoom-pct');

    viewport.addEventListener('pointerdown', onPointerDown);
    viewport.addEventListener('pointermove', onPointerMove);
    viewport.addEventListener('pointerup', onPointerUp);
    viewport.addEventListener('pointercancel', onPointerUp);
    viewport.addEventListener('wheel', onWheel, { passive: false });

    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) return close();
      const cmdBtn = e.target.closest('[data-zoom-cmd]');
      if (!cmdBtn) return;
      const cmd = cmdBtn.dataset.zoomCmd;
      if (cmd === 'close') close();
      else if (cmd === 'in') setScale(scale + 0.5, true);
      else if (cmd === 'out') setScale(scale - 0.5, true);
      else if (cmd === 'reset') reset();
    });

    keyHandler = (e) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', keyHandler);
    applyTransform(false);
  }

  return { open, close, isOpen: () => !!overlay };
})();
