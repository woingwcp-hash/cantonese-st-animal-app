/* =========================================================================
   Hong Kong Cantonese Speech Engine (Web Speech API, zh-HK priority)
   ========================================================================= */

export const AUDIO = (() => {
  let voices = [];
  let selectedVoiceURI = '';
  let sequenceTimers = [];
  let sequenceToken = 0;
  let customVoiceResolver = null;
  let customAudioEl = null;

  function isCantoneseVoice(v) {
    return /zh[-_]hk|yue/i.test(v.lang || '') ||
      /cantonese|粵語|hong kong|sinji|hiugaai|hiumaan|wanlung/i.test(v.name || '');
  }

  function loadVoices() {
    try {
      if (!('speechSynthesis' in window)) return;
      const all = window.speechSynthesis.getVoices() || [];
      if (all.length) {
        voices = all;
        if (!selectedVoiceURI || !voices.some((v) => v.voiceURI === selectedVoiceURI)) {
          const hk = voices.find(isCantoneseVoice);
          const tw = voices.find((v) => /zh[-_]tw/i.test(v.lang || ''));
          const zh = voices.find((v) => /zh/i.test(v.lang || ''));
          selectedVoiceURI = (hk || tw || zh || voices[0]).voiceURI;
        }
      }
    } catch (e) {}
  }

  let rawFallbackTimer = null;

  function clearRawFallback() {
    if (rawFallbackTimer) {
      clearTimeout(rawFallbackTimer);
      rawFallbackTimer = null;
    }
  }

  function stopCustomAudio() {
    if (customAudioEl) {
      try { customAudioEl.pause(); customAudioEl.currentTime = 0; } catch {}
      customAudioEl = null;
    }
  }

  function clearSeq() {
    sequenceToken += 1;
    sequenceTimers.forEach((id) => clearTimeout(id));
    sequenceTimers = [];
  }

  function cancel() {
    clearSeq();
    clearRawFallback();
    stopCustomAudio();
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch (e) {}
  }

  function getChosenVoice() {
    return voices.find((v) => v.voiceURI === selectedVoiceURI) || null;
  }

  function speakRaw(text, rate = 0.85, pitch = 1.04, onEnd) {
    clearRawFallback();
    try {
      if (!('speechSynthesis' in window)) {
        if (onEnd) rawFallbackTimer = setTimeout(onEnd, 350);
        return;
      }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const v = getChosenVoice();
      u.lang = v && v.lang ? v.lang : 'zh-HK';
      if (v) u.voice = v;
      u.rate = rate;
      u.pitch = pitch;
      let finished = false;
      const done = () => {
        if (!finished) {
          finished = true;
          clearRawFallback();
          if (onEnd) onEnd();
        }
      };
      u.onend = done;
      u.onerror = done;
      window.speechSynthesis.speak(u);
      rawFallbackTimer = setTimeout(done, Math.max(950, text.length * 420 + 600));
    } catch (e) {
      if (onEnd) rawFallbackTimer = setTimeout(onEnd, 300);
    }
  }

  function speakSingle(text, rate = 0.85, onEnd) {
    stopCustomAudio();
    clearRawFallback();
    try {
      if (typeof customVoiceResolver === 'function') {
        const customUrl = customVoiceResolver(text);
        if (customUrl) {
          try {
            if ('speechSynthesis' in window) window.speechSynthesis.cancel();
          } catch {}
          let finished = false;
          const done = () => {
            if (!finished) {
              finished = true;
              customAudioEl = null;
              if (onEnd) onEnd();
            }
          };
          customAudioEl = new Audio(customUrl);
          customAudioEl.onended = done;
          customAudioEl.onerror = done;
          customAudioEl.play().catch(() => {
            speakRaw(text, rate, 1.04, onEnd);
          });
          return;
        }
      }
    } catch {}
    speakRaw(text, rate, 1.04, onEnd);
  }

  function speak(text, rate = 0.85, onEnd) {
    clearSeq();
    speakSingle(text, rate, onEnd);
  }

  /* Speak segments slowing and brightening emphasized target keywords (量詞／連詞／否定詞) */
  function speakWithEmphasis(segments, rate = 0.72, onEnd) {
    cancel();
    const list = (segments || []).filter((s) => s && s.text);
    if (!list.length) {
      if (onEnd) onEnd();
      return;
    }
    const myToken = sequenceToken;
    let idx = 0;

    function next() {
      if (myToken !== sequenceToken) return;
      if (idx >= list.length) {
        if (onEnd) onEnd();
        return;
      }
      const seg = list[idx];
      idx += 1;
      const isEmph = Boolean(seg.emphasis);
      const segRate = isEmph ? Math.max(0.55, rate - 0.14) : rate;
      const segPitch = isEmph ? 1.12 : 1.02;
      const leadMs = isEmph ? 180 : 0;
      const tailMs = seg.pauseMs != null ? seg.pauseMs : (isEmph ? 220 : 60);

      let advanced = false;
      const advance = () => {
        if (advanced || myToken !== sequenceToken) return;
        advanced = true;
        const t = setTimeout(next, tailMs);
        sequenceTimers.push(t);
      };
      const go = () => {
        if (myToken !== sequenceToken) return;
        speakRaw(seg.text, segRate, segPitch, advance);
        const safety = setTimeout(advance, Math.max(680, seg.text.length * 460 + 320));
        sequenceTimers.push(safety);
      };
      if (leadMs > 0) {
        const lt = setTimeout(go, leadMs);
        sequenceTimers.push(lt);
      } else {
        go();
      }
    }
    next();
  }

  /* Sequential highlighter + narration with safety fallback timers */
  function speakSentenceSequence(chunks, fullText, rate, onHighlightIndex, onComplete, readFullAfter = true) {
    cancel();
    const myToken = sequenceToken;
    let idx = 0;

    function next() {
      if (myToken !== sequenceToken) return;
      if (idx < chunks.length) {
        onHighlightIndex(idx);
        const word = chunks[idx];
        idx += 1;
        let advanced = false;
        const advance = () => {
          if (advanced || myToken !== sequenceToken) return;
          advanced = true;
          const t = setTimeout(next, 160);
          sequenceTimers.push(t);
        };
        speakSingle(word, rate, advance);
        const safety = setTimeout(advance, Math.max(720, word.length * 380 + 300));
        sequenceTimers.push(safety);
      } else {
        onHighlightIndex(-1);
        if (readFullAfter && fullText) {
          const t2 = setTimeout(() => {
            if (myToken !== sequenceToken) return;
            speakSingle(fullText, rate, () => {
              if (myToken === sequenceToken && onComplete) onComplete();
            });
          }, 180);
          sequenceTimers.push(t2);
        } else if (onComplete) {
          onComplete();
        }
      }
    }
    next();
  }

  loadVoices();
  try {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.onvoiceschanged = () => {
        loadVoices();
        if (typeof window.__onStVoicesUpdated === 'function') window.__onStVoicesUpdated();
      };
    }
  } catch (e) {}
  setTimeout(loadVoices, 300);

  return {
    loadVoices,
    getVoices: () => voices.slice(),
    getSelectedURI: () => selectedVoiceURI,
    setSelectedURI: (uri) => { selectedVoiceURI = uri; },
    setCustomVoiceResolver: (fn) => { customVoiceResolver = fn; },
    hasCantoneseVoice: () => voices.some(isCantoneseVoice),
    getSelectedVoiceName: () => {
      const v = getChosenVoice();
      return v ? `${v.name} (${v.lang})` : '系統預設 (zh-HK)';
    },
    speak,
    speakWithEmphasis,
    speakSentenceSequence,
    cancel
  };
})();
