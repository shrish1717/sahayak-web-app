window.SahayakOnboarding = {
  languages: [
    { code: 'en', label: 'English', sub: 'English' },
    { code: 'kn', label: 'ಕನ್ನಡ', sub: 'Kannada' },
    { code: 'hi', label: 'हिन्दी', sub: 'Hindi' },
    { code: 'mr', label: 'मराठी', sub: 'Marathi' },
    { code: 'bn', label: 'বাংলা', sub: 'Bengali' },
    { code: 'ta', label: 'தமிழ்', sub: 'Tamil' },
    { code: 'gu', label: 'ગુજરાતી', sub: 'Gujarati' }
  ],

  init() {
    this.bindTopBar();
    this.renderGate();
    if (window.SahayakState && !window.SahayakState.isFirstVisit()) {
      this.hideGate();
    } else {
      this.showGate();
    }
  },

  renderGate() {
    const gate = document.getElementById('screen-onboarding');
    if (!gate || !window.I18N_UI) return;

    const state = window.SahayakState;
    const dict = window.I18N_UI[state.lang] || window.I18N_UI.en;

    gate.innerHTML = `
      <h1>${dict.onboarding.title}</h1>
      <p>${dict.onboarding.subtitle}</p>

      <div class="lang-grid" role="group" aria-label="Select Language">
        ${this.languages.map((item) => `
          <button type="button" class="lang-card ${state.lang === item.code ? 'is-selected' : ''}" data-select-lang="${item.code}">
            <span style="font-size: 1.25rem; font-weight: 700;">${item.label}</span>
            <span style="font-size: 0.9rem; color: var(--text-secondary);">${item.sub}</span>
          </button>
        `).join('')}
      </div>

      <div class="toolbar-group" style="margin-bottom: 16px;">
        <strong>${dict.onboarding.fontSizeLabel}:</strong>
        ${['100', '115', '135'].map((scale) => `
          <button type="button" class="${state.fontScale === scale ? 'btn-primary' : ''}" data-select-scale="${scale}">
            ${scale === '100' ? 'A (100%)' : scale === '115' ? 'A+ (115%)' : 'A++ (135%)'}
          </button>
        `).join('')}
      </div>

      <div class="toolbar-group">
        <strong>${dict.onboarding.themeLabel}:</strong>
        <button type="button" class="${!state.highContrast ? 'btn-primary' : ''}" data-select-contrast="false">
          ${dict.onboarding.themeLight}
        </button>
        <button type="button" class="${state.highContrast ? 'btn-primary' : ''}" data-select-contrast="true">
          ${dict.onboarding.themeContrast}
        </button>
      </div>

      <div class="preview-box">
        <div style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 6px;">${dict.onboarding.previewLabel}</div>
        <div>${window.renderAnchoredText(dict.onboarding.previewText)}</div>
      </div>

      <button type="button" class="btn-primary" id="btn-start-sahayak" style="width: 100%; font-size: 1.15rem;">
        ${dict.onboarding.startBtn}
      </button>
    `;

    gate.querySelectorAll('[data-select-lang]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.SahayakState.saveState({ lang: btn.getAttribute('data-select-lang') });
        window.applyLanguage(window.SahayakState.lang);
        this.renderGate();
      });
    });

    gate.querySelectorAll('[data-select-scale]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.SahayakState.saveState({ fontScale: btn.getAttribute('data-select-scale') });
        this.renderGate();
      });
    });

    gate.querySelectorAll('[data-select-contrast]').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.SahayakState.saveState({ highContrast: btn.getAttribute('data-select-contrast') === 'true' });
        this.renderGate();
      });
    });

    const startBtn = document.getElementById('btn-start-sahayak');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        window.SahayakState.saveState({ lang: window.SahayakState.lang });
        window.applyLanguage(window.SahayakState.lang);
        this.hideGate();
        if (window.SahayakRouter && typeof window.SahayakRouter.goToHub === 'function') {
          window.SahayakRouter.goToHub();
        }
      });
    }
  },

  showGate() {
    const gate = document.getElementById('screen-onboarding');
    if (gate) gate.classList.remove('hidden');
  },

  hideGate() {
    const gate = document.getElementById('screen-onboarding');
    if (gate) gate.classList.add('hidden');
  },

  bindTopBar() {
    const bar = document.getElementById('top-accessibility-bar');
    if (!bar) return;

    bar.addEventListener('click', (e) => {
      const scaleBtn = e.target.closest('[data-font-scale]');
      if (scaleBtn) {
        window.SahayakState.saveState({ fontScale: scaleBtn.getAttribute('data-font-scale') });
      }

      if (e.target.closest('#btn-toggle-contrast')) {
        window.SahayakState.saveState({ highContrast: !window.SahayakState.highContrast });
      }

      if (e.target.closest('#btn-open-onboarding')) {
        this.renderGate();
        this.showGate();
      }
    });
  }
};