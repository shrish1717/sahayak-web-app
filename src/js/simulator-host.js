/**
 * Sahayak — Member 4: Central Simulator Host Loader (src/js/simulator-host.js)
 *
 * Mounts and manages interactive "Safe Sandbox" mock-phone simulators inside Screen 3.
 * - Loads Member 4's simulators (Categories 3, 4, 5 + Emergency 112/ICE) directly.
 * - Lazily attempts to load Member 3's simulators-device.js (Categories 1, 2, 6) if present,
 *   and exposes registerSimulator / registerSimulators for extensible registration.
 * - Provides 7-language host chrome, "Practice Only — No Real Risk" safety badge,
 *   52px-56px WCAG 2.2 AAA tap targets, high-contrast mode compatibility,
 *   gentle confirmation chime (audio file or soft Web Audio fallback), and [[Keycap]] formatting.
 */

import { COMM_UPI_SIMULATORS } from './simulators-comm-upi.js';

const HOST_LABELS = {
  safeBadge: {
    en: '🛡️ Safe Practice Phone • No real money or changes',
    kn: '🛡️ ಸುರಕ್ಷಿತ ಅಭ್ಯಾಸ ಫೋನ್ • ನಿಜವಾದ ಹಣ ಬಳಸಲಾಗುವುದಿಲ್ಲ',
    hi: '🛡️ सुरक्षित अभ्यास फोन • असली पैसे या बदलाव नहीं',
    mr: '🛡️ सुरक्षित सराव फोन • खरे पैसे वापरले जात नाहीत',
    bn: '🛡️ নিরাপদ অনুশীলন ফোন • আসল টাকা খরচ হবে না',
    ta: '🛡️ பாதுகாப்பான பயிற்சி போன் • உண்மையான பணம் இல்லை',
    gu: '🛡️ સુરક્ષિત પ્રેક્ટિસ ફોન • સાચા પૈસા વપરાતા નથી'
  },
  resetBtn: {
    en: '↻ Practice Again',
    kn: '↻ ಮತ್ತೆ ಅಭ್ಯಾಸ ಮಾಡಿ',
    hi: '↻ फिर से अभ्यास करें',
    mr: '↻ पुन्हा सराव करा',
    bn: '↻ আবার অনুশীলন করুন',
    ta: '↻ மீண்டும் பயிற்சி செய்',
    gu: '↻ ફરીથી પ્રેક્ટિસ કરો'
  },
  notFoundTitle: {
    en: 'Practice Phone Loading',
    kn: 'ಅಭ್ಯಾಸ ಫೋನ್ ಲೋಡ್ ಆಗುತ್ತಿದೆ',
    hi: 'अभ्यास फोन तैयार हो रहा है',
    mr: 'सराव फोन लोड होत आहे',
    bn: 'অনুশীলন ফোন লোড হচ্ছে',
    ta: 'பயிற்சி போன் தயாராகிறது',
    gu: 'પ્રેક્ટિસ ફોન લોડ થઈ રહ્યો છે'
  },
  notFoundBody: {
    en: 'This lesson’s interactive phone screen is not connected yet. You can safely follow the numbered steps above on your real phone.',
    kn: 'ಈ ಪಾಠದ ಅಭ್ಯಾಸ ಪರದೆ ಇನ್ನೂ ಸಿದ್ಧವಾಗಿಲ್ಲ. ಮೇಲಿನ ಹಂತಗಳನ್ನು ಅನುಸರಿಸಿ ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಪ್ರಯತ್ನಿಸಬಹುದು.',
    hi: 'इस पाठ की अभ्यास स्क्रीन अभी जुड़ी नहीं है। आप ऊपर दिए गए चरणों को पढ़कर आराम से सीख सकते हैं।',
    mr: 'या पाठाची सराव स्क्रीन अजून जोडलेली नाही. तुम्ही वरील पायऱ्या वाचून आरामात शिकू शकता.',
    bn: 'এই পাঠের অনুশীলন স্ক্রিনটি এখনো যুক্ত হয়নি। উপরের ধাপগুলো অনুসরণ করে আপনি সহজেই শিখতে পারেন।',
    ta: 'இந்தப் பாடத்திற்கான பயிற்சித் திரை இன்னும் இணைக்கப்படவில்லை. மேலே உள்ள படிகளைப் பின்பற்றி எளிதாகக் கற்கலாம்.',
    gu: 'આ પાઠની પ્રેક્ટિસ સ્ક્રીન હજી જોડાયેલી નથી. તમે ઉપરના પગલાં વાંચીને આરામથી શીખી શકો છો.'
  }
};

