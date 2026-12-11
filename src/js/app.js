/* Member 2 — Application Logic, 3-Screen Rendering, Team Adapters & Service Worker Registration */
(function (global) {
  'use strict';

  // 6-Category fallback catalog aligned with Member 3 (Categories 1, 2, 6) & Member 4 (Categories 3, 4, 5)
  const DEFAULT_CATALOG = [
    {
      id: 'phone-basics',
      categoryNumber: 1,
      title: 'Phone Basics & Contacts',
      description: 'Sound, bigger text, battery care, calls, and saving contacts.',
      lessons: [
        {
          id: 'sound-and-volume',
          title: 'Sound, Ringtone & Mute',
          summary: 'Make sure you can hear incoming calls and turn Silent mode on or off.',
          steps: [
            'Press the [[Volume Up]] button on the side of your phone.',
            'Swipe down from the top of your screen to open Quick Settings.',
            'Check that [[Silent]] or [[Do Not Disturb]] is turned off when waiting for calls.',
            'Open [[Settings]] -> [[Sound]] to raise Ringtone and Media volume.'
          ],
          tip: 'If your phone still makes no sound, check whether Bluetooth headphones are connected nearby.'
        },
        {
          id: 'screen-and-text',
          title: 'Bigger Text & Screen Brightness',
          summary: 'Adjust letter size and brightness so the screen is comfortable on your eyes.',
          steps: [
            'Open [[Settings]] (the gear icon) and tap [[Display]].',
            'Tap [[Font Size]] and slide right for larger words.',
            'Slide [[Brightness]] up outdoors in sunlight, or down indoors at night.',
            'Set [[Screen Timeout]] to 2 minutes so the screen stays on while reading.'
          ],
          tip: 'Increasing text size does not erase anything—you can change it back anytime.'
        },
        {
          id: 'battery-care',
          title: 'Battery & Safe Charging',
          summary: 'Keep your battery healthy and know how to spot charging issues.',
          steps: [
            'Check the battery icon in the top-right corner for the remaining percentage.',
            'Plug the cable firmly into the phone and wall adapter until you see a lightning bolt.',
            'Turn on [[Battery Saver]] in [[Settings]] -> [[Battery]] when running low.',
            'Avoid charging under a pillow or in direct hot sunlight.'
          ],
          tip: 'A gentle restart once a week helps keep battery use steady.'
        },
        {
          id: 'calls-and-contacts',
          title: 'Save a Caller’s Name & Number',
          summary: 'Store numbers in Contacts so you always know who is calling.',
          steps: [
            'Open the [[Phone]] app and tap [[Recents]].',
            'Tap the info button next to a phone number.',
            'Choose [[Create New Contact]], type the person’s name, and tap [[Save]].'
          ],
          tip: 'Once saved, their name will appear in large letters whenever they call or text.'
        }
      ]
    },
    {
      id: 'internet-apps',
      categoryNumber: 2,
      title: 'Internet, Apps & Device Connections',
      description: 'Home Wi-Fi, hotspot, Bluetooth headphones, and finding apps.',
      lessons: [
        {
          id: 'connect-wifi',
          title: 'Connect & Fix Home Wi-Fi',
          summary: 'Join a Wi-Fi network and reconnect when web pages stop loading.',
          steps: [
            'Open [[Settings]] and tap [[Wi-Fi]].',
            'Make sure the [[Wi-Fi]] switch is turned ON.',
            'Tap your home network name and enter the Wi-Fi password carefully.',
            'If Wi-Fi drops, turn [[Wi-Fi]] OFF for 5 seconds and back ON.'
          ],
          tip: 'Look for the curved Wi-Fi fan icon at the top of your screen to confirm you are connected.'
        },
        {
          id: 'bluetooth-basics',
          title: 'Pair Wireless Headphones',
          summary: 'Connect Bluetooth earbuds, hearing aids, or speakers cleanly.',
          steps: [
            'Turn on your headphones and hold their pairing button until a light blinks.',
            'Open [[Settings]] -> [[Bluetooth]] and switch [[Bluetooth]] ON.',
            'Tap your headphone name when it appears under Available Devices.',
            'Turn [[Bluetooth]] off when finished so call audio stays on your phone.'
          ],
          tip: 'Keep the headphones within a few feet of your phone while pairing.'
        },
        {
          id: 'find-anything',
          title: 'Find Missing Apps with Search',
          summary: 'Locate any app quickly using your phone’s magnifying glass search.',
          steps: [
            'Swipe down lightly on the middle of your Home screen (or tap [[Search]]).',
            'Type the first 2 or 3 letters of the app you want to open.',
            'Tap the matching app icon from the search results.'
          ],
          tip: 'You rarely delete an app by mistake—it is almost always just on another page.'
        }
      ]
    },
    {
      id: 'whatsapp-comm',
      categoryNumber: 3,
      title: 'WhatsApp & Family Communication',
      description: 'Family groups, status updates, documents, and deleting mistakes.',
      lessons: [
        {
          id: 'whatsapp-delete',
          title: 'Delete a Sent WhatsApp Message',
          summary: 'Remove a message sent by mistake using Delete for Everyone.',
          steps: [
            'Open the WhatsApp chat and press and hold the message you sent.',
            'Tap the [[Delete]] (trash) icon at the top.',
            'Choose [[Delete for everyone]] so nobody in the chat sees it.'
          ],
          tip: 'Use Delete for everyone soon after sending—Delete for me only hides it on your phone.'
        }
      ]
    },
    {
      id: 'daily-services',
      categoryNumber: 4,
      title: 'Everyday Internet & Essential Services',
      description: 'Photos, storage cleanup, maps, and daily utilities.',
      lessons: [
        {
          id: 'manage-storage',
          title: 'Free Up Storage Safely',
          summary: 'Clear duplicate photos and empty the Trash folder without losing memories.',
          steps: [
            'Open [[Photos]] or [[Gallery]] and tap [[Albums]].',
            'Open [[Recently Deleted]] (or [[Trash]]) and empty items you already removed.',
            'Delete blurry duplicates or very long videos you no longer need.',
            'Open [[Settings]] -> [[Storage]] to check your free space.'
          ],
          tip: 'Items in Recently Deleted still count toward storage until you empty that folder.'
        }
      ]
    },
    {
      id: 'upi-safety',
      categoryNumber: 5,
      title: 'Safe UPI & Scam Protection',
      description: 'Verify UPI QR codes, protect your PIN, and spot scam messages.',
      lessons: [
        {
          id: 'safe-upi-qr',
          title: 'Check Name & Amount Before UPI PIN',
          summary: 'Verify every detail before typing your secret UPI PIN.',
          steps: [
            'Scan only a trusted shop QR code or choose a verified contact.',
            'Read the receiver name displayed at the top of the screen.',
            'Double-check the Rupee amount before tapping [[Pay]].',
            'Never enter your UPI PIN to receive money—PIN is only for sending money.'
          ],
          tip: 'Cover your keypad while typing your 4- or 6-digit UPI PIN in public.'
        },
        {
          id: 'spot-scams',
          title: 'Spot & Block Scam Messages',
          summary: 'Stay safe from fake bank texts, KYC links, and OTP requests.',
          steps: [
            'Never tap links inside unexpected messages claiming urgent bank or KYC issues.',
            'Never share a 6-digit OTP or PIN with anyone calling on the phone.',
            'Tap [[Block]] or [[Report Spam]] inside the message menu.',
            'Call your bank or family using a number you saved yourself.'
          ],
          tip: 'Real banks never ask for your PIN, password, or OTP over phone or SMS.'
        }
      ]
    },
    {
      id: 'phone-security',
      categoryNumber: 6,
      title: 'Mobile Phone Security & Device Protection',
      description: 'Screen locks, fingerprints, safe restarts, and device protection.',
      lessons: [
        {
          id: 'lock-and-pin',
          title: 'Screen Lock & Passcode Safety',
          summary: 'Set a memorable lock PIN so strangers cannot open your phone.',
          steps: [
            'Open [[Settings]] -> [[Security]] or [[Passcode]].',
            'Set a 4-to-6-digit PIN you can remember easily (avoid 1234 or 0000).',
            'Write your PIN on paper and store it safely at home.',
            'Optionally add [[Fingerprint]] unlock for quicker everyday opening.'
          ],
          tip: 'Restarting your phone asks for your PIN once before fingerprint unlock works again.'
        }
      ]
    }
  ];

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&')
      .replace(/</g, '<')
      .replace(/>/g, '>')
      .replace(/"/g, '"');
  }

  function getActiveLang() {
    if (global.SahayakState && global.SahayakState.lang) {
      return global.SahayakState.lang;
    }
    if (global.AppStateStorage && typeof global.AppStateStorage.getLanguage === 'function') {
      return global.AppStateStorage.getLanguage() || 'en';
    }
    if (global.I18nEngine && typeof global.I18nEngine.getLanguage === 'function') {
      return global.I18nEngine.getLanguage() || 'en';
    }
    try {
      return (
        global.localStorage.getItem('sahayak_lang') ||
        global.localStorage.getItem('lang') ||
        'en'
      );
    } catch (_err) {
      return 'en';
    }
  }

  function localize(value) {
    if (value == null) return '';
    if (typeof value === 'string') {
      const lang = getActiveLang();
      const dict = (global.I18N_UI && global.I18N_UI[lang]) || (global.I18N_UI && global.I18N_UI.en);
      if (dict) {
        const parts = value.split('.');
        let resolved = dict;
        for (const part of parts) {
          resolved = resolved && resolved[part];
        }
        if (typeof resolved === 'string') return resolved;
      }
      return value;
    }
    if (typeof value === 'object' && !Array.isArray(value)) {
      const lang = getActiveLang();
      return value[lang] || value.en || Object.values(value)[0] || '';
    }
    return value;
  }

  function formatStepHtml(stepRaw) {
    const text = localize(stepRaw);
    const escaped = String(text)
      .replace(/&/g, '&')
      .replace(/</g, '<')
      .replace(/>/g, '>');
    return escaped.replace(
      /\[\[([^\]]+)\]\]/g,
      '<kbd class="phone-term keycap sahayak-keycap keycap-badge">$1</kbd>'
    );
  }

  function buildJoinedCatalog(categories, lessons) {
    const byId = new Map();
    categories.forEach((cat) => {
      if (!cat || !cat.id) return;
      byId.set(cat.id, {
        id: cat.id,
        categoryNumber: cat.categoryNumber || 99,
        icon: cat.icon || '',
        title: cat.title || cat.name || cat.id,
        description: cat.description || cat.subtitle || '',
        lessons: Array.isArray(cat.lessons) ? [...cat.lessons] : []
      });
    });

    (lessons || []).forEach((lesson) => {
      if (!lesson || !lesson.categoryId) return;
      const target = byId.get(lesson.categoryId);
      if (target && !target.lessons.some((l) => l.id === lesson.id)) {
        target.lessons.push(lesson);
      }
    });

    return Array.from(byId.values()).sort((a, b) => (a.categoryNumber || 99) - (b.categoryNumber || 99));
  }

  function collectExternalCatalog() {
    if (Array.isArray(global.APP_CATALOG) && global.APP_CATALOG.length > 0) {
      return global.APP_CATALOG;
    }

    const combinedCats = [];
    const combinedLessons = [];

    const devData = global.SAHAYAK_DEVICE_SECURITY_DATA || global.DEVICE_SECURITY_DATA;
    if (devData) {
      if (Array.isArray(devData.CATEGORIES)) combinedCats.push(...devData.CATEGORIES);
      if (Array.isArray(devData.DEVICE_SECURITY_CATEGORIES)) combinedCats.push(...devData.DEVICE_SECURITY_CATEGORIES);
      if (Array.isArray(devData.LESSONS)) combinedLessons.push(...devData.LESSONS);
      if (Array.isArray(devData.DEVICE_SECURITY_LESSONS)) combinedLessons.push(...devData.DEVICE_SECURITY_LESSONS);
    }
    if (Array.isArray(global.LESSONS_DEVICE_SECURITY)) {
      combinedLessons.push(...global.LESSONS_DEVICE_SECURITY);
    }

    const commData = global.SAHAYAK_COMM_SAFETY_DATA;
    if (commData) {
      if (Array.isArray(commData.COMM_SAFETY_CATEGORIES)) {
        combinedCats.push(...commData.COMM_SAFETY_CATEGORIES);
      }
      if (Array.isArray(commData.COMM_SAFETY_LESSONS)) {
        combinedLessons.push(...commData.COMM_SAFETY_LESSONS);
      }
    }

    if (combinedCats.length === 0) return null;

    const mergedCats = [...combinedCats];
    DEFAULT_CATALOG.forEach((defCat) => {
      if (!mergedCats.some((c) => c.id === defCat.id || (c.categoryNumber && c.categoryNumber === defCat.categoryNumber))) {
        mergedCats.push(defCat);
      }
    });

    return buildJoinedCatalog(mergedCats, combinedLessons);
  }

  function getCatalog() {
    return collectExternalCatalog() || DEFAULT_CATALOG;
  }

  function findCategory(categoryId) {
    return getCatalog().find((c) => c.id === categoryId || (Array.isArray(c.legacyIds) && c.legacyIds.includes(categoryId))) || null;
  }

  function findLesson(categoryId, lessonId) {
    const category = findCategory(categoryId);
    if (category) {
      const lesson = (category.lessons || []).find((l) => l.id === lessonId) || null;
      if (lesson) return { category, lesson };
    }
    for (const cat of getCatalog()) {
      const match = (cat.lessons || []).find((l) => l.id === lessonId);
      if (match) return { category: cat, lesson: match };
    }
    return { category: category || null, lesson: null };
  }

  function initOfflineBadge() {
    const statusEl = document.getElementById('offline-status');
    if (!statusEl) return;

    function updateStatus(swReady) {
      const online = global.navigator.onLine;
      if (!online) {
        statusEl.textContent = 'Offline Mode (Saved on Device)';
        statusEl.className = 'status-badge is-offline';
      } else if (swReady) {
        statusEl.textContent = 'Offline Ready';
        statusEl.className = 'status-badge is-ready';
      } else {
        statusEl.textContent = 'Online';
        statusEl.className = 'status-badge';
      }
      if (typeof global.applyLanguage === 'function') {
        global.applyLanguage(getActiveLang());
      }
    }

    let isSwReady = false;
    updateStatus(false);

    global.addEventListener('online', () => updateStatus(isSwReady));
    global.addEventListener('offline', () => updateStatus(isSwReady));

    if ('serviceWorker' in global.navigator && global.location.protocol !== 'file:') {
      global.navigator.serviceWorker
        .register('./sw.js')
        .then((reg) => {
          isSwReady = Boolean(reg.active || reg.installing || reg.waiting);
          updateStatus(isSwReady);
          return global.navigator.serviceWorker.ready;
        })
        .then(() => {
          isSwReady = true;
          updateStatus(true);
        })
        .catch(() => {
          updateStatus(false);
        });
    }
  }

  let activeSimController = null;

  function clearTeamLessonHooks() {
    const simulatorSlot = document.getElementById('simulator-host');
    if (global.SAHAYAK_SIMULATOR_HOST && typeof global.SAHAYAK_SIMULATOR_HOST.unmountSimulator === 'function' && simulatorSlot) {
      global.SAHAYAK_SIMULATOR_HOST.unmountSimulator(simulatorSlot);
    } else if (activeSimController && typeof activeSimController.destroy === 'function') {
      activeSimController.destroy();
    }
    activeSimController = null;
    if (simulatorSlot) simulatorSlot.innerHTML = '';

    if (global.SahayakTTS && typeof global.SahayakTTS.stop === 'function') {
      global.SahayakTTS.stop();
    }
    if (global.SpeechTTS && typeof global.SpeechTTS.stop === 'function') {
      global.SpeechTTS.stop();
    }
  }

  function notifyTeamLessonHooks(category, lesson) {
    const simulatorSlot = document.getElementById('simulator-host');
    const audioSlot = document.getElementById('lesson-audio-slot');
    const lang = getActiveLang();

    if (simulatorSlot) {
      simulatorSlot.innerHTML = '';
      if (global.SAHAYAK_SIMULATOR_HOST && typeof global.SAHAYAK_SIMULATOR_HOST.mountSimulator === 'function') {
        global.SAHAYAK_SIMULATOR_HOST.mountSimulator(simulatorSlot, lesson, {
          language: lang,
          formatKeycaps: formatStepHtml,
          onComplete: () => {
            if (global.SahayakState && Array.isArray(global.SahayakState.completedLessons)) {
              const done = new Set(global.SahayakState.completedLessons);
              done.add(lesson.id);
              global.SahayakState.saveState({ completedLessons: Array.from(done) });
            }
          }
        }).then((ctrl) => {
          activeSimController = ctrl;
        }).catch(() => {});
      }
    }

    if (audioSlot) {
      audioSlot.innerHTML = '';
      if (global.SahayakTTS && typeof global.SahayakTTS.speakSteps === 'function') {
        const ui = (global.I18N_UI && global.I18N_UI[lang]) || (global.I18N_UI && global.I18N_UI.en) || {};
        const listenLabel = (ui.nav && ui.nav.listenSteps) || '🔊 Listen to Steps';
        const stopLabel = (ui.nav && ui.nav.stopListening) || '⏹ Stop Audio';

        const audioBtn = document.createElement('button');
        audioBtn.type = 'button';
        audioBtn.id = 'btn-listen-steps';
        audioBtn.className = 'btn btn-secondary';
        audioBtn.textContent = listenLabel;

        let isPlaying = false;
        audioBtn.addEventListener('click', () => {
          if (isPlaying || ('speechSynthesis' in global && global.speechSynthesis.speaking)) {
            global.SahayakTTS.stop();
            isPlaying = false;
            audioBtn.textContent = listenLabel;
            return;
          }
          const stepEls = document.querySelectorAll('#lesson-steps .step-card');
          if (!stepEls.length) return;
          isPlaying = true;
          audioBtn.textContent = stopLabel;
          global.SahayakTTS.speakSteps(stepEls, lang);
        });

        audioSlot.appendChild(audioBtn);
      }
    }
    global.dispatchEvent(
      new CustomEvent('app:lessonopen', {
        detail: {
          categoryId: category ? category.id : null,
          lessonId: lesson ? lesson.id : null,
          category,
          lesson,
          lang,
          simulatorContainerId: 'simulator-host',
          audioContainerId: 'lesson-audio-slot'
        }
      })
    );
  }

  function bootstrap() {
    const categoryGridEl = document.getElementById('category-grid');
    const categoryTitleEl = document.getElementById('category-title');
    const categoryDescEl = document.getElementById('category-description');
    const lessonListEl = document.getElementById('lesson-list');
    const lessonTitleEl = document.getElementById('lesson-title');
    const lessonSummaryEl = document.getElementById('lesson-summary');
    const lessonStepsEl = document.getElementById('lesson-steps');
    const lessonTipEl = document.getElementById('lesson-tip');
    const backToHomeBtn = document.getElementById('back-to-home-btn');
    const backToCategoryBtn = document.getElementById('back-to-category-btn');
    const printLessonBtn = document.getElementById('print-lesson-btn');
    const brandHomeLink = document.getElementById('brand-home-link');

    if (typeof global.renderAnchoredText !== 'function') {
      global.renderAnchoredText = formatStepHtml;
    }

    let router = null;

    if (typeof global.applyLanguage !== 'function') {
      global.applyLanguage = function (_lang) {
        if (router) router.refresh();
      };
    }

    const glossaryPrint = global.AppGlossaryPrint.createGlossaryPrintController(() => {
      if (!router) return null;
      const state = router.getState();
      if (state.screen === 'lesson') {
        const { category, lesson } = findLesson(state.categoryId, state.lessonId);
        return { screen: 'lesson', category, lesson, localize };
      }
      return { screen: state.screen, localize };
    });

    document.addEventListener('click', (event) => {
      if (
        event.target.closest(
          '[data-open-glossary], #btn-glossary, #open-glossary-btn, #glossary-btn, [aria-controls*="glossary"]'
        )
      ) {
        setTimeout(() => {
          if (typeof global.translateGlossaryUI === 'function') {
            global.translateGlossaryUI(getActiveLang());
          }
        }, 0);
      }
    });
    function renderHomeCategories() {
      if (!categoryGridEl) return;
      const catalog = getCatalog();
      const DEFAULT_ICONS = ['📱', '🌐', '💬', '🧭', '💳', '🛡️'];
      const ICON_MAP = { contacts: '📱', wifi: '🌐', shield: '🛡️', chat: '💬', services: '🧭', upi: '💳' };

      categoryGridEl.innerHTML = catalog
        .map((cat, idx) => {
          const stepNum = String(cat.categoryNumber || idx + 1).padStart(2, '0');
          const count = (cat.lessons || []).length;
          const resolvedIcon = ICON_MAP[cat.icon] || cat.icon || DEFAULT_ICONS[idx % DEFAULT_ICONS.length];
          return `
            <button
              type="button"
              class="category-card cat-accent-${(idx % 6) + 1}"
              data-category-id="${escapeHtml(cat.id)}"
            >
              <div class="cat-row-left">
                <span class="cat-step-pill">${stepNum}</span>
                <span class="cat-icon-box" aria-hidden="true">${escapeHtml(resolvedIcon)}</span>
                <div class="cat-row-text">
                  <span class="category-card-title">${escapeHtml(localize(cat.title))}</span>
                  <span class="category-card-desc">${escapeHtml(localize(cat.description))}</span>
                </div>
              </div>
              <div class="cat-row-right">
                <span class="cat-count-badge">${count} Lesson${count === 1 ? '' : 's'}</span>
                <span class="cat-row-arrow">Start →</span>
              </div>
            </button>
          `;
        })
        .join('');
    }

    function renderCategoryScreen(categoryId) {
      clearTeamLessonHooks();
      const category = findCategory(categoryId) || getCatalog()[0];
      if (!category) return;

      if (categoryTitleEl) categoryTitleEl.textContent = localize(category.title);
      if (categoryDescEl) categoryDescEl.textContent = localize(category.description);

      if (lessonListEl) {
        lessonListEl.innerHTML = (category.lessons || [])
          .map((lesson, index) => `
            <button
              type="button"
              class="lesson-card lesson-row"
              data-category-id="${escapeHtml(category.id)}"
              data-lesson-id="${escapeHtml(lesson.id)}"
            >
              <span class="lesson-card-num">${index + 1}</span>
              <span class="lesson-card-body">
                <span class="lesson-card-title">${formatStepHtml(lesson.title)}</span>
                <span class="lesson-card-summary">${escapeHtml(localize(lesson.summary))}</span>
              </span>
              <span class="lesson-card-arrow" aria-hidden="true">›</span>
            </button>
          `)
          .join('');
      }
    }

    function renderLessonScreen(categoryId, lessonId) {
      const { category, lesson } = findLesson(categoryId, lessonId);
      if (!category || !lesson) {
        if (router) router.navigate('home', {}, { replace: true });
        return;
      }

      if (lessonTitleEl) lessonTitleEl.innerHTML = formatStepHtml(lesson.title);
      if (lessonSummaryEl) lessonSummaryEl.textContent = localize(lesson.summary || '');

      const rawSteps = Array.isArray(lesson.steps) ? lesson.steps : localize(lesson.steps);
      const stepsArray = Array.isArray(rawSteps) ? rawSteps : [];

      if (lessonStepsEl) {
        lessonStepsEl.innerHTML = stepsArray
          .map((step, idx) => {
            if (step && typeof step === 'object' && !Array.isArray(step) && (step.title || step.text)) {
              const sTitle = localize(step.title);
              const sText = localize(step.text);
              const titleHtml = sTitle ? `<div class="step-card-title"><strong>${escapeHtml(sTitle)}</strong></div>` : '';
              const bodyHtml = sText ? `<div class="step-card-body">${formatStepHtml(sText)}</div>` : '';
              return `<li class="step-card" data-step-index="${idx}">${titleHtml}${bodyHtml}</li>`;
            }
            return `<li class="step-card" data-step-index="${idx}">${formatStepHtml(step)}</li>`;
          })
          .join('');
      }

      if (lessonTipEl) {
        const tipText = localize(lesson.tip);
        if (tipText) {
          lessonTipEl.hidden = false;
          lessonTipEl.innerHTML = `<strong>Helpful Reminder:</strong> ${formatStepHtml(tipText)}`;
        } else {
          lessonTipEl.hidden = true;
          lessonTipEl.textContent = '';
        }
      }

      if (backToCategoryBtn) {
        const backPrefix = {
          en: '← Back to',
          hi: '← वापस जाएं:',
          kn: '← ಹಿಂತಿರುಗಿ:',
          mr: '← परत जा:',
          bn: '← ফিরে যান:',
          ta: '← திரும்புக:',
          gu: '← પાછા જાઓ:'
        }[getActiveLang()] || '← Back to';
        backToCategoryBtn.textContent = `${backPrefix} ${localize(category.title)}`;
        backToCategoryBtn.setAttribute('data-category-id', category.id);
      }

      notifyTeamLessonHooks(category, lesson);
    }

    router = global.AppRouter.createRouter({
      resolveLabels: (state) => {
        const category = state.categoryId ? findCategory(state.categoryId) : null;
        const { lesson } = state.lessonId
          ? findLesson(state.categoryId, state.lessonId)
          : { lesson: null };
        return {
          homeLabel: localize('Home'),
          categoryTitle: category ? localize(category.title) : '',
          lessonTitle: lesson ? localize(lesson.title) : ''
        };
      },
      onRouteRender: (state) => {
        if (state.screen === 'home') {
          clearTeamLessonHooks();
          renderHomeCategories();
        } else if (state.screen === 'category') {
          renderCategoryScreen(state.categoryId);
        } else if (state.screen === 'lesson') {
          renderLessonScreen(state.categoryId, state.lessonId);
        }
        if (typeof global.applyLanguage === 'function') {
          global.applyLanguage(getActiveLang());
        }
      }
    });

    global.SahayakRouter = {
      ...router,
      goToHub: () => router.navigate('home')
    };

    if (global.SahayakOnboarding && typeof global.SahayakOnboarding.init === 'function') {
      global.SahayakOnboarding.init();
    } else if (global.Onboarding && typeof global.Onboarding.init === 'function') {
      global.Onboarding.init('#screen-onboarding');
    }

    const searchController = global.AppSearchDoubts.createSearchController({
      getLang: getActiveLang,
      onOpenLesson: (catId, lessonId) => {
        const found = findLesson(catId, lessonId);
        if (found.lesson && found.category) {
          router.navigate('lesson', { categoryId: found.category.id, lessonId: found.lesson.id });
        } else if (found.category) {
          router.navigate('category', { categoryId: found.category.id });
        } else {
          router.navigate('home');
        }
      },
      onPrintDoubt: (doubt) => {
        glossaryPrint.printDoubtCheatSheet(doubt);
      }
    });

    if (brandHomeLink) {
      brandHomeLink.addEventListener('click', (event) => {
        event.preventDefault();
        searchController.setQueryAndSearch('');
        router.navigate('home');
      });
    }

    if (categoryGridEl) {
      categoryGridEl.addEventListener('click', (event) => {
        const card = event.target.closest('[data-category-id]');
        if (!card) return;
        router.navigate('category', {
          categoryId: card.getAttribute('data-category-id')
        });
      });
    }

    if (lessonListEl) {
      lessonListEl.addEventListener('click', (event) => {
        const card = event.target.closest('[data-lesson-id]');
        if (!card) return;
        router.navigate('lesson', {
          categoryId: card.getAttribute('data-category-id'),
          lessonId: card.getAttribute('data-lesson-id')
        });
      });
    }

    if (backToHomeBtn) {
      backToHomeBtn.addEventListener('click', () => {
        router.navigate('home');
      });
    }

    if (backToCategoryBtn) {
      backToCategoryBtn.addEventListener('click', () => {
        const catId = backToCategoryBtn.getAttribute('data-category-id') || router.getState().categoryId;
        if (catId) {
          router.navigate('category', { categoryId: catId });
        } else {
          router.navigate('home');
        }
      });
    }

    if (printLessonBtn) {
      printLessonBtn.addEventListener('click', () => {
        const state = router.getState();
        const { category, lesson } = findLesson(state.categoryId, state.lessonId);
        if (lesson) {
          glossaryPrint.printLessonCheatSheet(lesson, category);
        } else {
          glossaryPrint.printGlossaryCheatSheet();
        }
      });
    }

    ['app:languagechange', 'i18n:change', 'languagechange'].forEach((evtName) => {
      global.addEventListener(evtName, () => {
        if (router) router.refresh();
        if (activeSimController && typeof activeSimController.updateLanguage === 'function') {
          activeSimController.updateLanguage(getActiveLang());
        }
        glossaryPrint.renderGlossary();
        if (typeof global.applyLanguage === 'function') {
          global.applyLanguage(getActiveLang());
        }
      });
    });

    global.addEventListener('load', () => {
      if (router) router.refresh();
      if (typeof global.applyLanguage === 'function') {
        global.applyLanguage(getActiveLang());
      }
    });

    initOfflineBadge();
    router.init();

    if (typeof global.applyLanguage === 'function') {
      global.applyLanguage(getActiveLang());
    }

    global.App = {
      router,
      search: searchController,
      glossaryPrint,
      getCatalog,
      getActiveLang,
      localize,
      setCatalog: (customCatalog) => {
        if (Array.isArray(customCatalog)) {
          global.APP_CATALOG = customCatalog;
          router.refresh();
        }
      }
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
})(window);