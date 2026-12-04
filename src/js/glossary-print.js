/* Member 2 — 8-Icon Visual Phone Symbol Glossary & 1-Tap Printable Cheat Sheets */
(function (global) {
  'use strict';

  // Strictly 8 visual phone symbols as required
  const PHONE_SYMBOLS = [
    {
      id: 'wifi',
      name: 'Wi-Fi Signal',
      meaning: 'Shows your phone is connected to wireless internet.',
      whereSeen: 'Top corner of your screen and in Quick Settings.',
      quickTip: 'Full curved bars mean a strong signal. An exclamation mark means no internet.',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1" fill="currentColor"/></svg>'
    },
    {
      id: 'battery',
      name: 'Battery & Power',
      meaning: 'Shows how much battery charge is left.',
      whereSeen: 'Top right corner of your phone screen.',
      quickTip: 'A lightning bolt inside the battery means your charger is working properly.',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="7" width="18" height="10" rx="2"/><path d="M22 11v2"/><path d="M11 9l-2 3h4l-2 3"/></svg>'
    },
    {
      id: 'settings',
      name: 'Settings (Gear)',
      meaning: 'Opens your main phone controls like text size, sound, and Wi-Fi.',
      whereSeen: 'Home screen app grid or top corner of Quick Settings.',
      quickTip: 'Whenever you want to change how your phone looks or behaves, look for this gear.',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09a1.65 1.65 0 0 0 1.51-1 1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33h.01a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82v.01a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>'
    },
    {
      id: 'search',
      name: 'Search (Magnifier)',
      meaning: 'Lets you find apps, messages, contacts, or help topics.',
      whereSeen: 'Top of apps, Home screen, and internet browsers.',
      quickTip: 'Tap the magnifying glass and type just 2 or 3 letters to find something quickly.',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M21 21l-4.35-4.35"/></svg>'
    },
    {
      id: 'sound',
      name: 'Volume & Sound',
      meaning: 'Controls ringtone, call, and video loudness.',
      whereSeen: 'When pressing side volume buttons or in Sound settings.',
      quickTip: 'A speaker with a slash through it means your phone is muted or silent.',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>'
    },
    {
      id: 'bluetooth',
      name: 'Bluetooth',
      meaning: 'Connects wireless headphones, speakers, or car audio.',
      whereSeen: 'Quick Settings panel and Settings -> Bluetooth.',
      quickTip: 'If you cannot hear a call from your phone, check if Bluetooth is sending sound to earbuds.',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6.5 6.5 17.5 17.5 12 23 12 1 17.5 6.5 6.5 17.5"/></svg>'
    },
    {
      id: 'camera',
      name: 'Camera & Photos',
      meaning: 'Opens your camera to take pictures or record videos.',
      whereSeen: 'Home screen, lock screen corner, or inside messaging apps.',
      quickTip: 'Hold the phone steady with both hands and tap the large white circle to snap a photo.',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>'
    },
    {
      id: 'lock',
      name: 'Lock & Security',
      meaning: 'Protects your phone screen or shows a website connection is private.',
      whereSeen: 'Browser address bar and Security / Passcode settings.',
      quickTip: 'Never share your unlock PIN or one-time codes with callers or text links.',
      svg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'
    }
  ];

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatPrintText(raw) {
    const escaped = escapeHtml(raw);
    // Support Member 1's [[English]] keycap badge syntax cleanly in printed cheat sheets
    return escaped.replace(/\[\[([^\]]+)\]\]/g, '<span class="print-keycap">$1</span>');
  }

  function createGlossaryPrintController(getActiveContext) {
    const gridEl = document.getElementById('glossary-grid');
    const detailEl = document.getElementById('glossary-detail');
    const printGlossaryBtn = document.getElementById('print-glossary-btn');
    const printSheetEl = document.getElementById('print-cheat-sheet');

    let selectedId = PHONE_SYMBOLS[0].id;

    function resolveContextValue(val, fallback) {
      if (typeof val === 'string') return val;
      if (val && typeof val === 'object') {
        const ctx = typeof getActiveContext === 'function' ? getActiveContext() : null;
        if (ctx && typeof ctx.localize === 'function') {
          return ctx.localize(val);
        }
        return val.en || Object.values(val)[0] || fallback || '';
      }
      return fallback || '';
    }

    function renderDetail(symbol) {
      if (!detailEl || !symbol) return;
      detailEl.innerHTML = `
        <div class="glossary-detail-icon">${symbol.svg}</div>
        <div class="glossary-detail-body">
          <h3>${escapeHtml(symbol.name)}</h3>
          <p><strong>What it means:</strong> ${escapeHtml(symbol.meaning)}</p>
          <p><strong>Where you see it:</strong> ${escapeHtml(symbol.whereSeen)}</p>
          <p><strong>Helpful tip:</strong> ${escapeHtml(symbol.quickTip)}</p>
        </div>
      `;
    }

    function renderGlossary() {
      if (!gridEl) return;
      gridEl.innerHTML = PHONE_SYMBOLS.map((sym) => {
        const isSelected = sym.id === selectedId;
        return `
          <button
            type="button"
            class="glossary-card ${isSelected ? 'is-selected' : ''}"
            data-symbol-id="${escapeHtml(sym.id)}"
            aria-pressed="${isSelected ? 'true' : 'false'}"
          >
            <span class="glossary-icon">${sym.svg}</span>
            <span class="glossary-name">${escapeHtml(sym.name)}</span>
            <span class="glossary-short">${escapeHtml(sym.meaning)}</span>
          </button>
        `;
      }).join('');

      const active = PHONE_SYMBOLS.find((s) => s.id === selectedId) || PHONE_SYMBOLS[0];
      renderDetail(active);
    }

    if (gridEl) {
      gridEl.addEventListener('click', (event) => {
        const card = event.target.closest('[data-symbol-id]');
        if (!card) return;
        selectedId = card.getAttribute('data-symbol-id');
        renderGlossary();
      });
    }

    function populateGlossaryPrintSheet() {
      if (!printSheetEl) return;
      const cardsHtml = PHONE_SYMBOLS.map((sym) => `
        <div class="print-glossary-card">
          <div class="print-glossary-icon">${sym.svg}</div>
          <div>
            <p class="print-glossary-name">${escapeHtml(sym.name)}</p>
            <p class="print-glossary-meaning">${escapeHtml(sym.meaning)}</p>
            <p class="print-glossary-tip"><strong>Tip:</strong> ${escapeHtml(sym.quickTip)}</p>
          </div>
        </div>
      `).join('');

      printSheetEl.innerHTML = `
        <div class="print-sheet-header">
          <p class="print-sheet-kicker">Phone Helper — Quick Reference Cheat Sheet</p>
          <h1 class="print-sheet-title">8 Essential Phone Symbols</h1>
          <p class="print-sheet-subtitle">Keep this sheet near your chair, desk, or fridge for quick everyday reference.</p>
        </div>
        <div class="print-glossary-grid">${cardsHtml}</div>
        <div class="print-sheet-footer">
          <span>Phone Helper Offline Companion</span>
          <span>8-Icon Visual Symbol Glossary</span>
        </div>
      `;
    }

    function populateLessonPrintSheet(lesson, category) {
      if (!printSheetEl || !lesson) return;
      const catTitle = category ? resolveContextValue(category.title, 'Lesson') : 'Lesson';
      const lessonTitle = resolveContextValue(lesson.title, 'Lesson Guide');
      const lessonSummary = resolveContextValue(lesson.summary, '');
      const rawSteps = Array.isArray(lesson.steps)
        ? lesson.steps
        : resolveContextValue(lesson.steps, []);
      const stepsList = Array.isArray(rawSteps) ? rawSteps : [];

      const stepsHtml = stepsList
        .map((step) => {
          if (step && typeof step === 'object' && !Array.isArray(step) && (step.title || step.text)) {
            const sTitle = resolveContextValue(step.title, '');
            const sText = resolveContextValue(step.text, '');
            const combined = sTitle && sText ? `<strong>${escapeHtml(sTitle)}:</strong> ${formatPrintText(sText)}` : formatPrintText(sTitle || sText);
            return `<li>${combined}</li>`;
          }
          return `<li>${formatPrintText(resolveContextValue(step, ''))}</li>`;
        })
        .join('');

      const tipText = resolveContextValue(lesson.tip, '');
      const reminderHtml = tipText
        ? `<div class="print-callout"><p class="print-callout-title">Helpful Reminder</p><p>${formatPrintText(tipText)}</p></div>`
        : '';

      printSheetEl.innerHTML = `
        <div class="print-sheet-header">
          <p class="print-sheet-kicker">${escapeHtml(catTitle)} — Printable Cheat Sheet</p>
          <h1 class="print-sheet-title">${escapeHtml(lessonTitle)}</h1>
          <p class="print-sheet-subtitle">${formatPrintText(lessonSummary)}</p>
        </div>
        <ol class="print-steps-list">${stepsHtml}</ol>
        ${reminderHtml}
        <div class="print-sheet-footer">
          <span>Phone Helper Offline Companion</span>
          <span>Step-by-Step Cheat Sheet</span>
        </div>
      `;
    }

    function populateDoubtPrintSheet(doubt) {
      if (!printSheetEl || !doubt) return;
      const stepsHtml = (doubt.steps || [])
        .map((step) => `<li>${formatPrintText(step)}</li>`)
        .join('');

      printSheetEl.innerHTML = `
        <div class="print-sheet-header">
          <p class="print-sheet-kicker">Common Doubt — Printable Cheat Sheet</p>
          <h1 class="print-sheet-title">${escapeHtml(doubt.question)}</h1>
          <p class="print-sheet-subtitle">${formatPrintText(doubt.shortAnswer)}</p>
        </div>
        <ol class="print-steps-list">${stepsHtml}</ol>
        <div class="print-sheet-footer">
          <span>Phone Helper Offline Companion</span>
          <span>Quick Fix Guide</span>
        </div>
      `;
    }

    function triggerPrint() {
      if (typeof global.print === 'function') {
        global.print();
      }
    }

    function printGlossaryCheatSheet() {
      populateGlossaryPrintSheet();
      triggerPrint();
    }

    function printLessonCheatSheet(lesson, category) {
      populateLessonPrintSheet(lesson, category);
      triggerPrint();
    }

    function printDoubtCheatSheet(doubt) {
      populateDoubtPrintSheet(doubt);
      triggerPrint();
    }

    if (printGlossaryBtn) {
      printGlossaryBtn.addEventListener('click', printGlossaryCheatSheet);
    }

    global.addEventListener('beforeprint', () => {
      if (printSheetEl && printSheetEl.innerHTML.trim() !== '') {
        return;
      }
      const ctx = typeof getActiveContext === 'function' ? getActiveContext() : null;
      if (ctx && ctx.screen === 'lesson' && ctx.lesson) {
        populateLessonPrintSheet(ctx.lesson, ctx.category);
      } else {
        populateGlossaryPrintSheet();
      }
    });

    global.addEventListener('afterprint', () => {
      if (printSheetEl) {
        printSheetEl.innerHTML = '';
      }
    });

    renderGlossary();

    return {
      symbols: PHONE_SYMBOLS,
      renderGlossary,
      printGlossaryCheatSheet,
      printLessonCheatSheet,
      printDoubtCheatSheet
    };
  }

  global.AppGlossaryPrint = {
    PHONE_SYMBOLS,
    createGlossaryPrintController
  };
})(window);