const simulatorRegistry = new Map();
const activeMounts = new WeakMap();
let deviceModuleAttempted = false;

// Register Member 4's simulators immediately
Object.entries(COMM_UPI_SIMULATORS).forEach(([id, factory]) => {
  simulatorRegistry.set(id, factory);
});

/**
 * Registers a single simulator renderer by ID.
 * @param {string} id
 * @param {Function} rendererFn - (ctx) => { destroy? } | void
 */
export function registerSimulator(id, rendererFn) {
  if (id && typeof rendererFn === 'function') {
    simulatorRegistry.set(id, rendererFn);
  }
}

/**
 * Registers a dictionary of simulator renderers.
 * @param {Record<string, Function>} map
 */
export function registerSimulators(map) {
  if (!map || typeof map !== 'object') return;
  Object.entries(map).forEach(([id, fn]) => registerSimulator(id, fn));
}

/**
 * Attempts once to lazily load Member 3's simulators-device.js if available.
 */
async function ensureDeviceSimulatorsLoaded() {
  if (deviceModuleAttempted) return;
  deviceModuleAttempted = true;
  try {
    const mod = await import('./simulators-device.js');
    const candidates =
      mod.DEVICE_SIMULATORS ||
      mod.SIMULATORS ||
      mod.default ||
      {};
    if (candidates && typeof candidates === 'object') {
      registerSimulators(candidates);
    }
  } catch {
    // Member 3's file may not exist yet; fail gracefully without crashing Screen 3.
  }
}

export function hasSimulator(id) {
  return simulatorRegistry.has(id);
}

export function listRegisteredSimulators() {
  return Array.from(simulatorRegistry.keys());
}

/**
 * Escapes HTML special characters safely.
 */
export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Converts [[English Label]] markers into high-contrast pill-shaped UI keycap badges.
 * Uses custom formatter if provided by i18n-engine.js.
 */
export function formatKeycapText(text, customFormatter) {
  if (typeof customFormatter === 'function') {
    return customFormatter(text);
  }
  const escaped = escapeHtml(text);
  return escaped.replace(/\[\[([^\]]+)\]\]/g, (_, label) => {
    return `<kbd class="sahayak-keycap keycap-badge">${label}</kbd>`;
  });
}

/**
 * Plays a gentle, reassuring confirmation chime.
 * Tries audio asset first (if present), falling back to a soft Web Audio sine chime.
 */
export function playGentleChime(customChimeFn) {
  if (typeof customChimeFn === 'function') {
    try {
      customChimeFn();
      return;
    } catch {
      // fall through to built-in chime
    }
  }
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = [523.25, 659.25]; // Calm C5 -> E5
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.13);
      gain.gain.setValueAtTime(0.001, now + idx * 0.13);
      gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.13 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.13 + 0.35);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.13);
      osc.stop(now + idx * 0.13 + 0.38);
    });
    setTimeout(() => {
      if (ctx.state !== 'closed') ctx.close().catch(() => {});
    }, 800);
  } catch {
    // Audio playback is optional and never blocks interaction.
  }
}

/**
 * Resolves localized text object or plain string.
 */
function tHost(map, lang) {
  if (!map) return '';
  if (typeof map === 'string') return map;
  return map[lang] || map.en || '';
}

/**
 * Injects scoped Warm Editorial & WCAG 2.2 AAA simulator styles once.
 */
