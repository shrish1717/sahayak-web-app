(function (global) {
  'use strict';

  const UI_STRINGS = {
    en: {
      badge: 'Interactive Practice',
      reset: '↻ Practice Again',
      stepPrefix: 'Step',
      wrongHint: 'Gentle hint: Follow the highlighted blue action first.',
      completedTitle: 'Great job! Practice Completed',
      completedBody: 'You completed every step safely. You can now try this on your own phone.'
    },
    hi: {
      badge: 'अभ्यास करें',
      reset: '↻ फिर से अभ्यास करें',
      stepPrefix: 'चरण',
      wrongHint: 'सुझाव: पहले नीले रंग के बटन को दबाएँ।',
      completedTitle: 'शाबाश! अभ्यास पूरा हुआ',
      completedBody: 'आपने सभी चरण सुरक्षित रूप से पूरे कर लिए हैं। अब आप अपने फ़ोन पर यह कर सकते हैं।'
    },
    kn: {
      badge: 'ಅಭ್ಯಾಸ ಮಾಡಿ',
      reset: '↻ ಮತ್ತೆ ಅಭ್ಯಾಸ ಮಾಡಿ',
      stepPrefix: 'ಹಂತ',
      wrongHint: 'ಸಲಹೆ: ಮೊದಲು ನೀಲಿ ಬಣ್ಣದ ಬಟನ್ ಒತ್ತಿರಿ.',
      completedTitle: 'ಅಭಿನಂದನೆಗಳು! ಅಭ್ಯಾಸ ಪೂರ್ಣಗೊಂಡಿದೆ',
      completedBody: 'ನೀವು ಎಲ್ಲಾ ಹಂತಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಪೂರ್ಣಗೊಳಿಸಿದ್ದೀರಿ.'
    },
    mr: {
      badge: 'सराव करा',
      reset: '↻ पुन्हा सराव करा',
      stepPrefix: 'पायरी',
      wrongHint: 'सूचना: आधी निळ्या रंगाचे बटण दाबा.',
      completedTitle: 'छान! सराव पूर्ण झाला',
      completedBody: 'तुम्ही सर्व पायऱ्या सुरक्षितपणे पूर्ण केल्या आहेत.'
    },
    bn: {
      badge: 'অনুশীলন করুন',
      reset: '↻ আবার অনুশীলন করুন',
      stepPrefix: 'ধাপ',
      wrongHint: 'পরামর্শ: আগে নীল রঙের বোতামটি চাপুন।',
      completedTitle: 'দারুণ! অনুশীলন সম্পূর্ণ হয়েছে',
      completedBody: 'আপনি নিরাপদে সব ধাপ সম্পন্ন করেছেন।'
    },
    ta: {
      badge: 'பயிற்சி செய்க',
      reset: '↻ மீண்டும் பயிற்சி செய்க',
      stepPrefix: 'படி',
      wrongHint: 'குறிப்பு: முதலில் நீல நிறப் பொத்தானைத் தட்டவும்.',
      completedTitle: 'நன்று! பயிற்சி முடிந்தது',
      completedBody: 'அனைத்து படிகளையும் பாதுகாப்பாகச் செய்து முடித்துவிட்டீர்கள்.'
    },
    gu: {
      badge: 'પ્રેક્ટિસ કરો',
      reset: '↻ ફરીથી પ્રેક્ટિસ કરો',
      stepPrefix: 'પગલું',
      wrongHint: 'સૂચન: પહેલા વાદળી રંગનું બટન દબાવો.',
      completedTitle: 'ખૂબ સરસ! પ્રેક્ટિસ પૂર્ણ થઈ',
      completedBody: 'તમે બધા પગલાં સુરક્ષિત રીતે પૂર્ણ કર્યા છે.'
    }
  };

  function getT(lang) {
    return UI_STRINGS[lang] || UI_STRINGS.en;
  }

  function playChime() {
    try {
      const audio = new Audio('./src/assets/audio/chime.mp3');
      audio.volume = 0.4;
      audio.play().catch(() => {});
    } catch (_e) {}
  }

  function createGuidedShell(container, lesson, options, config) {
    const lang = (options && options.language) || 'en';
    const t = getT(lang);
    let currentStep = 0;
    let feedbackMsg = '';
    let feedbackType = 'info';

    function render() {
      const total = config.steps.length;
      const isDone = currentStep >= total;
      const activeInstruction = isDone ? t.completedBody : config.steps[currentStep];

      container.innerHTML = `
        <div class="device-sim-wrapper" style="padding: 12px; font-family: 'Plus Jakarta Sans', sans-serif;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <span style="background:#EFF6FF; color:#1E40AF; border:1px solid #1E40AF; padding:4px 10px; border-radius:999px; font-size:0.85rem; font-weight:700;">
              ${t.badge} (${Math.min(currentStep + 1, total)}/${total})
            </span>
            <button type="button" data-sim-reset style="background:#FFFFFF; color:#1C1917; border:1.5px solid #D6D3D1; border-radius:8px; padding:6px 12px; font-size:0.85rem; font-weight:700; cursor:pointer;">
              ${t.reset}
            </button>
          </div>

          <div style="background:${isDone ? '#DCFCE7' : '#EFF6FF'}; border:1.5px solid ${isDone ? '#15803D' : '#1E40AF'}; color:${isDone ? '#14532D' : '#1E3A8A'}; padding:10px 12px; border-radius:10px; margin-bottom:12px; font-size:0.95rem; font-weight:600; line-height:1.5;">
            ${isDone ? `✅ <strong>${t.completedTitle}</strong><br>${t.completedBody}` : `👉 <strong>${t.stepPrefix} ${currentStep + 1}:</strong> ${activeInstruction}`}
          </div>

          <div data-sim-stage></div>

          ${feedbackMsg ? `
            <div style="margin-top:10px; padding:8px 12px; border-radius:8px; font-size:0.9rem; font-weight:600; background:${feedbackType === 'warn' ? '#FEF3C7' : '#F0FDF4'}; color:${feedbackType === 'warn' ? '#92400E' : '#166534'}; border:1px solid ${feedbackType === 'warn' ? '#F59E0B' : '#22C55E'};">
              ${feedbackMsg}
            </div>
          ` : ''}
        </div>
      `;

      container.querySelector('[data-sim-reset]').addEventListener('click', () => {
        currentStep = 0;
        feedbackMsg = '';
        if (typeof config.onReset === 'function') config.onReset();
        render();
      });

      const stageEl = container.querySelector('[data-sim-stage]');
      config.renderStage(stageEl, {
        currentStep,
        isDone,
        advance: (msg) => {
          currentStep += 1;
          feedbackMsg = msg || '';
          feedbackType = 'ok';
          playChime();
          if (currentStep >= total && options && typeof options.onComplete === 'function') {
            options.onComplete();
          }
          render();
        },
        warn: (customHint) => {
          feedbackMsg = customHint || t.wrongHint;
          feedbackType = 'warn';
          render();
        }
      });
    }

    render();
    return {
      updateLanguage: () => render(),
      destroy: () => { container.innerHTML = ''; }
    };
  }

  function btnStyle(isTarget, extra = '') {
    return `display:block; width:100%; min-height:48px; margin:8px 0; padding:10px 14px; border-radius:10px; font-size:0.95rem; font-weight:700; cursor:pointer; text-align:left; border:2px solid ${isTarget ? '#1E40AF' : '#D6D3D1'}; background:${isTarget ? '#1E40AF' : '#FFFFFF'}; color:${isTarget ? '#FFFFFF' : '#1C1917'}; ${extra}`;
  }

  const DEVICE_SIMULATORS = {
    // 1. Power On / Off
    'power-control'(container, lesson, options) {
      return createGuidedShell(container, lesson, options, {
        steps: [
          'Press and hold the side Power button to wake the phone.',
          'Press and hold the side Power button again to open the Power Menu.',
          'Tap "Power off" to shut down safely.'
        ],
        renderStage(stage, ctx) {
          const screenState = ctx.currentStep === 0 ? 'Screen OFF (Black)' : ctx.currentStep === 1 ? 'Home Screen ON' : ctx.currentStep === 2 ? 'Power Menu Open' : 'Phone Safely Powered Off';
          stage.innerHTML = `
            <div style="background:${ctx.currentStep === 0 || ctx.isDone ? '#1C1917' : '#F8FAFC'}; color:${ctx.currentStep === 0 || ctx.isDone ? '#F8FAFC' : '#1C1917'}; border:2px solid #CBD5E1; border-radius:14px; padding:16px; text-align:center;">
              <div style="font-size:1rem; font-weight:700; margin-bottom:12px;">📱 ${screenState}</div>
              <button type="button" data-power-btn style="${btnStyle(ctx.currentStep === 0 || ctx.currentStep === 1)}">🔘 Hold Side Power Button</button>
              ${ctx.currentStep >= 2 ? `<button type="button" data-power-off style="${btnStyle(ctx.currentStep === 2, 'background:#B91C1C;border-color:#B91C1C;color:#FFFFFF;')}">⏻ Power off</button>` : ''}
            </div>
          `;
          stage.querySelector('[data-power-btn]').addEventListener('click', () => {
            if (ctx.currentStep === 0) ctx.advance('Screen turned ON!');
            else if (ctx.currentStep === 1) ctx.advance('Power menu appeared on screen.');
            else ctx.warn('Now tap "Power off" on the screen.');
          });
          const offBtn = stage.querySelector('[data-power-off]');
          if (offBtn) {
            offBtn.addEventListener('click', () => {
              if (ctx.currentStep === 2) ctx.advance('Phone switched off safely!');
            });
          }
        }
      });
    },

    // 2. Torch / Flashlight
    'torch-control'(container, lesson, options) {
      return createGuidedShell(container, lesson, options, {
        steps: [
          'Swipe down (tap below) to open Quick Settings.',
          'Tap "Flashlight" to turn the torch ON.',
          'Tap "Flashlight" again to turn it OFF and save battery.'
        ],
        renderStage(stage, ctx) {
          const torchOn = ctx.currentStep === 2;
          stage.innerHTML = `
            <div style="background:${torchOn ? '#FEF9C3' : '#F8FAFC'}; border:2px solid ${torchOn ? '#EAB308' : '#CBD5E1'}; border-radius:14px; padding:14px;">
              ${ctx.currentStep === 0
                ? `<button type="button" data-swipe style="${btnStyle(true)}">⬇️ Swipe Down Quick Settings</button>`
                : `<div style="text-align:center; font-weight:700; margin-bottom:10px;">${torchOn ? '🔦 Flashlight is ON (Bright)' : '🌑 Flashlight is OFF'}</div>
                   <button type="button" data-torch style="${btnStyle(ctx.currentStep === 1 || ctx.currentStep === 2)}">🔦 Flashlight / Torch</button>`}
            </div>
          `;
          const swipe = stage.querySelector('[data-swipe]');
          if (swipe) swipe.addEventListener('click', () => ctx.advance('Quick Settings opened!'));
          const torch = stage.querySelector('[data-torch]');
          if (torch) {
            torch.addEventListener('click', () => {
              if (ctx.currentStep === 1) ctx.advance('Torch turned ON!');
              else if (ctx.currentStep === 2) ctx.advance('Torch turned OFF—battery saved!');
            });
          }
        }
      });
    },

    // 3. Saving a Contact
    'dialer-contacts'(container, lesson, options) {
      return createGuidedShell(container, lesson, options, {
        steps: [
          'Tap "Enter 10-Digit Number" on the Phone keypad.',
          'Tap "Create new contact".',
          'Tap "Save Contact (Dr. Sharma)" to store it.'
        ],
        renderStage(stage, ctx) {
          stage.innerHTML = `
            <div style="background:#F8FAFC; border:2px solid #CBD5E1; border-radius:14px; padding:14px;">
              <div style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:8px; padding:10px; font-size:1.1rem; font-weight:700; text-align:center; margin-bottom:10px;">
                ${ctx.currentStep === 0 ? '📞 Keypad Ready' : '📞 98765 43210'}
              </div>
              ${ctx.currentStep === 0 ? `<button type="button" data-s1 style="${btnStyle(true)}">🔢 Type 98765 43210</button>` : ''}
              ${ctx.currentStep === 1 ? `<button type="button" data-s2 style="${btnStyle(true)}">➕ Create new contact</button>` : ''}
              ${ctx.currentStep >= 2 ? `<button type="button" data-s3 style="${btnStyle(ctx.currentStep === 2, 'background:#15803D;border-color:#15803D;color:#FFFFFF;')}">💾 Save ("Dr. Sharma")</button>` : ''}
            </div>
          `;
          const b1 = stage.querySelector('[data-s1]');
          if (b1) b1.addEventListener('click', () => ctx.advance('10-digit number entered.'));
          const b2 = stage.querySelector('[data-s2]');
          if (b2) b2.addEventListener('click', () => ctx.advance('New contact card opened.'));
          const b3 = stage.querySelector('[data-s3]');
          if (b3) b3.addEventListener('click', () => { if (ctx.currentStep === 2) ctx.advance('Saved "Dr. Sharma" to Contacts!'); });
        }
      });
    },

    // 4. Brightness, Volume & Ringtone
    'display-sound'(container, lesson, options) {
      return createGuidedShell(container, lesson, options, {
        steps: [
          'Tap "Increase Brightness" for clear outdoor reading.',
          'Tap "Raise Ring Volume" so calls are loud.',
          'Tap "Select Clear Ringtone" to confirm.'
        ],
        renderStage(stage, ctx) {
          stage.innerHTML = `
            <div style="background:${ctx.currentStep >= 1 ? '#FFFFFF' : '#E2E8F0'}; border:2px solid #CBD5E1; border-radius:14px; padding:14px;">
              <button type="button" data-s1 style="${btnStyle(ctx.currentStep === 0)}">☀️ Increase Brightness (${ctx.currentStep >= 1 ? '85%' : '30%'})</button>
              <button type="button" data-s2 style="${btnStyle(ctx.currentStep === 1)}">🔊 Raise Ring Volume (${ctx.currentStep >= 2 ? 'Max' : 'Low'})</button>
              <button type="button" data-s3 style="${btnStyle(ctx.currentStep === 2)}">🎵 Phone ringtone: Classic Bell</button>
            </div>
          `;
          stage.querySelector('[data-s1]').addEventListener('click', () => ctx.currentStep === 0 ? ctx.advance('Screen brightness raised!') : ctx.warn());
          stage.querySelector('[data-s2]').addEventListener('click', () => ctx.currentStep === 1 ? ctx.advance('Ringtone volume is now loud and clear.') : ctx.warn());
          stage.querySelector('[data-s3]').addEventListener('click', () => ctx.currentStep === 2 ? ctx.advance('Clear ringtone selected!') : ctx.warn());
        }
      });
    },

    // 5. Camera & Gallery
    'camera-photos'(container, lesson, options) {
      return createGuidedShell(container, lesson, options, {
        steps: [
          'Tap the "Camera" app icon.',
          'Tap the large "Shutter" button to take a photo.',
          'Tap "Photos / Gallery" to view your saved picture.'
        ],
        renderStage(stage, ctx) {
          stage.innerHTML = `
            <div style="background:#F8FAFC; border:2px solid #CBD5E1; border-radius:14px; padding:14px; text-align:center;">
              <div style="background:#DBEAFE; border-radius:10px; padding:18px; margin-bottom:10px; font-size:1.1rem; font-weight:700;">
                ${ctx.currentStep === 0 ? '📱 Home Screen' : ctx.currentStep === 1 ? '🌺 Live Camera Viewfinder' : ctx.currentStep === 2 ? '📸 Photo Captured!' : '🖼️ Gallery: Family & Flowers.jpg'}
              </div>
              ${ctx.currentStep === 0 ? `<button type="button" data-s1 style="${btnStyle(true)}">📷 Open Camera</button>` : ''}
              ${ctx.currentStep === 1 ? `<button type="button" data-s2 style="${btnStyle(true)}">⚪ Tap Shutter Button</button>` : ''}
              ${ctx.currentStep >= 2 ? `<button type="button" data-s3 style="${btnStyle(ctx.currentStep === 2)}">🖼️ Open Photos / Gallery</button>` : ''}
            </div>
          `;
          const s1 = stage.querySelector('[data-s1]');
          if (s1) s1.addEventListener('click', () => ctx.advance('Camera opened!'));
          const s2 = stage.querySelector('[data-s2]');
          if (s2) s2.addEventListener('click', () => ctx.advance('Photo clicked!'));
          const s3 = stage.querySelector('[data-s3]');
          if (s3) s3.addEventListener('click', () => { if (ctx.currentStep === 2) ctx.advance('Viewing photo in Gallery!'); });
        }
      });
    },

    // 6. Alarms & Medicine Reminders
    'alarm-reminder'(container, lesson, options) {
      return createGuidedShell(container, lesson, options, {
        steps: [
          'Open "Clock" and tap "+ Add Alarm".',
          'Select "08:00 AM — Morning Medicine".',
          'Tap "Save" with Daily Repeat ON.'
        ],
        renderStage(stage, ctx) {
          stage.innerHTML = `
            <div style="background:#F8FAFC; border:2px solid #CBD5E1; border-radius:14px; padding:14px;">
              ${ctx.currentStep === 0 ? `<button type="button" data-s1 style="${btnStyle(true)}">⏰ Clock → + Add Alarm</button>` : ''}
              ${ctx.currentStep === 1 ? `<button type="button" data-s2 style="${btnStyle(true)}">💊 Set 08:00 AM (Morning Medicine)</button>` : ''}
              ${ctx.currentStep >= 2 ? `<button type="button" data-s3 style="${btnStyle(ctx.currentStep === 2, 'background:#15803D;border-color:#15803D;color:#FFFFFF;')}">✅ Repeat Daily → Save</button>` : ''}
            </div>
          `;
          const s1 = stage.querySelector('[data-s1]');
          if (s1) s1.addEventListener('click', () => ctx.advance('Alarm time picker opened.'));
          const s2 = stage.querySelector('[data-s2]');
          if (s2) s2.addEventListener('click', () => ctx.advance('08:00 AM medicine time chosen.'));
          const s3 = stage.querySelector('[data-s3]');
          if (s3) s3.addEventListener('click', () => { if (ctx.currentStep === 2) ctx.advance('Daily 08:00 AM reminder saved!'); });
        }
      });
    },

    // 7. Emergency 112 & SOS
    'emergency-sos'(container, lesson, options) {
      return createGuidedShell(container, lesson, options, {
        steps: [
          'Tap "Emergency call / SOS" on the Lock Screen.',
          'Dial "112" on the emergency keypad.',
          'Tap the green "Call" button (Safe Demo Mode).'
        ],
        renderStage(stage, ctx) {
          stage.innerHTML = `
            <div style="background:#FEF2F2; border:2px solid #FCA5A5; border-radius:14px; padding:14px;">
              ${ctx.currentStep === 0 ? `<button type="button" data-s1 style="${btnStyle(true, 'background:#B91C1C;border-color:#B91C1C;color:#FFFFFF;')}">🆘 Emergency call / SOS</button>` : ''}
              ${ctx.currentStep === 1 ? `<button type="button" data-s2 style="${btnStyle(true)}">🔢 Dial 112</button>` : ''}
              ${ctx.currentStep >= 2 ? `<button type="button" data-s3 style="${btnStyle(ctx.currentStep === 2, 'background:#15803D;border-color:#15803D;color:#FFFFFF;')}">📞 Call 112 (Practice Demo)</button>` : ''}
            </div>
          `;
          const s1 = stage.querySelector('[data-s1]');
          if (s1) s1.addEventListener('click', () => ctx.advance('Emergency dialer opened.'));
          const s2 = stage.querySelector('[data-s2]');
          if (s2) s2.addEventListener('click', () => ctx.advance('112 entered on keypad.'));
          const s3 = stage.querySelector('[data-s3]');
          if (s3) s3.addEventListener('click', () => { if (ctx.currentStep === 2) ctx.advance('Demo 112 emergency call practiced safely!'); });
        }
      });
    },

    // 8. Finding Installed App
    'app-search'(container, lesson, options) {
      return createGuidedShell(container, lesson, options, {
        steps: [
          'Swipe up to open All Apps.',
          'Tap the "Search" bar and type "You".',
          'Tap the "YouTube" icon to open it.'
        ],
        renderStage(stage, ctx) {
          stage.innerHTML = `
            <div style="background:#F8FAFC; border:2px solid #CBD5E1; border-radius:14px; padding:14px;">
              ${ctx.currentStep === 0 ? `<button type="button" data-s1 style="${btnStyle(true)}">⬆️ Swipe Up for App Drawer</button>` : ''}
              ${ctx.currentStep === 1 ? `<button type="button" data-s2 style="${btnStyle(true)}">🔍 Tap Search & Type "You"</button>` : ''}
              ${ctx.currentStep >= 2 ? `<button type="button" data-s3 style="${btnStyle(ctx.currentStep === 2)}">▶️ Open YouTube</button>` : ''}
            </div>
          `;
          const s1 = stage.querySelector('[data-s1]');
          if (s1) s1.addEventListener('click', () => ctx.advance('App drawer opened.'));
          const s2 = stage.querySelector('[data-s2]');
          if (s2) s2.addEventListener('click', () => ctx.advance('Found YouTube in search results!'));
          const s3 = stage.querySelector('[data-s3]');
          if (s3) s3.addEventListener('click', () => { if (ctx.currentStep === 2) ctx.advance('YouTube opened directly!'); });
        }
      });
    },

    // 9. Changing Wallpaper
    'wallpaper-picker'(container, lesson, options) {
      return createGuidedShell(container, lesson, options, {
        steps: [
          'Open Settings → "Wallpaper".',
          'Pick a calm, uncluttered picture.',
          'Tap "Set wallpaper → Both".'
        ],
        renderStage(stage, ctx) {
          stage.innerHTML = `
            <div style="background:${ctx.isDone ? '#ECFDF5' : '#F8FAFC'}; border:2px solid #CBD5E1; border-radius:14px; padding:14px;">
              ${ctx.currentStep === 0 ? `<button type="button" data-s1 style="${btnStyle(true)}">🖼️ Settings → Wallpaper</button>` : ''}
              ${ctx.currentStep === 1 ? `<button type="button" data-s2 style="${btnStyle(true)}">🌿 Choose Calm Nature Wallpaper</button>` : ''}
              ${ctx.currentStep >= 2 ? `<button type="button" data-s3 style="${btnStyle(ctx.currentStep === 2)}">✅ Set wallpaper → Both</button>` : ''}
            </div>
          `;
          const s1 = stage.querySelector('[data-s1]');
          if (s1) s1.addEventListener('click', () => ctx.advance('Wallpaper gallery opened.'));
          const s2 = stage.querySelector('[data-s2]');
          if (s2) s2.addEventListener('click', () => ctx.advance('Calm picture selected.'));
          const s3 = stage.querySelector('[data-s3]');
          if (s3) s3.addEventListener('click', () => { if (ctx.currentStep === 2) ctx.advance('New wallpaper applied!'); });
        }
      });
    },

    // 10. Screen Lock (PIN & Fingerprint)
    'screen-lock'(container, lesson, options) {
      return createGuidedShell(container, lesson, options, {
        steps: [
          'Open Settings → "Security" → "Screen lock".',
          'Choose "PIN", enter 2580 twice, and tap "Confirm".',
          'Touch the "Fingerprint" sensor to finish.'
        ],
        renderStage(stage, ctx) {
          stage.innerHTML = `
            <div style="background:#F8FAFC; border:2px solid #CBD5E1; border-radius:14px; padding:14px;">
              ${ctx.currentStep === 0 ? `<button type="button" data-s1 style="${btnStyle(true)}">🔒 Security → Screen lock</button>` : ''}
              ${ctx.currentStep === 1 ? `<button type="button" data-s2 style="${btnStyle(true)}">🔢 Set PIN (2580) → Confirm</button>` : ''}
              ${ctx.currentStep >= 2 ? `<button type="button" data-s3 style="${btnStyle(ctx.currentStep === 2)}">👆 Touch Fingerprint Sensor</button>` : ''}
            </div>
          `;
          const s1 = stage.querySelector('[data-s1]');
          if (s1) s1.addEventListener('click', () => ctx.advance('Screen lock options opened.'));
          const s2 = stage.querySelector('[data-s2]');
          if (s2) s2.addEventListener('click', () => ctx.advance('4-digit PIN confirmed!'));
          const s3 = stage.querySelector('[data-s3]');
          if (s3) s3.addEventListener('click', () => { if (ctx.currentStep === 2) ctx.advance('Fingerprint & PIN lock active!'); });
        }
      });
    },

    // 11. Keypad Languages
    'keypad-language'(container, lesson, options) {
      return createGuidedShell(container, lesson, options, {
        steps: [
          'Open Settings → "Languages & input" → "Add keyboard".',
          'Pick your regional language and tap "Done".',
          'Tap the "🌐 Globe" key on the keyboard to switch languages.'
        ],
        renderStage(stage, ctx) {
          stage.innerHTML = `
            <div style="background:#F8FAFC; border:2px solid #CBD5E1; border-radius:14px; padding:14px;">
              ${ctx.currentStep === 0 ? `<button type="button" data-s1 style="${btnStyle(true)}">⌨️ Languages & input → Add keyboard</button>` : ''}
              ${ctx.currentStep === 1 ? `<button type="button" data-s2 style="${btnStyle(true)}">🇮🇳 Add हिन्दी / ಕನ್ನಡ → Done</button>` : ''}
              ${ctx.currentStep >= 2 ? `<button type="button" data-s3 style="${btnStyle(ctx.currentStep === 2)}">🌐 Tap Globe Key (ABC ↔ अ आ / ಅ ಆ)</button>` : ''}
            </div>
          `;
          const s1 = stage.querySelector('[data-s1]');
          if (s1) s1.addEventListener('click', () => ctx.advance('Keyboard languages opened.'));
          const s2 = stage.querySelector('[data-s2]');
          if (s2) s2.addEventListener('click', () => ctx.advance('Regional keyboard added!'));
          const s3 = stage.querySelector('[data-s3]');
          if (s3) s3.addEventListener('click', () => { if (ctx.currentStep === 2) ctx.advance('Switched keyboard language smoothly!'); });
        }
      });
    },
    // =======================================================================
    // CATEGORY 2: INTERNET, APPS & DEVICE CONNECTIONS (5 Lessons)
    // =======================================================================

    // 1. Connecting to Wi-Fi and Using Mobile Hotspot
    'wifi-hotspot'(container, lesson, options) {
      return createGuidedShell(container, lesson, options, {
        steps: [
          'Open Settings → "Wi-Fi" and turn Wi-Fi ON.',
          'Tap "Home_WiFi_5G", enter the password, and tap "Connect".',
          'Open "Hotspot & tethering" and turn on "Wi-Fi hotspot" to share internet.'
        ],
        renderStage(stage, ctx) {
          stage.innerHTML = `
            <div style="background:#F8FAFC; border:2px solid #CBD5E1; border-radius:14px; padding:14px;">
              <div style="font-weight:700; margin-bottom:10px;">
                ${ctx.currentStep === 0 ? '📶 Wi-Fi: OFF' : ctx.currentStep === 1 ? '📶 Wi-Fi: ON (Select Network)' : ctx.currentStep === 2 ? '✅ Connected to Home_WiFi_5G' : '📡 Wi-Fi Connected + Hotspot Active'}
              </div>
              ${ctx.currentStep === 0 ? `<button type="button" data-s1 style="${btnStyle(true)}">📶 Settings → Turn Wi-Fi ON</button>` : ''}
              ${ctx.currentStep === 1 ? `<button type="button" data-s2 style="${btnStyle(true)}">🔑 Select "Home_WiFi_5G" → Connect</button>` : ''}
              ${ctx.currentStep >= 2 ? `<button type="button" data-s3 style="${btnStyle(ctx.currentStep === 2, 'background:#15803D;border-color:#15803D;color:#FFFFFF;')}">📡 Hotspot & tethering → Wi-Fi hotspot ON</button>` : ''}
            </div>
          `;
          const s1 = stage.querySelector('[data-s1]');
          if (s1) s1.addEventListener('click', () => ctx.advance('Wi-Fi turned ON!'));
          const s2 = stage.querySelector('[data-s2]');
          if (s2) s2.addEventListener('click', () => ctx.advance('Connected to Home_WiFi_5G!'));
          const s3 = stage.querySelector('[data-s3]');
          if (s3) s3.addEventListener('click', () => { if (ctx.currentStep === 2) ctx.advance('Wi-Fi & Mobile Hotspot practiced safely!'); });
        }
      });
    },

    // 2. Installing a Safe App Without Clicking Ads
    'play-store-safe'(container, lesson, options) {
      return createGuidedShell(container, lesson, options, {
        steps: [
          'Open the official "Google Play Store" app.',
          'Tap "Search" and skip the item marked "Sponsored / Ad".',
          'Tap "Install" on the genuine official app.'
        ],
        renderStage(stage, ctx) {
          stage.innerHTML = `
            <div style="background:#F8FAFC; border:2px solid #CBD5E1; border-radius:14px; padding:14px;">
              ${ctx.currentStep === 0 ? `<button type="button" data-s1 style="${btnStyle(true)}">▶️ Open Google Play Store</button>` : ''}
              ${ctx.currentStep === 1 ? `<button type="button" data-s2 style="${btnStyle(true)}">🔍 Tap Search (Skip Sponsored Ads)</button>` : ''}
              ${ctx.currentStep >= 2 ? `
                <button type="button" data-ad style="${btnStyle(false, 'background:#FEF2F2;border-color:#FCA5A5;color:#991B1B;')}">⚠️ Sponsored • Fast Win Cash App (Ad)</button>
                <button type="button" data-s3 style="${btnStyle(ctx.currentStep === 2, 'background:#15803D;border-color:#15803D;color:#FFFFFF;')}">✅ Official App (4.6★) → Install</button>
              ` : ''}
            </div>
          `;
          const s1 = stage.querySelector('[data-s1]');
          if (s1) s1.addEventListener('click', () => ctx.advance('Official Play Store opened.'));
          const s2 = stage.querySelector('[data-s2]');
          if (s2) s2.addEventListener('click', () => ctx.advance('Search results loaded—watch out for Sponsored ads!'));
          const ad = stage.querySelector('[data-ad]');
          if (ad) ad.addEventListener('click', () => ctx.warn('Careful! That one says "Sponsored" (an ad). Tap the green Official App button below it.'));
          const s3 = stage.querySelector('[data-s3]');
          if (s3) s3.addEventListener('click', () => { if (ctx.currentStep === 2) ctx.advance('Genuine app installed safely!'); });
        }
      });
    },

    // 3. Removing an Unwanted App Safely
    'uninstall-app'(container, lesson, options) {
      return createGuidedShell(container, lesson, options, {
        steps: [
          'Press and hold the unwanted app icon until a small menu opens.',
          'Tap "Uninstall" from the pop-up menu.',
          'Tap "OK" to confirm and free up phone space.'
        ],
        renderStage(stage, ctx) {
          stage.innerHTML = `
            <div style="background:#F8FAFC; border:2px solid #CBD5E1; border-radius:14px; padding:14px;">
              ${ctx.currentStep === 0 ? `<button type="button" data-s1 style="${btnStyle(true)}">🎮 Press & Hold Unwanted Game Icon</button>` : ''}
              ${ctx.currentStep === 1 ? `<button type="button" data-s2 style="${btnStyle(true, 'background:#B91C1C;border-color:#B91C1C;color:#FFFFFF;')}">🗑️ Tap Uninstall</button>` : ''}
              ${ctx.currentStep >= 2 ? `<button type="button" data-s3 style="${btnStyle(ctx.currentStep === 2)}">✔️ Confirm "OK" (Frees 120 MB)</button>` : ''}
            </div>
          `;
          const s1 = stage.querySelector('[data-s1]');
          if (s1) s1.addEventListener('click', () => ctx.advance('App options menu opened.'));
          const s2 = stage.querySelector('[data-s2]');
          if (s2) s2.addEventListener('click', () => ctx.advance('Uninstall confirmation box appeared.'));
          const s3 = stage.querySelector('[data-s3]');
          if (s3) s3.addEventListener('click', () => { if (ctx.currentStep === 2) ctx.advance('Unwanted app removed cleanly!'); });
        }
      });
    },

    // 4. Connecting Bluetooth Speakers or Earphones
    'bluetooth-pair'(container, lesson, options) {
      return createGuidedShell(container, lesson, options, {
        steps: [
          'Turn ON your Bluetooth speaker so its pairing light blinks.',
          'Open Settings → "Bluetooth" and switch Bluetooth ON.',
          'Tap "Pair new device" → select your speaker → tap "Pair".'
        ],
        renderStage(stage, ctx) {
          stage.innerHTML = `
            <div style="background:#F8FAFC; border:2px solid #CBD5E1; border-radius:14px; padding:14px;">
              ${ctx.currentStep === 0 ? `<button type="button" data-s1 style="${btnStyle(true)}">🔊 Switch ON Bluetooth Speaker</button>` : ''}
              ${ctx.currentStep === 1 ? `<button type="button" data-s2 style="${btnStyle(true)}">ᛒ Settings → Turn Bluetooth ON</button>` : ''}
              ${ctx.currentStep >= 2 ? `<button type="button" data-s3 style="${btnStyle(ctx.currentStep === 2, 'background:#15803D;border-color:#15803D;color:#FFFFFF;')}">🎧 Pair new device → "Home Speaker" → Pair</button>` : ''}
            </div>
          `;
          const s1 = stage.querySelector('[data-s1]');
          if (s1) s1.addEventListener('click', () => ctx.advance('Speaker is ready to pair!'));
          const s2 = stage.querySelector('[data-s2]');
          if (s2) s2.addEventListener('click', () => ctx.advance('Phone Bluetooth turned ON.'));
          const s3 = stage.querySelector('[data-s3]');
          if (s3) s3.addEventListener('click', () => { if (ctx.currentStep === 2) ctx.advance('Bluetooth speaker paired and connected!'); });
        }
      });
    },

    // 5. Searching Safely on Google and YouTube
    'safe-search'(container, lesson, options) {
      return createGuidedShell(container, lesson, options, {
        steps: [
          'Open "Google" or "YouTube" and tap the "Search" box.',
          'Search simple words ("Morning Bhajans") without clicking prize pop-ups.',
          'Choose a trusted channel and practice tapping "Back" to return.'
        ],
        renderStage(stage, ctx) {
          stage.innerHTML = `
            <div style="background:#F8FAFC; border:2px solid #CBD5E1; border-radius:14px; padding:14px;">
              ${ctx.currentStep === 0 ? `<button type="button" data-s1 style="${btnStyle(true)}">🔍 Open Google / YouTube → Tap Search</button>` : ''}
              ${ctx.currentStep === 1 ? `
                <button type="button" data-popup style="${btnStyle(false, 'background:#FEF2F2;border-color:#FCA5A5;color:#991B1B;')}">🎁 Pop-up: "Congratulations! Click to Claim Prize!"</button>
                <button type="button" data-s2 style="${btnStyle(true)}">🎤 Search "Morning Bhajans"</button>
              ` : ''}
              ${ctx.currentStep >= 2 ? `<button type="button" data-s3 style="${btnStyle(ctx.currentStep === 2)}">✅ Open Trusted Result → Tap Back</button>` : ''}
            </div>
          `;
          const s1 = stage.querySelector('[data-s1]');
          if (s1) s1.addEventListener('click', () => ctx.advance('Search box ready.'));
          const pop = stage.querySelector('[data-popup]');
          if (pop) pop.addEventListener('click', () => ctx.warn('Never tap prize pop-ups! Tap "Search Morning Bhajans" below instead.'));
          const s2 = stage.querySelector('[data-s2]');
          if (s2) s2.addEventListener('click', () => ctx.advance('Safe search results shown!'));
          const s3 = stage.querySelector('[data-s3]');
          if (s3) s3.addEventListener('click', () => { if (ctx.currentStep === 2) ctx.advance('Searched safely and returned using Back!'); });
        }
      });
    },

    // =======================================================================
    // CATEGORY 6: MOBILE PHONE SECURITY & DEVICE PROTECTION (6 Lessons)
    // =======================================================================

    // 1. Turning On Find My Device
    'find-device'(container, lesson, options) {
      return createGuidedShell(container, lesson, options, {
        steps: [
          'Open Settings → "Security" (or "Google") → "Find My Device".',
          'Turn ON "Find My Device".',
          'Keep "Location" turned ON so the map position stays accurate.'
        ],
        renderStage(stage, ctx) {
          stage.innerHTML = `
            <div style="background:#F8FAFC; border:2px solid #CBD5E1; border-radius:14px; padding:14px;">
              ${ctx.currentStep === 0 ? `<button type="button" data-s1 style="${btnStyle(true)}">⚙️ Settings → Security → Find My Device</button>` : ''}
              ${ctx.currentStep === 1 ? `<button type="button" data-s2 style="${btnStyle(true)}">📍 Turn ON Find My Device</button>` : ''}
              ${ctx.currentStep >= 2 ? `<button type="button" data-s3 style="${btnStyle(ctx.currentStep === 2, 'background:#15803D;border-color:#15803D;color:#FFFFFF;')}">🗺️ Confirm Location is ON</button>` : ''}
            </div>
          `;
          const s1 = stage.querySelector('[data-s1]');
          if (s1) s1.addEventListener('click', () => ctx.advance('Find My Device screen opened.'));
          const s2 = stage.querySelector('[data-s2]');
          if (s2) s2.addEventListener('click', () => ctx.advance('Find My Device enabled!'));
          const s3 = stage.querySelector('[data-s3]');
          if (s3) s3.addEventListener('click', () => { if (ctx.currentStep === 2) ctx.advance('Your phone can now be located or rung if misplaced!'); });
        }
      });
    },

    // 2. Checking Google Play Protect for Virus Safety
    'play-protect'(container, lesson, options) {
      return createGuidedShell(container, lesson, options, {
        steps: [
          'Open "Google Play Store" and tap your Profile icon in the top-right corner.',
          'Tap "Play Protect" from the menu.',
          'Tap "Scan" to check your apps for virus safety.'
        ],
        renderStage(stage, ctx) {
          stage.innerHTML = `
            <div style="background:#F8FAFC; border:2px solid #CBD5E1; border-radius:14px; padding:14px;">
              ${ctx.currentStep === 0 ? `<button type="button" data-s1 style="${btnStyle(true)}">👤 Play Store → Tap Profile Icon</button>` : ''}
              ${ctx.currentStep === 1 ? `<button type="button" data-s2 style="${btnStyle(true)}">🛡️ Tap Play Protect</button>` : ''}
              ${ctx.currentStep >= 2 ? `<button type="button" data-s3 style="${btnStyle(ctx.currentStep === 2, 'background:#15803D;border-color:#15803D;color:#FFFFFF;')}">🔍 Tap Scan (Checks All Apps)</button>` : ''}
            </div>
          `;
          const s1 = stage.querySelector('[data-s1]');
          if (s1) s1.addEventListener('click', () => ctx.advance('Account menu opened.'));
          const s2 = stage.querySelector('[data-s2]');
          if (s2) s2.addEventListener('click', () => ctx.advance('Google Play Protect opened.'));
          const s3 = stage.querySelector('[data-s3]');
          if (s3) s3.addEventListener('click', () => { if (ctx.currentStep === 2) ctx.advance('Scan complete: No harmful apps found!'); });
        }
      });
    },

    // 3. Managing App Permissions (Camera, Mic, Location)
    'app-permissions'(container, lesson, options) {
      return createGuidedShell(container, lesson, options, {
        steps: [
          'Open Settings → "Apps" and select a sample app ("Torch App").',
          'Tap "Permissions" to see what sensors it asks for.',
          'Choose "Don’t allow" for unnecessary Location/Mic access.'
        ],
        renderStage(stage, ctx) {
          stage.innerHTML = `
            <div style="background:#F8FAFC; border:2px solid #CBD5E1; border-radius:14px; padding:14px;">
              ${ctx.currentStep === 0 ? `<button type="button" data-s1 style="${btnStyle(true)}">📱 Settings → Apps → Select "Torch App"</button>` : ''}
              ${ctx.currentStep === 1 ? `<button type="button" data-s2 style="${btnStyle(true)}">🔐 Tap Permissions (Camera, Mic, Location)</button>` : ''}
              ${ctx.currentStep >= 2 ? `<button type="button" data-s3 style="${btnStyle(ctx.currentStep === 2, 'background:#15803D;border-color:#15803D;color:#FFFFFF;')}">🚫 Location & Mic → Tap "Don’t allow"</button>` : ''}
            </div>
          `;
          const s1 = stage.querySelector('[data-s1]');
          if (s1) s1.addEventListener('click', () => ctx.advance('App info opened.'));
          const s2 = stage.querySelector('[data-s2]');
          if (s2) s2.addEventListener('click', () => ctx.advance('Permissions list opened.'));
          const s3 = stage.querySelector('[data-s3]');
          if (s3) s3.addEventListener('click', () => { if (ctx.currentStep === 2) ctx.advance('Unnecessary permissions blocked safely!'); });
        }
      });
    },

    // 4. Installing Safe Phone and App Updates
    'system-updates'(container, lesson, options) {
      return createGuidedShell(container, lesson, options, {
        steps: [
          'Check that Wi-Fi is connected and battery is above 50%.',
          'Open Settings → "System update" (or "Software update").',
          'Tap "Download and install" to update safely.'
        ],
        renderStage(stage, ctx) {
          stage.innerHTML = `
            <div style="background:#F8FAFC; border:2px solid #CBD5E1; border-radius:14px; padding:14px;">
              ${ctx.currentStep === 0 ? `<button type="button" data-s1 style="${btnStyle(true)}">🔋 Verify Wi-Fi ON & Battery 82%</button>` : ''}
              ${ctx.currentStep === 1 ? `<button type="button" data-s2 style="${btnStyle(true)}">⚙️ Settings → System update</button>` : ''}
              ${ctx.currentStep >= 2 ? `<button type="button" data-s3 style="${btnStyle(ctx.currentStep === 2, 'background:#15803D;border-color:#15803D;color:#FFFFFF;')}">⬇️ Tap "Download and install"</button>` : ''}
            </div>
          `;
          const s1 = stage.querySelector('[data-s1]');
          if (s1) s1.addEventListener('click', () => ctx.advance('Wi-Fi and battery ready for update!'));
          const s2 = stage.querySelector('[data-s2]');
          if (s2) s2.addEventListener('click', () => ctx.advance('Security update found!'));
          const s3 = stage.querySelector('[data-s3]');
          if (s3) s3.addEventListener('click', () => { if (ctx.currentStep === 2) ctx.advance('Phone & security patches updated!'); });
        }
      });
    },

    // 5. Hiding Private Messages on the Lock Screen
    'lock-notifications'(container, lesson, options) {
      return createGuidedShell(container, lesson, options, {
        steps: [
          'Open Settings → "Notifications" (or "Lock screen").',
          'Tap "Notifications on lock screen".',
          'Choose "Hide sensitive content" so OTPs stay private until unlocked.'
        ],
        renderStage(stage, ctx) {
          stage.innerHTML = `
            <div style="background:#F8FAFC; border:2px solid #CBD5E1; border-radius:14px; padding:14px;">
              ${ctx.currentStep === 0 ? `<button type="button" data-s1 style="${btnStyle(true)}">🔔 Settings → Notifications / Lock screen</button>` : ''}
              ${ctx.currentStep === 1 ? `<button type="button" data-s2 style="${btnStyle(true)}">📲 Tap "Notifications on lock screen"</button>` : ''}
              ${ctx.currentStep >= 2 ? `<button type="button" data-s3 style="${btnStyle(ctx.currentStep === 2, 'background:#15803D;border-color:#15803D;color:#FFFFFF;')}">🙈 Select "Hide sensitive content"</button>` : ''}
            </div>
          `;
          const s1 = stage.querySelector('[data-s1]');
          if (s1) s1.addEventListener('click', () => ctx.advance('Notification settings opened.'));
          const s2 = stage.querySelector('[data-s2]');
          if (s2) s2.addEventListener('click', () => ctx.advance('Lock-screen options shown.'));
          const s3 = stage.querySelector('[data-s3]');
          if (s3) s3.addEventListener('click', () => { if (ctx.currentStep === 2) ctx.advance('Bank OTPs & private messages are now hidden on Lock Screen!'); });
        }
      });
    },

    // 6. Protecting Your SIM and Backing Up Contacts & Photos
    'sim-backup'(container, lesson, options) {
      return createGuidedShell(container, lesson, options, {
        steps: [
          'Open Settings → "Security" → "SIM card lock" to protect your SIM.',
          'Open Settings → "System" → "Backup" and tap "Back up now".',
          'Turn ON "Google Photos" backup so family memories stay safe.'
        ],
        renderStage(stage, ctx) {
          stage.innerHTML = `
            <div style="background:#F8FAFC; border:2px solid #CBD5E1; border-radius:14px; padding:14px;">
              ${ctx.currentStep === 0 ? `<button type="button" data-s1 style="${btnStyle(true)}">💳 Security → SIM card lock</button>` : ''}
              ${ctx.currentStep === 1 ? `<button type="button" data-s2 style="${btnStyle(true)}">☁️ System → Backup → Back up now</button>` : ''}
              ${ctx.currentStep >= 2 ? `<button type="button" data-s3 style="${btnStyle(ctx.currentStep === 2, 'background:#15803D;border-color:#15803D;color:#FFFFFF;')}">🖼️ Turn ON Google Photos Backup</button>` : ''}
            </div>
          `;
          const s1 = stage.querySelector('[data-s1]');
          if (s1) s1.addEventListener('click', () => ctx.advance('SIM card protection checked.'));
          const s2 = stage.querySelector('[data-s2]');
          if (s2) s2.addEventListener('click', () => ctx.advance('Contacts & settings backed up to Google!'));
          const s3 = stage.querySelector('[data-s3]');
          if (s3) s3.addEventListener('click', () => { if (ctx.currentStep === 2) ctx.advance('SIM protected and Contacts + Photos backed up!'); });
        }
      });
    }
  };

  // Register on window.Simulators so simulator-host.js mounts each lesson automatically
  global.Simulators = global.Simulators || {};
  Object.assign(global.Simulators, DEVICE_SIMULATORS);
})(window);