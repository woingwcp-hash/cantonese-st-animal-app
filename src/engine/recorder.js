/* =========================================================================
   Voice Self-Recording & Playback Engine (MediaRecorder API)
   Zero-error graceful degradation when mic permission is denied or unavailable.
   Always resets cleanly on round change so old audio never leaks.
   ========================================================================= */

export const RECORDER = (() => {
  let mediaRecorder = null;
  let stream = null;
  let chunks = [];
  let lastBlob = null;
  let blobUrl = '';
  let audioEl = null;
  let autoStopTimer = null;
  let audioCtx = null;
  let analyser = null;
  let meterRaf = null;
  let lastMeterTick = 0;
  let onLevelCb = null;
  let status = 'idle'; // 'idle' | 'recording' | 'ready' | 'playing' | 'denied'
  let onStatusCb = null;

  function setStatus(next) {
    status = next;
    if (typeof onStatusCb === 'function') onStatusCb(status);
  }

  function stopMeter() {
    if (meterRaf) {
      try { cancelAnimationFrame(meterRaf); } catch {}
      meterRaf = null;
    }
    if (audioCtx) {
      try { audioCtx.close(); } catch {}
      audioCtx = null;
    }
    analyser = null;
    if (typeof onLevelCb === 'function') {
      try { onLevelCb(0); } catch {}
    }
    onLevelCb = null;
  }

  function startMeter(activeStream, levelCb) {
    stopMeter();
    onLevelCb = typeof levelCb === 'function' ? levelCb : null;
    if (!onLevelCb) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
      const src = audioCtx.createMediaStreamSource(activeStream);
      analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      src.connect(analyser);
      const buf = new Uint8Array(analyser.fftSize);
      const tick = (now) => {
        if (!analyser || !audioCtx) return;
        if (now - lastMeterTick >= 55) {
          lastMeterTick = now;
          analyser.getByteTimeDomainData(buf);
          let sum = 0;
          for (let i = 0; i < buf.length; i++) {
            const v = (buf[i] - 128) / 128;
            sum += v * v;
          }
          const rms = Math.sqrt(sum / buf.length);
          const norm = Math.min(1, Math.max(0, rms * 4.5));
          if (typeof onLevelCb === 'function') onLevelCb(norm);
        }
        meterRaf = requestAnimationFrame(tick);
      };
      meterRaf = requestAnimationFrame(tick);
    } catch {
      stopMeter();
    }
  }

  function releaseStream() {
    stopMeter();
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

  async function start(cb, onLevel, maxMs = 12000) {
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
      lastBlob = null;
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      startMeter(stream, onLevel);
      mediaRecorder = new MediaRecorder(stream);
      mediaRecorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };
      mediaRecorder.onstop = () => {
        if (autoStopTimer) { clearTimeout(autoStopTimer); autoStopTimer = null; }
        releaseStream();
        if (chunks.length) {
          const mime = mediaRecorder && mediaRecorder.mimeType ? mediaRecorder.mimeType : 'audio/webm';
          lastBlob = new Blob(chunks, { type: mime });
          blobUrl = URL.createObjectURL(lastBlob);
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
      }, maxMs);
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
    lastBlob = null;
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
    getLastBlob: () => lastBlob,
    start,
    stop,
    play,
    reset
  };
})();
