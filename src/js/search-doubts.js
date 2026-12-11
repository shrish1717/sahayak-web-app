/* Member 2 — Voice & Keyword Lesson Search (Calm, Minimal Voice Status) */
(function (global) {
  'use strict';

  const SYNONYM_MAP = {
    number: ['contact', 'save', 'dial', 'phone', 'call', 'mobile'],
    contact: ['number', 'save', 'phone', 'name', 'dial'],
    torch: ['flashlight', 'light', 'dark'],
    flashlight: ['torch', 'light'],
    wifi: ['internet', 'network', 'hotspot', 'data'],
    hotspot: ['wifi', 'internet', 'share', 'tethering'],
    delete: ['remove', 'uninstall', 'mistake', 'everyone', 'erase'],
    uninstall: ['remove', 'delete', 'app', 'space'],
    install: ['download', 'play store', 'app'],
    lock: ['pin', 'password', 'fingerprint', 'security'],
    scam: ['fraud', 'fake', 'otp', 'spam', 'block', 'upi'],
    upi: ['pay', 'qr', 'bank', 'balance', 'pin', 'money'],
    whatsapp: ['message', 'status', 'group', 'video', 'voice', 'document', 'pdf'],
    language: ['hindi', 'kannada', 'marathi', 'bengali', 'tamil', 'gujarati', 'keypad', 'keyboard']
  };

  function expandTokens(query) {
    const rawWords = String(query || '')
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\s]/gu, ' ')
      .split(/\s+/)
      .filter((w) => w.length > 1);

    const expanded = new Set(rawWords);
    rawWords.forEach((word) => {
      if (SYNONYM_MAP[word]) {
        SYNONYM_MAP[word].forEach((syn) => expanded.add(syn));
      }
    });
    return { rawWords, allTokens: Array.from(expanded) };
  }

  function getLocalizedText(val, lang) {
    if (!val) return '';
    if (typeof val === 'string') return val;
    if (typeof val === 'object') {
      return val[lang] || val.en || Object.values(val)[0] || '';
    }
    return String(val);
  }

  function stripBrackets(text) {
    return String(text || '').replace(/\[\[([^\]]+)\]\]/g, '$1');
  }

  function createSearchController(options = {}) {
    const getLang = typeof options.getLang === 'function' ? options.getLang : () => 'en';
    const onOpenLesson = typeof options.onOpenLesson === 'function' ? options.onOpenLesson : () => {};

    const inputEl =
      document.getElementById('search-input') ||
      document.querySelector('input[type="search"], input[placeholder*="search" i], input[placeholder*="problem" i]');

    const searchSection = inputEl ? inputEl.closest('section, .search-box, .search-bar, div') : document.body;

    const allButtons = searchSection ? Array.from(searchSection.querySelectorAll('button')) : [];
    const voiceBtn =
      document.getElementById('voice-search-btn') ||
      allButtons.find((b) => /voice|speak|mic/i.test(b.textContent || b.id));

    let clearBtn =
      document.getElementById('search-clear-btn') ||
      allButtons.find((b) => /clear/i.test(b.textContent || b.id));

    if (!clearBtn && inputEl && inputEl.parentElement) {
      clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.id = 'search-clear-btn';
      clearBtn.textContent = 'Clear';
      clearBtn.style.cssText = 'min-height:48px; padding:10px 16px; border-radius:10px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#1C1917; font-weight:700; cursor:pointer;';
      inputEl.insertAdjacentElement('afterend', clearBtn);
    }

    // Small, subtle, unhighlighted reminder line
    let heardStatusEl = document.getElementById('voice-heard-status');
    if (!heardStatusEl && searchSection) {
      heardStatusEl = document.createElement('p');
      heardStatusEl.id = 'voice-heard-status';
      heardStatusEl.setAttribute('aria-live', 'polite');
      heardStatusEl.style.cssText = 'margin:6px 0 0; font-size:0.9rem; font-weight:500; color:#57534E; background:none; border:none; padding:0;';
      searchSection.appendChild(heardStatusEl);
    }

    ['doubts-results', 'common-doubts-section', 'doubts-hub'].forEach((oldId) => {
      const el = document.getElementById(oldId);
      if (el) el.style.display = 'none';
    });

    let resultsContainer = document.getElementById('sahayak-lesson-search-results');
    if (!resultsContainer && searchSection) {
      resultsContainer = document.createElement('div');
      resultsContainer.id = 'sahayak-lesson-search-results';
      searchSection.appendChild(resultsContainer);
    }

    function searchMatchingLessons(query) {
      const trimmed = String(query || '').trim();
      if (!trimmed) return [];

      const lang = getLang();
      const catalog = (global.App && typeof global.App.getCatalog === 'function')
        ? global.App.getCatalog()
        : [];

      const { rawWords, allTokens } = expandTokens(trimmed);
      const matches = [];

      catalog.forEach((cat) => {
        const catTitle = stripBrackets(getLocalizedText(cat.title, lang));
        (cat.lessons || []).forEach((lesson) => {
          const titleCurrent = stripBrackets(getLocalizedText(lesson.title, lang));
          const titleEn = stripBrackets(getLocalizedText(lesson.title, 'en'));
          const descEn = stripBrackets(getLocalizedText(lesson.summary || '', 'en'));
          const haystack = `${titleCurrent} ${titleEn} ${catTitle} ${descEn}`.toLowerCase();

          let score = 0;
          rawWords.forEach((w) => {
            if (titleCurrent.toLowerCase().includes(w) || titleEn.toLowerCase().includes(w)) score += 5;
            else if (haystack.includes(w)) score += 2;
          });
          allTokens.forEach((tok) => {
            if (haystack.includes(tok)) score += 1;
          });

          if (score > 0) {
            matches.push({
              score,
              categoryId: cat.id,
              categoryTitle: catTitle,
              lessonId: lesson.id,
              lessonTitle: titleCurrent
            });
          }
        });
      });

      return matches.sort((a, b) => b.score - a.score).slice(0, 8);
    }

    function renderResults(query) {
      if (!resultsContainer) return;
      const trimmed = String(query || '').trim();

      if (!trimmed) {
        resultsContainer.innerHTML = '';
        return;
      }

      const matches = searchMatchingLessons(trimmed);

      if (matches.length === 0) {
        resultsContainer.innerHTML = `
          <div style="margin-top:12px; padding:14px 16px; border:1.5px solid #D6D3D1; border-radius:12px; background:#FFFFFF;">
            <p style="margin:0; font-size:1rem; font-weight:600; color:#44403C;">
              No exact lesson found for "<strong>${trimmed.replace(/</g, '<')}</strong>". Try words like <em>contact, Wi-Fi, torch, lock, WhatsApp,</em> or <em>UPI</em>.
            </p>
          </div>
        `;
        return;
      }

      resultsContainer.innerHTML = `
        <div style="margin-top:14px; padding:16px; border:2px solid #93C5FD; border-radius:16px; background:#EFF6FF;">
          <div style="font-size:0.95rem; font-weight:700; color:#1E3A8A; margin-bottom:10px;">
            Tap a matching lesson to open it (${matches.length} found):
          </div>
          <div style="display:flex; flex-direction:column; gap:10px;">
            ${matches
              .map(
                (item) => `
              <button
                type="button"
                class="lesson-card lesson-row"
                data-search-cat="${item.categoryId}"
                data-search-lesson="${item.lessonId}"
                style="display:flex; align-items:center; justify-content:space-between; gap:12px; width:100%; min-height:56px; padding:12px 16px; background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:12px; text-align:left; cursor:pointer;"
              >
                <span style="display:flex; flex-direction:column; gap:3px;">
                  <span style="font-size:0.82rem; font-weight:700; color:#1E40AF;">${item.categoryTitle}</span>
                  <span style="font-size:1.08rem; font-weight:700; color:#1C1917;">${item.lessonTitle}</span>
                </span>
                <span style="background:#1E40AF; color:#FFFFFF; padding:8px 14px; border-radius:10px; font-size:0.92rem; font-weight:700; white-space:nowrap;">
                  Open Lesson →
                </span>
              </button>
            `
              )
              .join('')}
          </div>
        </div>
      `;

      resultsContainer.querySelectorAll('[data-search-lesson]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const catId = btn.getAttribute('data-search-cat');
          const lessonId = btn.getAttribute('data-search-lesson');
          setQueryAndSearch('');
          if (heardStatusEl) heardStatusEl.textContent = '';
          onOpenLesson(catId, lessonId);
        });
      });
    }

    function setQueryAndSearch(newQuery) {
      if (inputEl) inputEl.value = newQuery || '';
      renderResults(newQuery || '');
    }

    if (inputEl) {
      inputEl.addEventListener('input', (e) => renderResults(e.target.value));
      inputEl.addEventListener('search', (e) => renderResults(e.target.value));
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        setQueryAndSearch('');
        if (heardStatusEl) heardStatusEl.textContent = '';
      });
    }

    if (voiceBtn) {
      const originalVoiceLabel = voiceBtn.textContent;
      const SpeechRecognition = global.SpeechRecognition || global.webkitSpeechRecognition;

      voiceBtn.addEventListener('click', () => {
        if (!SpeechRecognition) {
          if (heardStatusEl) heardStatusEl.textContent = 'Voice search is not supported in this browser. Please type above.';
          return;
        }

        const recognition = new SpeechRecognition();
        recognition.interimResults = true;
        recognition.maxAlternatives = 1;

        const speechLangMap = {
          en: 'en-IN',
          kn: 'kn-IN',
          hi: 'hi-IN',
          mr: 'mr-IN',
          bn: 'bn-IN',
          ta: 'ta-IN',
          gu: 'gu-IN'
        };
        recognition.lang = speechLangMap[getLang()] || 'en-IN';

        voiceBtn.textContent = 'Listening...';
        if (heardStatusEl) heardStatusEl.textContent = 'Listening... speak now';

        recognition.onresult = (event) => {
          const transcript = event.results[0][0].transcript || '';
          if (heardStatusEl) heardStatusEl.textContent = `Heard: "${transcript}"`;
          setQueryAndSearch(transcript);
        };

        recognition.onerror = () => {
          voiceBtn.textContent = originalVoiceLabel;
          if (heardStatusEl) heardStatusEl.textContent = 'Could not hear clearly. Please try again.';
        };

        recognition.onend = () => {
          voiceBtn.textContent = originalVoiceLabel;
        };

        try {
          recognition.start();
        } catch (_e) {
          voiceBtn.textContent = originalVoiceLabel;
        }
      });
    }

    return {
      setQueryAndSearch,
      renderResults
    };
  }

  global.AppSearchDoubts = {
    createSearchController
  };
})(window);