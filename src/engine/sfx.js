/* =========================================================================
   Web Audio API Warm Marimba / Bubble / Munch / Fanfare Synthesizer
   ========================================================================= */

export const SFX = (() => {
  let ctx = null;
  function ensureCtx() {
    try {
      if (!ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
      }
      if (ctx.state === 'suspended') ctx.resume().catch(() => {});
      return ctx;
    } catch (e) {
      return null;
    }
  }
  function playTone(freq, dur = 0.14, type = 'triangle', gainVal = 0.14, delay = 0) {
    const c = ensureCtx();
    if (!c) return;
    const now = c.currentTime + delay;
    const osc = c.createOscillator();
    const gain = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(now);
    osc.stop(now + dur + 0.03);
  }
  return {
    unlockAudio() { ensureCtx(); },
    tap() { playTone(523.25, 0.09, 'sine', 0.11); },
    star(n) {
      const notes = [523.25, 587.33, 659.25, 783.99, 880.0];
      const base = notes[Math.min(Math.max(n - 1, 0), 4)];
      playTone(base, 0.18, 'triangle', 0.16, 0);
      playTone(base * 1.25, 0.22, 'sine', 0.12, 0.08);
    },
    success() {
      playTone(523.25, 0.13, 'triangle', 0.13, 0);
      playTone(659.25, 0.13, 'triangle', 0.13, 0.09);
      playTone(783.99, 0.22, 'triangle', 0.14, 0.18);
    },
    gentleRetry() {
      playTone(330, 0.15, 'sine', 0.09, 0);
      playTone(293.66, 0.18, 'sine', 0.08, 0.11);
    },
    rewardFanfare() {
      [523.25, 659.25, 783.99, 1046.5].forEach((f, i) => playTone(f, 0.28, 'triangle', 0.14, i * 0.11));
    },
    munch() {
      playTone(240, 0.07, 'square', 0.05, 0);
      playTone(300, 0.07, 'square', 0.05, 0.1);
      playTone(260, 0.08, 'square', 0.05, 0.2);
      playTone(660, 0.16, 'sine', 0.09, 0.3);
    },
    pop() {
      const c = ensureCtx();
      if (!c) return;
      const now = c.currentTime;
      const osc = c.createOscillator();
      const gain = c.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(380, now);
      osc.frequency.exponentialRampToValueAtTime(920, now + 0.08);
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
      osc.connect(gain);
      gain.connect(c.destination);
      osc.start(now);
      osc.stop(now + 0.1);
    },
    unlock() {
      playTone(587.33, 0.12, 'sine', 0.12, 0);
      playTone(880.0, 0.2, 'sine', 0.12, 0.08);
    }
  };
})();
