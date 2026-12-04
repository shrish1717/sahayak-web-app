/**
 * Sahayak — Member 3 Safe Sandbox Simulators
 * File: src/js/simulators-device.js
 * Supports:
 * - Category 1: Phone Basics & Contacts (including Power On/Off & Torch/Flashlight)
 * - Category 2: Internet, Apps & Device Connections
 * - Category 6: Mobile Phone Security & Device Protection
 */

import { DEVICE_SECURITY_LESSONS } from '../data/lessons-device-security.js';

const CHIME_AUDIO_PATH = 'src/assets/audio/chime.mp3';

function playConfirmationChime() {
  try {
    const audio = new Audio(CHIME_AUDIO_PATH);
    audio.volume = 0.6;
    audio.play().catch(() => {
      // Ignore autoplay or missing-file errors so UI never blocks
    });
  } catch {
    // Safe fallback if Audio is unavailable
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[ch]));
}

export function createDeviceSimulator(container, options = {}) {
  if (!container) return null;

  let lang = options.lang || 'en';
  let lessonId = options.lessonId || 'power-on-off';

  let state = {
    powerOn: true,
    powerMenuOpen: false,
    torchOn: false,
    contactName: '',
    contactPhone: '',
    brightness: 70,
    volume: 75,
    photoTaken: false,
    alarmSet: false,
    sosDialed: false,
    appQuery: '',
    wallpaperName: 'Calm Sky',
    pinEntered: '',
    keypadLang: 'en',
    wifiConnected: false,
    hotspotOn: false,
    selectedAppChoice: '',
    uninstalledApp: false,
    bluetoothPaired: false,
    searchTopic: '',
    findDeviceOn: false,
    playProtectScanned: false,
    permissionMode: 'Only while using the app',
    updateDone: false,
    hideLockPreviews: false,
    backupDone: false
  };

  function getLesson() {
    return (
      DEVICE_SECURITY_LESSONS.find((item) => item.id === lessonId) ||
      DEVICE_SECURITY_LESSONS[0]
    );
  }

  function setFeedback(message, tone = 'info') {
    const box = container.querySelector('[data-sim-feedback]');
    if (!box) return;
    box.className = 'sim-feedback';
    if (tone === 'success') {
      box.classList.add('is-success');
      playConfirmationChime();
    } else if (tone === 'guide') {
      box.classList.add('is-gentle-guide');
    }
    box.textContent = message;
  }

  function renderBodyByType(lesson) {
    switch (lesson.simulatorType) {
      case 'power-control': {
        const statusText = !state.powerOn
          ? 'Phone is switched OFF. Press and hold the power button to turn it on.'
          : state.powerMenuOpen
            ? 'Power menu is open. Tap Power off to shut down safely.'
            : 'Phone is ON and ready.';
        return `
          <div class="sim-power-status">${escapeHtml(statusText)}</div>
          <div class="sim-list">
            <button type="button" class="sim-btn sim-btn-primary" data-action="hold-power">
              Press &amp; Hold Power Button
            </button>
            ${
              state.powerOn && state.powerMenuOpen
                ? `<button type="button" class="sim-btn" data-action="confirm-power-off">
                    Power off safely
                  </button>`
                : ''
            }
          </div>
        `;
      }

      case 'torch-control': {
        return `
          <div class="sim-torch-indicator ${state.torchOn ? 'is-on' : ''}">
            ${state.torchOn ? 'Torch / Flashlight is ON' : 'Torch / Flashlight is OFF'}
          </div>
          <button type="button" class="sim-btn sim-btn-primary sim-btn-block" data-action="toggle-torch">
            ${state.torchOn ? 'Turn Torch OFF' : 'Turn Torch ON'}
          </button>
        `;
      }

      case 'dialer-contacts': {
        return `
          <div class="sim-list">
            <label class="sim-row-sub">
              Contact Name
              <input type="text" data-input="contactName" value="${escapeHtml(state.contactName)}" placeholder="e.g., Ramesh" style="width:100%;min-height:48px;padding:10px;margin-top:4px;border-radius:10px;border:1.5px solid var(--sim-border);font-size:1rem;" />
            </label>
            <label class="sim-row-sub">
              10-Digit Number
              <input type="tel" data-input="contactPhone" value="${escapeHtml(state.contactPhone)}" placeholder="e.g., 9876543210" style="width:100%;min-height:48px;padding:10px;margin-top:4px;border-radius:10px;border:1.5px solid var(--sim-border);font-size:1rem;" />
            </label>
            <button type="button" class="sim-btn sim-btn-primary" data-action="save-contact">
              Save Contact
            </button>
          </div>
        `;
      }

      case 'display-sound': {
        return `
          <div class="sim-list">
            <div class="sim-row-card">
              <div class="sim-row-meta">
                <span class="sim-row-label">Brightness</span>
                <span class="sim-row-sub">${state.brightness}%</span>
              </div>
              <button type="button" class="sim-btn" data-action="cycle-brightness">Adjust</button>
            </div>
            <div class="sim-row-card">
              <div class="sim-row-meta">
                <span class="sim-row-label">Ring Volume</span>
                <span class="sim-row-sub">${state.volume}%</span>
              </div>
              <button type="button" class="sim-btn" data-action="cycle-volume">Adjust</button>
            </div>
          </div>
        `;
      }

      case 'camera-photos': {
        return `
          <div class="sim-list">
            <button type="button" class="sim-btn sim-btn-primary" data-action="take-photo">
              Click Shutter Button
            </button>
            <div class="sim-row-sub">
              ${state.photoTaken ? '1 photo saved in Gallery.' : 'No practice photo clicked yet.'}
            </div>
          </div>
        `;
      }

      case 'alarm-reminder': {
        return `
          <div class="sim-list">
            <button type="button" class="sim-btn sim-btn-primary" data-action="set-alarm">
              ${state.alarmSet ? 'Daily 8:00 AM Reminder Saved' : 'Set 8:00 AM Daily Reminder'}
            </button>
          </div>
        `;
      }

      case 'emergency-sos': {
        return `
          <div class="sim-list">
            <button type="button" class="sim-btn sim-btn-primary" data-action="dial-112">
              Practice Dial 112 (Safe Demo)
            </button>
          </div>
        `;
      }

      case 'app-search': {
        return `
          <div class="sim-list">
            <input type="text" data-input="appQuery" value="${escapeHtml(state.appQuery)}" placeholder="Type app name (e.g., Clock)" style="width:100%;min-height:48px;padding:10px;border-radius:10px;border:1.5px solid var(--sim-border);font-size:1rem;" />
            <button type="button" class="sim-btn sim-btn-primary" data-action="find-app">
              Find App
            </button>
          </div>
        `;
      }

      case 'wallpaper-picker': {
        return `
          <div class="sim-list">
            <button type="button" class="sim-btn sim-btn-primary" data-action="change-wallpaper">
              Set Calm Wallpaper (${escapeHtml(state.wallpaperName)})
            </button>
          </div>
        `;
      }

      case 'screen-lock': {
        return `
          <div class="sim-list">
            <input type="password" inputmode="numeric" maxlength="6" data-input="pinEntered" value="${escapeHtml(state.pinEntered)}" placeholder="Enter a practice PIN (e.g., 1234)" style="width:100%;min-height:48px;padding:10px;border-radius:10px;border:1.5px solid var(--sim-border);font-size:1rem;" />
            <button type="button" class="sim-btn sim-btn-primary" data-action="set-pin">
              Confirm Screen Lock PIN
            </button>
          </div>
        `;
      }

      case 'keypad-language': {
        return `
          <div class="sim-list">
            <button type="button" class="sim-btn sim-btn-primary" data-action="switch-keypad-lang">
              Switch Keypad Language (Current: ${escapeHtml(state.keypadLang.toUpperCase())})
            </button>
          </div>
        `;
      }

      case 'wifi-hotspot': {
        return `
          <div class="sim-list">
            <button type="button" class="sim-row-card" data-action="toggle-wifi">
              <div class="sim-row-meta">
                <span class="sim-row-label">Home Wi-Fi</span>
                <span class="sim-row-sub">${state.wifiConnected ? 'Connected' : 'Tap to connect'}</span>
              </div>
              <span>${state.wifiConnected ? 'ON' : 'OFF'}</span>
            </button>
            <button type="button" class="sim-row-card" data-action="toggle-hotspot">
              <div class="sim-row-meta">
                <span class="sim-row-label">Wi-Fi Hotspot</span>
                <span class="sim-row-sub">${state.hotspotOn ? 'Sharing internet' : 'Tap to turn on'}</span>
              </div>
              <span>${state.hotspotOn ? 'ON' : 'OFF'}</span>
            </button>
          </div>
        `;
      }

      case 'play-store-safe': {
        return `
          <div class="sim-list">
            <button type="button" class="sim-row-card" data-action="pick-ad">
              <div class="sim-row-meta">
                <span class="sim-row-label">Quick Loan &amp; Cash App</span>
                <span class="sim-row-sub">Sponsored · Ad</span>
              </div>
              <span>Ad</span>
            </button>
            <button type="button" class="sim-row-card" data-action="pick-genuine">
              <div class="sim-row-meta">
                <span class="sim-row-label">DigiLocker (Official)</span>
                <span class="sim-row-sub">Verified Publisher · No Ad Badge</span>
              </div>
              <span>Install</span>
            </button>
          </div>
        `;
      }

      case 'uninstall-app': {
        return `
          <div class="sim-list">
            <button type="button" class="sim-btn sim-btn-primary" data-action="uninstall-demo-app">
              ${state.uninstalledApp ? 'Unwanted App Removed' : 'Uninstall Unused Demo App'}
            </button>
          </div>
        `;
      }

      case 'bluetooth-pair': {
        return `
          <div class="sim-list">
            <button type="button" class="sim-row-card" data-action="pair-speaker">
              <div class="sim-row-meta">
                <span class="sim-row-label">Living Room Speaker</span>
                <span class="sim-row-sub">${state.bluetoothPaired ? 'Connected' : 'Tap to pair'}</span>
              </div>
              <span>${state.bluetoothPaired ? 'Paired' : 'Pair'}</span>
            </button>
          </div>
        `;
      }

      case 'safe-search': {
        return `
          <div class="sim-list">
            <input type="text" data-input="searchTopic" value="${escapeHtml(state.searchTopic)}" placeholder="Try searching: weather or bhajan" style="width:100%;min-height:48px;padding:10px;border-radius:10px;border:1.5px solid var(--sim-border);font-size:1rem;" />
            <button type="button" class="sim-btn sim-btn-primary" data-action="run-safe-search">
              Search Safely
            </button>
          </div>
        `;
      }

      case 'find-device': {
        return `
          <div class="sim-list">
            <button type="button" class="sim-btn sim-btn-primary" data-action="toggle-find-device">
              ${state.findDeviceOn ? 'Find My Device is ON' : 'Turn ON Find My Device'}
            </button>
          </div>
        `;
      }

      case 'play-protect': {
        return `
          <button type="button" class="sim-btn sim-btn-primary sim-btn-block" data-action="run-play-protect">
            ${state.playProtectScanned ? 'Scan Again with Play Protect' : 'Scan Device with Play Protect'}
          </button>
        `;
      }

      case 'app-permissions': {
        return `
          <div class="sim-list">
            <button type="button" class="sim-btn sim-btn-primary" data-action="toggle-permission">
              Camera Permission: ${escapeHtml(state.permissionMode)}
            </button>
          </div>
        `;
      }

      case 'system-updates': {
        return `
          <div class="sim-list">
            <button type="button" class="sim-btn sim-btn-primary" data-action="run-update">
              ${state.updateDone ? 'System & Apps Up to Date' : 'Install Safe Update (Wi-Fi Ready)'}
            </button>
          </div>
        `;
      }

      case 'lock-notifications': {
        return `
          <div class="sim-list">
            <button type="button" class="sim-btn sim-btn-primary" data-action="toggle-lock-privacy">
              ${state.hideLockPreviews ? 'Sensitive Content Hidden on Lock Screen' : 'Hide Sensitive Content on Lock Screen'}
            </button>
          </div>
        `;
      }

      case 'sim-backup': {
        return `
          <div class="sim-list">
            <button type="button" class="sim-btn sim-btn-primary" data-action="run-backup">
              ${state.backupDone ? 'Contacts & Photos Backed Up' : 'Back Up Contacts & Photos Now'}
            </button>
          </div>
        `;
      }

      default: {
        return `
          <div class="sim-list">
            <button type="button" class="sim-btn sim-btn-primary" data-action="complete-practice">
              Practice Step Complete
            </button>
          </div>
        `;
      }
    }
  }

  function render() {
    const lesson = getLesson();
    const titleText = lesson.title[lang] || lesson.title.en;

    container.innerHTML = `
      <div class="sahayak-sim-wrapper" data-lang="${escapeHtml(lang)}">
        <div class="sim-phone-frame">
          <div class="sim-phone-notch" aria-hidden="true"></div>
          <div class="sim-phone-screen">
            <div>
              <div class="sim-screen-header">
                <h3 class="sim-screen-title">${escapeHtml(titleText)}</h3>
                <span class="sim-safe-pill">Safe Practice</span>
              </div>
              <div style="margin-top:12px;">
                ${renderBodyByType(lesson)}
              </div>
            </div>

            <div class="sim-feedback" data-sim-feedback role="status" aria-live="polite">
              Tap a button above to practice safely—nothing on your real phone is changed.
            </div>

            <div class="sim-phone-footer">
              <button type="button" class="sim-reset-btn" data-action="reset-sim">
                Reset Practice
              </button>
            </div>
          </div>
        </div>
      </div>
    `;

    bindEvents();
  }

  function bindEvents() {
    container.querySelectorAll('[data-input]').forEach((input) => {
      input.addEventListener('input', (e) => {
        const key = e.target.getAttribute('data-input');
        state[key] = e.target.value;
      });
    });

    container.querySelectorAll('[data-action]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const action = btn.getAttribute('data-action');
        switch (action) {
          case 'hold-power':
            if (!state.powerOn) {
              state.powerOn = true;
              state.powerMenuOpen = false;
              render();
              setFeedback('Nice job! Your phone is now switched ON.', 'success');
            } else {
              state.powerMenuOpen = true;
              render();
              setFeedback('Power menu opened. Tap Power off safely to turn it off.', 'info');
            }
            break;

          case 'confirm-power-off':
            state.powerOn = false;
            state.powerMenuOpen = false;
            render();
            setFeedback('Phone switched OFF safely. Your contacts and photos are untouched.', 'success');
            break;

          case 'toggle-torch':
            state.torchOn = !state.torchOn;
            render();
            setFeedback(
              state.torchOn
                ? 'Torch is ON. Tap again when finished to save battery.'
                : 'Torch is OFF. Battery is saved.',
              'success'
            );
            break;

          case 'save-contact':
            if (!state.contactName.trim() || !state.contactPhone.trim()) {
              setFeedback('Enter a name and phone number first, then tap Save Contact.', 'guide');
            } else {
              setFeedback(`Saved "${state.contactName.trim()}" in your practice contacts.`, 'success');
            }
            break;

          case 'cycle-brightness':
            state.brightness = state.brightness >= 90 ? 50 : state.brightness + 20;
            render();
            setFeedback(`Brightness set to ${state.brightness}% for comfortable reading.`, 'success');
            break;

          case 'cycle-volume':
            state.volume = state.volume >= 100 ? 60 : state.volume + 20;
            render();
            setFeedback(`Ring volume set to ${state.volume}%.`, 'success');
            break;

          case 'take-photo':
            state.photoTaken = true;
            render();
            setFeedback('Photo clicked and saved to your practice Gallery.', 'success');
            break;

          case 'set-alarm':
            state.alarmSet = true;
            render();
            setFeedback('Daily 8:00 AM reminder saved.', 'success');
            break;

          case 'dial-112':
            state.sosDialed = true;
            setFeedback('In a real emergency, 112 connects to India emergency services.', 'success');
            break;

          case 'find-app':
            setFeedback(
              state.appQuery.trim()
                ? `Found matching app for "${state.appQuery.trim()}".`
                : 'Type a few letters of an app name to find it quickly.',
              state.appQuery.trim() ? 'success' : 'guide'
            );
            break;

          case 'change-wallpaper':
            state.wallpaperName = state.wallpaperName === 'Calm Sky' ? 'Soft Meadow' : 'Calm Sky';
            render();
            setFeedback(`Wallpaper updated to ${state.wallpaperName}.`, 'success');
            break;

          case 'set-pin':
            if (state.pinEntered.trim().length < 4) {
              setFeedback('Enter at least 4 digits for your practice PIN.', 'guide');
            } else {
              setFeedback('Practice screen lock PIN confirmed. Remember to note it safely.', 'success');
            }
            break;

          case 'switch-keypad-lang': {
            const order = ['en', 'kn', 'hi', 'mr', 'bn', 'ta', 'gu'];
            const nextIdx = (order.indexOf(state.keypadLang) + 1) % order.length;
            state.keypadLang = order[nextIdx];
            render();
            setFeedback(`Keypad switched to ${state.keypadLang.toUpperCase()}.`, 'success');
            break;
          }

          case 'toggle-wifi':
            state.wifiConnected = !state.wifiConnected;
            render();
            setFeedback(
              state.wifiConnected ? 'Connected to Home Wi-Fi.' : 'Home Wi-Fi turned off.',
              'success'
            );
            break;

          case 'toggle-hotspot':
            state.hotspotOn = !state.hotspotOn;
            render();
            setFeedback(
              state.hotspotOn ? 'Wi-Fi Hotspot is ON.' : 'Wi-Fi Hotspot is OFF.',
              'success'
            );
            break;

          case 'pick-ad':
            setFeedback(
              'That listing is marked Sponsored / Ad. Skipping ads helps you pick genuine apps safely.',
              'guide'
            );
            break;

          case 'pick-genuine':
            state.selectedAppChoice = 'DigiLocker';
            setFeedback('Great choice! You picked the official app without clicking an ad.', 'success');
            break;

          case 'uninstall-demo-app':
            state.uninstalledApp = true;
            render();
            setFeedback('Unwanted demo app removed cleanly.', 'success');
            break;

          case 'pair-speaker':
            state.bluetoothPaired = !state.bluetoothPaired;
            render();
            setFeedback(
              state.bluetoothPaired
                ? 'Living Room Speaker is paired and ready.'
                : 'Speaker disconnected cleanly.',
              'success'
            );
            break;

          case 'run-safe-search':
            setFeedback(
              state.searchTopic.trim()
                ? `Showing safe results for "${state.searchTopic.trim()}".`
                : 'Type a simple topic like weather or bhajan to search.',
              state.searchTopic.trim() ? 'success' : 'guide'
            );
            break;

          case 'toggle-find-device':
            state.findDeviceOn = !state.findDeviceOn;
            render();
            setFeedback(
              state.findDeviceOn ? 'Find My Device is enabled.' : 'Find My Device is off.',
              'success'
            );
            break;

          case 'run-play-protect':
            state.playProtectScanned = true;
            render();
            setFeedback('Play Protect scan complete: No harmful apps found in this check.', 'success');
            break;

          case 'toggle-permission':
            state.permissionMode =
              state.permissionMode === 'Only while using the app'
                ? "Don't allow"
                : 'Only while using the app';
            render();
            setFeedback(`Permission set to "${state.permissionMode}".`, 'success');
            break;

          case 'run-update':
            state.updateDone = true;
            render();
            setFeedback('Safe update completed.', 'success');
            break;

          case 'toggle-lock-privacy':
            state.hideLockPreviews = !state.hideLockPreviews;
            render();
            setFeedback('Lock-screen notification privacy updated.', 'success');
            break;

          case 'run-backup':
            state.backupDone = true;
            render();
            setFeedback('Contacts and photos backup completed in this practice view.', 'success');
            break;

          case 'reset-sim':
            state = {
              powerOn: true,
              powerMenuOpen: false,
              torchOn: false,
              contactName: '',
              contactPhone: '',
              brightness: 70,
              volume: 75,
              photoTaken: false,
              alarmSet: false,
              sosDialed: false,
              appQuery: '',
              wallpaperName: 'Calm Sky',
              pinEntered: '',
              keypadLang: 'en',
              wifiConnected: false,
              hotspotOn: false,
              selectedAppChoice: '',
              uninstalledApp: false,
              bluetoothPaired: false,
              searchTopic: '',
              findDeviceOn: false,
              playProtectScanned: false,
              permissionMode: 'Only while using the app',
              updateDone: false,
              hideLockPreviews: false,
              backupDone: false
            };
            render();
            break;

          default:
            setFeedback('Practice step completed safely.', 'success');
            break;
        }
      });
    });
  }

  render();

  return {
    setLanguage(nextLang) {
      lang = nextLang || 'en';
      render();
    },
    setLesson(nextLessonId) {
      lessonId = nextLessonId;
      render();
    },
    destroy() {
      container.innerHTML = '';
    }
  };
}