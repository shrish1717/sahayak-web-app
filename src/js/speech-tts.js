window.SahayakTTS = {
  localeMap: {
    en: 'en-IN',
    kn: 'kn-IN',
    hi: 'hi-IN',
    mr: 'mr-IN',
    bn: 'bn-IN',
    ta: 'ta-IN',
    gu: 'gu-IN'
  },

  cleanForSpeech(rawText) {
    return String(rawText || '')
      .replace(/\[\[(.*?)\]\]/g, '$1')
      .replace(/\s+/g, ' ')
      .trim();
  },

  clearNotice() {
    const existing = document.getElementById('sahayak-tts-notice');
    if (existing) existing.remove();
  },

  getVoice(locale) {
    if (!('speechSynthesis' in window)) return { voice: null, hasLocalMatch: false };
    const voices = window.speechSynthesis.getVoices();
    const langPrefix = locale.split('-')[0].toLowerCase();

    const exact =
      voices.find((v) => v.lang.toLowerCase() === locale.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix)) ||
      null;

    return { voice: exact, hasLocalMatch: Boolean(exact) };
  },

  showOfflineVoiceNotice(langCode) {
    this.clearNotice();
    const notice = document.createElement('div');
    notice.id = 'sahayak-tts-notice';
    notice.style.cssText =
      'margin: 10px 0; padding: 12px 16px; border-radius: 10px; background: #FEF3C7; color: #92400E; border: 1.5px solid #F59E0B; font-size: 0.95rem; font-weight: 600;';
    notice.textContent =
      `You are offline and your phone does not have a ${langCode.toUpperCase()} offline voice pack installed. Connect to the internet to hear audio, or follow the numbered steps below.`;

    const slot = document.getElementById('lesson-audio-slot');
    if (slot) slot.appendChild(notice);
  },

  stop() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    this.clearNotice();
    document.querySelectorAll('.step-card.is-speaking').forEach((el) => {
      el.classList.remove('is-speaking');
    });
  },

  speakText(text, langCode = 'en', onEndCallback) {
    if (!('speechSynthesis' in window)) return;
    this.stop();

    const locale = this.localeMap[langCode] || 'en-IN';
    const { voice, hasLocalMatch } = this.getVoice(locale);

    if (!navigator.onLine && !hasLocalMatch) {
      this.showOfflineVoiceNotice(langCode);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(this.cleanForSpeech(text));
    utterance.lang = locale;
    utterance.rate = 0.88;
    if (voice) utterance.voice = voice;
    if (typeof onEndCallback === 'function') utterance.onend = onEndCallback;

    window.speechSynthesis.speak(utterance);
  },

  speakSteps(stepElements, langCode = 'en') {
    if (!('speechSynthesis' in window) || !stepElements || !stepElements.length) return;
    this.stop();

    const locale = this.localeMap[langCode] || 'en-IN';
    const { voice, hasLocalMatch } = this.getVoice(locale);

    if (!navigator.onLine && !hasLocalMatch) {
      this.showOfflineVoiceNotice(langCode);
      return;
    }

    const items = Array.from(stepElements);
    let index = 0;

    const speakNext = () => {
      if (index >= items.length) {
        this.stop();
        return;
      }

      items.forEach((el) => el.classList.remove('is-speaking'));
      const currentEl = items[index];
      currentEl.classList.add('is-speaking');
      currentEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });

      const utterance = new SpeechSynthesisUtterance(this.cleanForSpeech(currentEl.textContent));
      utterance.lang = locale;
      utterance.rate = 0.88;
      if (voice) utterance.voice = voice;

      utterance.onend = () => {
        currentEl.classList.remove('is-speaking');
        index += 1;
        speakNext();
      };

      utterance.onerror = () => {
        this.stop();
        if (!navigator.onLine) this.showOfflineVoiceNotice(langCode);
      };

      window.speechSynthesis.speak(utterance);
    };

    speakNext();
  }
};

if ('speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}