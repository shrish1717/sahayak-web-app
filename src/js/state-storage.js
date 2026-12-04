window.SahayakState = {
  lang: 'en',
  fontScale: '100',
  highContrast: false,
  completedLessons: [],

  loadState() {
    this.lang = localStorage.getItem('sahayak_lang') || 'en';
    this.fontScale = localStorage.getItem('sahayak_fontScale') || '100';
    this.highContrast = localStorage.getItem('sahayak_contrast') === 'true';
    try {
      this.completedLessons = JSON.parse(localStorage.getItem('sahayak_completed')) || [];
    } catch {
      this.completedLessons = [];
    }
    this.applyDocumentAttributes();
  },

  saveState(updates = {}) {
    Object.assign(this, updates);
    localStorage.setItem('sahayak_lang', this.lang);
    localStorage.setItem('sahayak_fontScale', this.fontScale);
    localStorage.setItem('sahayak_contrast', String(this.highContrast));
    localStorage.setItem('sahayak_completed', JSON.stringify(this.completedLessons));
    this.applyDocumentAttributes();
  },

  isFirstVisit() {
    return !localStorage.getItem('sahayak_lang');
  },

  applyDocumentAttributes() {
    const html = document.documentElement;
    html.lang = this.lang;
    html.setAttribute('data-font-scale', this.fontScale);
    html.setAttribute('data-theme', this.highContrast ? 'high-contrast' : 'warm-paper');
  }
};

window.SahayakState.loadState();