function ensureHostStyles() {
  if (typeof document === 'undefined') return;
  if (document.getElementById('sahayak-simulator-host-styles')) return;

  const style = document.createElement('style');
  style.id = 'sahayak-simulator-host-styles';
  style.textContent = `
    .sahayak-sim-host {
      font-family: 'Plus Jakarta Sans', 'Noto Sans Devanagari', 'Noto Sans Kannada', 'Noto Sans Bengali', 'Noto Sans Tamil', 'Noto Sans Gujarati', system-ui, sans-serif;
      color: #1C1917;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 14px;
      width: 100%;
    }
    .sahayak-sim-topbar {
      width: 100%;
      max-width: 390px;
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .sahayak-safe-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: #ECFDF5;
      color: #065F46;
      border: 1.5px solid #A7F3D0;
      border-radius: 999px;
      padding: 8px 14px;
      font-size: 0.92rem;
      font-weight: 600;
      line-height: 1.4;
    }
    .sahayak-reset-btn {
      min-height: 52px;
      padding: 10px 18px;
      border-radius: 12px;
      border: 2px solid #1E40AF;
      background: #FFFFFF;
      color: #1E40AF;
      font-size: 1rem;
      font-weight: 700;
      cursor: pointer;
      transition: background 0.15s ease, transform 0.1s ease;
    }
    .sahayak-reset-btn:hover,
    .sahayak-reset-btn:focus-visible {
      background: #EFF6FF;
      outline: 3px solid #93C5FD;
      outline-offset: 2px;
    }
    .mock-phone-frame {
      width: 100%;
      max-width: 380px;
      background: #1C1917;
      border-radius: 34px;
      padding: 14px 12px 18px;
      box-shadow: 0 18px 40px rgba(28, 25, 23, 0.18);
      border: 3px solid #44403C;
      box-sizing: border-box;
    }
    .mock-phone-notch {
      width: 96px;
      height: 8px;
      background: #44403C;
      border-radius: 999px;
      margin: 0 auto 10px;
    }
    .mock-phone-screen {
      background: #FAF8F5;
      border-radius: 22px;
      overflow: hidden;
      min-height: 540px;
      display: flex;
      flex-direction: column;
      border: 1px solid #D6D3D1;
    }
    .mock-status-bar {
      background: #E7E5E4;
      color: #1C1917;
      padding: 6px 14px;
      display: flex;
      justify-content: space-between;
      font-size: 0.85rem;
      font-weight: 700;
    }
    .mock-sim-viewport {
      flex: 1;
      display: flex;
      flex-direction: column;
      position: relative;
      background: #FAF8F5;
    }
    .sahayak-keycap,
    .keycap-badge {
      display: inline-block;
      background: #1C1917;
      color: #FFFFFF;
      border: 1.5px solid #44403C;
      border-radius: 8px;
      padding: 2px 9px;
      margin: 0 2px;
      font-family: 'Plus Jakarta Sans', system-ui, sans-serif;
      font-size: 0.92em;
      font-weight: 700;
      letter-spacing: 0.01em;
      line-height: 1.5;
      vertical-align: baseline;
      box-shadow: 0 2px 0 #57534E;
    }
    .sim-coach-bar {
      background: #EFF6FF;
      border-bottom: 2px solid #BFDBFE;
      color: #1E3A8A;
      padding: 12px 14px;
      font-size: 1rem;
      font-weight: 600;
      line-height: 1.7;
    }
    .sim-coach-bar.is-success {
      background: #ECFDF5;
      border-bottom-color: #6EE7B7;
      color: #065F46;
    }
    .sim-coach-bar.is-gentle-hint {
      background: #FEF3C7;
      border-bottom-color: #FCD34D;
      color: #78350F;
    }
    .sim-app-header {
      padding: 12px 14px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 8px;
      font-weight: 700;
      font-size: 1.05rem;
    }
    .sim-tap-target {
      min-height: 52px;
      min-width: 52px;
      padding: 12px 16px;
      border-radius: 12px;
      font-size: 1rem;
      font-weight: 700;
      line-height: 1.45;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      border: 2px solid transparent;
      transition: transform 0.1s ease, filter 0.12s ease;
      box-sizing: border-box;
      text-align: center;
    }
    .sim-tap-target:active {
      transform: scale(0.98);
    }
    .sim-tap-target:focus-visible {
      outline: 3px solid #1E40AF;
      outline-offset: 2px;
    }
    .sim-btn-primary {
      background: #1E40AF;
      color: #FFFFFF;
    }
    .sim-btn-green {
      background: #047857;
      color: #FFFFFF;
    }
    .sim-btn-danger {
      background: #B91C1C;
      color: #FFFFFF;
    }
    .sim-btn-neutral {
      background: #FFFFFF;
      color: #1C1917;
      border-color: #A8A29E;
    }
    .sim-btn-soft {
      background: #E0E7FF;
      color: #1E3A8A;
      border-color: #93C5FD;
    }
    .sim-card {
      background: #FFFFFF;
      border: 1.5px solid #D6D3D1;
      border-radius: 14px;
      padding: 12px 14px;
      box-shadow: 0 2px 6px rgba(28, 25, 23, 0.05);
    }
    .sim-pulse-hint {
      box-shadow: 0 0 0 3px rgba(30, 64, 175, 0.35);
    }
    /* High Contrast WCAG AAA support */
    [data-theme="high-contrast"] .mock-phone-screen,
    .high-contrast .mock-phone-screen {
      background: #FFFFFF;
      border: 3px solid #000000;
    }
    [data-theme="high-contrast"] .sim-card,
    .high-contrast .sim-card {
      border: 2px solid #000000;
    }
    [data-theme="high-contrast"] .sahayak-keycap,
    [data-theme="high-contrast"] .keycap-badge,
    .high-contrast .sahayak-keycap,
    .high-contrast .keycap-badge {
      background: #000000;
      color: #FFFF00;
      border-color: #FFFF00;
    }
  `;
  document.head.appendChild(style);
}

