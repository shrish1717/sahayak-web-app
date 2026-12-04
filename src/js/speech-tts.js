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

  getVoice(locale) {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    return (
      voices.find((v) => v.lang.toLowerCase() === locale.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(locale.split('-')[0])) ||
      voices.find((v) => v.lang.toLowerCase().includes('in')) ||
      null
    );
  },

  stop() {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    document.querySelectorAll('.step-card.is-speaking').forEach((el) => {
      el.classList.remove('is-speaking');
    });
  },

  speakText(text, langCode = 'en', onEndCallback) {
    if (!('speechSynthesis' in window)) return;
    this.stop();

    const locale = this.localeMap[langCode] || 'en-IN';
    const utterance = new SpeechSynthesisUtterance(this.cleanForSpeech(text));
    utterance.lang = locale;
    utterance.rate = 0.88;

    const voice = this.getVoice(locale);
    if (voice) utterance.voice = voice;
    if (typeof onEndCallback === 'function') utterance.onend = onEndCallback;

    window.speechSynthesis.speak(utterance);
  },

  speakSteps(stepElements, langCode = 'en') {
    if (!('speechSynthesis' in window) || !stepElements || !stepElements.length) return;
    this.stop();

    const locale = this.localeMap[langCode] || 'en-IN';
    const voice = this.getVoice(locale);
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

      utterance.onerror = () => this.stop();
      window.speechSynthesis.speak(utterance);
    };

    speakNext();
  }
};