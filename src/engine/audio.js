/* =========================================================================
   Hong Kong Cantonese Speech Engine (Web Speech API, zh-HK priority)
   ========================================================================= */

export const AUDIO = (() => {
  let voices = [];
  let selectedVoiceURI = '';
  let sequenceTimers = [];
  let sequenceToken = 0;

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

  function clearSeq() {
    sequenceToken += 1;
    sequenceTimers.forEach((id) => clearTimeout(id));
    sequenceTimers = [];
  }

  function cancel() {
    clearSeq();
    try {
      if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    } catch (e) {}
  }

  function getChosenVoice() {
    return voices.find((v) => v.voiceURI === selectedVoiceURI) || null;
  }

  function speak(text, rate = 0.85, onEnd) {
    try {
      if (!('speechSynthesis' in window)) {
        if (onEnd) setTimeout(onEnd, 350);
        return;
      }
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const v = getChosenVoice();
      u.lang = v && v.lang ? v.lang : 'zh-HK';
      if (v) u.voice = v;
      u.rate = rate;
      u.pitch = 1.04;
      let finished = false;
      const done = () => {
        if (!finished) {
          finished = true;
          if (onEnd) onEnd();
        }
      };
      u.onend = done;
      u.onerror = done;
      window.speechSynthesis.speak(u);
      setTimeout(done, Math.max(950, text.length * 420 + 600));
    } catch (e) {
      if (onEnd) setTimeout(onEnd, 300);
    }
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
        speak(word, rate, advance);
        const safety = setTimeout(advance, Math.max(720, word.length * 380 + 300));
        sequenceTimers.push(safety);
      } else {
        onHighlightIndex(-1);
        if (readFullAfter && fullText) {
          const t2 = setTimeout(() => {
            if (myToken !== sequenceToken) return;
            speak(fullText, rate, () => {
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
    hasCantoneseVoice: () => voices.some(isCantoneseVoice),
    getSelectedVoiceName: () => {
      const v = getChosenVoice();
      return v ? `${v.name} (${v.lang})` : '系統預設 (zh-HK)';
    },
    speak,
    speakSentenceSequence,
    cancel
  };
})();
