/* =========================================================================
   Voice Self-Recording & Playback Engine (MediaRecorder API)
   Zero-error graceful degradation when mic permission is denied or unavailable.
   Always resets cleanly on round change so old audio never leaks.
   ========================================================================= */

export const RECORDER = (() => {
  let mediaRecorder = null;
  let stream = null;
  let chunks = [];
  let blobUrl = '';
  let audioEl = null;
  let autoStopTimer = null;
  let status = 'idle'; // 'idle' | 'recording' | 'ready' | 'playing' | 'denied'
  let onStatusCb = null;

  function setStatus(next) {
    status = next;
    if (typeof onStatusCb === 'function') onStatusCb(status);
  }

  function releaseStream() {
    if (stream) {
      stream.getTracks().forEach((t) => {
        try { t.stop(); } catch {}
      });
      stream = null;
    }
  }

  function stopPlayback() {
    if (audioEl) {
      try { audioEl.pause(); audioEl.currentTime = 0; } catch {}
      audioEl = null;
    }
  }

  function isSupported() {
    return typeof window !== 'undefined' &&
      Boolean(navigator.mediaDevices && navigator.mediaDevices.getUserMedia) &&
      typeof MediaRecorder !== 'undefined';
  }

  async function start(cb) {
    onStatusCb = cb || onStatusCb;
    if (!isSupported()) {
      setStatus('denied');
      return;
    }
    stopPlayback();
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      stop();
      return;
    }
    try {
      if (blobUrl) {
        URL.revokeObjectURL(blobUrl);
        blobUrl = '';
      }
      chunks = [];
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };
      mediaRecorder.onstop = () => {
        if (autoStopTimer) { clearTimeout(autoStopTimer); autoStopTimer = null; }
        releaseStream();
        if (chunks.length) {
          const mime = mediaRecorder && mediaRecorder.mimeType ? mediaRecorder.mimeType : 'audio/webm';
          const blob = new Blob(chunks, { type: mime });
          blobUrl = URL.createObjectURL(blob);
          setStatus('ready');
        } else {
          setStatus('idle');
        }
        mediaRecorder = null;
      };
      mediaRecorder.onerror = () => {
        if (autoStopTimer) { clearTimeout(autoStopTimer); autoStopTimer = null; }
        releaseStream();
        mediaRecorder = null;
        setStatus('denied');
      };
      mediaRecorder.start();
      setStatus('recording');
      autoStopTimer = setTimeout(() => {
        stop();
      }, 12000);
    } catch {
      releaseStream();
      mediaRecorder = null;
      setStatus('denied');
    }
  }

  function stop() {
    if (autoStopTimer) { clearTimeout(autoStopTimer); autoStopTimer = null; }
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      try { mediaRecorder.stop(); } catch { releaseStream(); setStatus('idle'); }
    } else {
      releaseStream();
    }
  }

  function play(cb) {
    onStatusCb = cb || onStatusCb;
    if (!blobUrl) return;
    stopPlayback();
    try {
      audioEl = new Audio(blobUrl);
      audioEl.onended = () => {
        audioEl = null;
        setStatus('ready');
      };
      audioEl.onerror = () => {
        audioEl = null;
        setStatus('ready');
      };
      setStatus('playing');
      audioEl.play().catch(() => {
        audioEl = null;
        setStatus('ready');
      });
    } catch {
      setStatus('ready');
    }
  }

  function reset() {
    if (autoStopTimer) { clearTimeout(autoStopTimer); autoStopTimer = null; }
    stopPlayback();
    if (mediaRecorder && mediaRecorder.state === 'recording') {
      try {
        mediaRecorder.onstop = null;
        mediaRecorder.stop();
      } catch {}
    }
    mediaRecorder = null;
    releaseStream();
    chunks = [];
    if (blobUrl) {
      try { URL.revokeObjectURL(blobUrl); } catch {}
      blobUrl = '';
    }
    status = 'idle';
  }

  return {
    isSupported,
    getStatus: () => status,
    hasRecording: () => Boolean(blobUrl),
    start,
    stop,
    play,
    reset
  };
})();