/**
 * Resolves a DOM container from either an Element or CSS selector.
 */
function resolveContainer(containerOrSelector) {
  if (!containerOrSelector) return null;
  if (typeof containerOrSelector === 'string') {
    return document.querySelector(containerOrSelector);
  }
  return containerOrSelector;
}

/**
 * Unmounts any active simulator inside the given container.
 */
export function unmountSimulator(containerOrSelector) {
  const container = resolveContainer(containerOrSelector);
  if (!container) return;
  const existing = activeMounts.get(container);
  if (existing && typeof existing.destroy === 'function') {
    existing.destroy();
  }
  container.innerHTML = '';
  activeMounts.delete(container);
}

/**
 * Mounts a mock-phone simulator inside Screen 3's container.
 *
 * @param {HTMLElement|string} containerOrSelector
 * @param {string|object} simulatorIdOrLesson - simulatorId string or lesson object ({ simulatorId, id })
 * @param {object} [options]
 * @param {string} [options.language='en']
 * @param {Function} [options.onComplete] - called when learner completes the practice
 * @param {Function} [options.onInteract] - called on user interaction
 * @param {Function} [options.formatKeycaps] - optional i18n-engine badge formatter
 * @param {Function} [options.playChime] - optional custom audio chime callback
 * @returns {Promise<object>} controller with updateLanguage, reset, destroy
 */
export async function mountSimulator(containerOrSelector, simulatorIdOrLesson, options = {}) {
  const container = resolveContainer(containerOrSelector);
  if (!container) {
    throw new Error('mountSimulator: target container element not found.');
  }

  ensureHostStyles();
  unmountSimulator(container);

  const simulatorId =
    typeof simulatorIdOrLesson === 'string'
      ? simulatorIdOrLesson
      : simulatorIdOrLesson?.simulatorId || simulatorIdOrLesson?.id || '';

  if (!simulatorRegistry.has(simulatorId)) {
    await ensureDeviceSimulatorsLoaded();
  }

  const state = {
    language: options.language || 'en',
    simulatorId,
    completed: false,
    destroyed: false,
    innerCleanup: null
  };

  container.innerHTML = `
    <div class="sahayak-sim-host" data-simulator-id="${escapeHtml(simulatorId)}">
      <div class="sahayak-sim-topbar">
        <span class="sahayak-safe-pill" data-role="safe-badge"></span>
        <button type="button" class="sahayak-reset-btn" data-role="reset-btn"></button>
      </div>
      <div class="mock-phone-frame" role="region" aria-label="Safe Practice Phone Simulator">
        <div class="mock-phone-notch" aria-hidden="true"></div>
        <div class="mock-phone-screen">
          <div class="mock-status-bar" aria-hidden="true">
            <span>9:41 AM</span>
            <span>📶 4G &nbsp; 🔋 92%</span>
          </div>
          <div class="mock-sim-viewport" data-role="viewport"></div>
        </div>
      </div>
    </div>
  `;

  const safeBadgeEl = container.querySelector('[data-role="safe-badge"]');
  const resetBtnEl = container.querySelector('[data-role="reset-btn"]');
  const viewportEl = container.querySelector('[data-role="viewport"]');

  function updateChromeLabels() {
    if (safeBadgeEl) safeBadgeEl.textContent = tHost(HOST_LABELS.safeBadge, state.language);
    if (resetBtnEl) resetBtnEl.textContent = tHost(HOST_LABELS.resetBtn, state.language);
  }

  function renderActiveSimulator() {
    if (state.destroyed) return;
    if (typeof state.innerCleanup === 'function') {
      try {
        state.innerCleanup();
      } catch {
        // ignore cleanup error
      }
      state.innerCleanup = null;
    }

    updateChromeLabels();
    viewportEl.innerHTML = '';

    const renderer = simulatorRegistry.get(state.simulatorId);
    if (!renderer) {
      viewportEl.innerHTML = `
        <div style="padding: 28px 20px; text-align: center; display: flex; flex-direction: column; gap: 14px; justify-content: center; flex: 1;">
          <div style="font-size: 2.5rem;">📱</div>
          <h3 style="margin: 0; font-size: 1.25rem; color: #1C1917;">${escapeHtml(tHost(HOST_LABELS.notFoundTitle, state.language))}</h3>
          <p style="margin: 0; font-size: 1rem; line-height: 1.8; color: #44403C;">${escapeHtml(tHost(HOST_LABELS.notFoundBody, state.language))}</p>
        </div>
      `;
      return;
    }

    const simContext = {
      viewport: viewportEl,
      simulatorId: state.simulatorId,
      getLanguage: () => state.language,
      formatText: (txt) => formatKeycapText(txt, options.formatKeycaps),
      escapeHtml,
      notifySuccess: (detail) => {
        state.completed = true;
        playGentleChime(options.playChime);
        if (typeof options.onComplete === 'function') {
          options.onComplete({ simulatorId: state.simulatorId, ...detail });
        }
      },
      notifyInteract: (detail) => {
        if (typeof options.onInteract === 'function') {
          options.onInteract({ simulatorId: state.simulatorId, ...detail });
        }
      }
    };

    const result = renderer(simContext);
    if (result && typeof result.destroy === 'function') {
      state.innerCleanup = result.destroy;
    } else if (typeof result === 'function') {
      state.innerCleanup = result;
    }
  }

  resetBtnEl.addEventListener('click', () => {
    state.completed = false;
    renderActiveSimulator();
  });

  renderActiveSimulator();

  const controller = {
    simulatorId: state.simulatorId,
    updateLanguage(newLang) {
      if (!newLang || newLang === state.language) return;
      state.language = newLang;
      renderActiveSimulator();
    },
    reset() {
      state.completed = false;
      renderActiveSimulator();
    },
    destroy() {
      state.destroyed = true;
      if (typeof state.innerCleanup === 'function') {
        try {
          state.innerCleanup();
        } catch {
          // ignore
        }
      }
      container.innerHTML = '';
      activeMounts.delete(container);
    },
    getState() {
      return {
        simulatorId: state.simulatorId,
        language: state.language,
        completed: state.completed
      };
    }
  };

  activeMounts.set(container, controller);
  return controller;
}

if (typeof globalThis !== 'undefined') {
  globalThis.SAHAYAK_SIMULATOR_HOST = {
    mountSimulator,
    unmountSimulator,
    registerSimulator,
    registerSimulators,
    hasSimulator,
    listRegisteredSimulators,
    formatKeycapText,
    playGentleChime
  };
}

export default {
  mountSimulator,
  unmountSimulator,
  registerSimulator,
  registerSimulators,
  hasSimulator,
  listRegisteredSimulators,
  formatKeycapText,
  playGentleChime
};

const DEVICE_SIMULATOR_IDS = [
  'power-on-off',
  'torch-flashlight',
  'saving-contacts',
  'brightness-volume-ringtone',
  'camera-and-photos',
  'alarms-medicine-reminders',
  'emergency-calls-sos',
  'searching-installed-app',
  'changing-wallpaper',
  'screen-lock-fingerprint',
  'keypad-languages',
  'wifi-and-hotspot',
  'installing-app-safely',
  'uninstalling-unwanted-app',
  'bluetooth-pairing',
  'google-youtube-search',
  'find-my-device',
  'google-play-protect',
  'managing-app-permissions',
  'phone-and-app-updates',
  'hiding-lock-screen-notifications',
  'sim-security-and-backup'
];

function createHostRenderer(fixedLessonId) {
  return function renderInHost(ctx) {
    if (!ctx || !ctx.viewport) return;
    const activeLang = typeof ctx.getLanguage === 'function' ? ctx.getLanguage() : getSavedLanguage('en');
    const hostMount = document.createElement('div');
    ctx.viewport.innerHTML = '';
    ctx.viewport.appendChild(hostMount);

    const inst = createDeviceSimulator(hostMount, {
      lang: activeLang,
      lessonId: fixedLessonId || ctx.simulatorId
    });

    return {
      destroy() {
        if (inst && typeof inst.destroy === 'function') {
          inst.destroy();
        }
      }
    };
  };
}

export const DEVICE_SIMULATORS = DEVICE_SECURITY_LESSONS.reduce((acc, lesson) => {
  acc[lesson.id] = createHostRenderer(lesson.id);
  if (lesson.simulatorType && !acc[lesson.simulatorType]) {
    acc[lesson.simulatorType] = createHostRenderer(lesson.id);
  }
  return acc;
}, {});

DEVICE_SIMULATOR_IDS.forEach((id) => {
  if (!DEVICE_SIMULATORS[id]) {
    DEVICE_SIMULATORS[id] = createHostRenderer(id);
  }
});

