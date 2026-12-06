/**
 * Sahayak — Member 3 Safe Sandbox Simulators
 * File: src/js/simulators-device.js
 */

import {
  DEVICE_SECURITY_LESSONS,
  SMARTPHONE_ICONS
} from '../data/lessons-device-security.js';

const CHIME_AUDIO_PATH = 'src/assets/audio/chime.mp3';

const ICON_PLACEMENTS = {
  'power-on-off': {
    zone: 'side-button',
    label: {
      en: 'Where to look: Physical side Power button',
      kn: 'ಎಲ್ಲಿ ನೋಡಬೇಕು: ಫೋನ್ ಬದಿಯ Power ಬಟನ್',
      hi: 'कहाँ देखें: फ़ोन के किनारे का Power बटन',
      mr: 'कुठे पहावे: फोनच्या बाजूचे Power बटण',
      bn: 'কোথায় দেখবেন: ফোনের পাশের Power বোতাম',
      ta: 'எங்கே பார்க்க வேண்டும்: போனின் பக்கவாட்டு Power பொத்தான்',
      gu: 'ક્યાં જોશો: ફોનની બાજુનું Power બટન'
    }
  },
  'torch-flashlight': {
    zone: 'quick-settings-top',
    label: {
      en: 'Where to look: Swipe down from top → Quick Settings Torch',
      kn: 'ಎಲ್ಲಿ ನೋಡಬೇಕು: ಮೇಲಿನಿಂದ ಕೆಳಗೆ ಸ್ವೈಪ್ → Quick Settings Torch',
      hi: 'कहाँ देखें: ऊपर से नीचे स्वाइप करें → Quick Settings टॉर्च',
      mr: 'कुठे पहावे: वरून खाली स्वाइप करा → Quick Settings टॉर्च',
      bn: 'কোথায় দেখবেন: ওপর থেকে নিচে সোয়াইপ → Quick Settings টর্চ',
      ta: 'எங்கே பார்க்க வேண்டும்: மேலிருந்து கீழே ஸ்வைப் → Quick Settings டார்ச்',
      gu: 'ક્યાં જોશો: ઉપરથી નીચે સ્વાઇપ કરો → Quick Settings ટોર્ચ'
    }
  },
  'saving-contacts': {
    zone: 'home-screen',
    label: {
      en: 'Where to look: Home screen Phone / Contacts app',
      kn: 'ಎಲ್ಲಿ ನೋಡಬೇಕು: ಹೋಮ್ ಸ್ಕ್ರೀನ್ Phone / Contacts ಆ್ಯಪ್',
      hi: 'कहाँ देखें: होम स्क्रीन पर Phone / Contacts ऐप',
      mr: 'कुठे पहावे: होम स्क्रीनवरील Phone / Contacts अ‍ॅप',
      bn: 'কোথায় দেখবেন: হোম স্ক্রিনের Phone / Contacts অ্যাপ',
      ta: 'எங்கே பார்க்க வேண்டும்: முகப்புத் திரையில் Phone / Contacts செயலி',
      gu: 'ક્યાં જોશો: હોમ સ્ક્રીન પર Phone / Contacts એપ'
    }
  },
  'brightness-volume-ringtone': {
    zone: 'settings-list',
    label: {
      en: 'Where to look: Side volume keys or Settings → Display / Sound',
      kn: 'ಎಲ್ಲಿ ನೋಡಬೇಕು: ಬದಿಯ ವಾಲ್ಯೂಮ್ ಕೀ ಅಥವಾ Settings → Display / Sound',
      hi: 'कहाँ देखें: साइड वॉल्यूम बटन या Settings → Display / Sound',
      mr: 'कुठे पहावे: बाजूची व्हॉल्यूम बटणे किंवा Settings → Display / Sound',
      bn: 'কোথায় দেখবেন: পাশের ভলিউম বোতাম বা Settings → Display / Sound',
      ta: 'எங்கே பார்க்க வேண்டும்: பக்கவாட்டு ஒலி பொத்தான் அல்லது Settings → Display / Sound',
      gu: 'ક્યાં જોશો: બાજુના વોલ્યુમ બટન અથવા Settings → Display / Sound'
    }
  },
  'camera-and-photos': {
    zone: 'home-screen',
    label: {
      en: 'Where to look: Home screen Camera & Photos/Gallery',
      kn: 'ಎಲ್ಲಿ ನೋಡಬೇಕು: ಹೋಮ್ ಸ್ಕ್ರೀನ್ Camera ಮತ್ತು Photos/Gallery',
      hi: 'कहाँ देखें: होम स्क्रीन पर Camera और Photos/Gallery',
      mr: 'कुठे पहावे: होम स्क्रीनवरील Camera आणि Photos/Gallery',
      bn: 'কোথায় দেখবেন: হোম স্ক্রিনের Camera ও Photos/Gallery',
      ta: 'எங்கே பார்க்க வேண்டும்: முகப்புத் திரையில் Camera மற்றும் Photos/Gallery',
      gu: 'ક્યાં જોશો: હોમ સ્ક્રીન પર Camera અને Photos/Gallery'
    }
  },
  'alarms-medicine-reminders': {
    zone: 'home-screen',
    label: {
      en: 'Where to look: Clock app → Alarm tab',
      kn: 'ಎಲ್ಲಿ ನೋಡಬೇಕು: Clock ಆ್ಯಪ್ → Alarm ಟ್ಯಾಬ್',
      hi: 'कहाँ देखें: Clock ऐप → Alarm टैब',
      mr: 'कुठे पहावे: Clock अ‍ॅप → Alarm टॅब',
      bn: 'কোথায় দেখবেন: Clock অ্যাপ → Alarm ট্যাব',
      ta: 'எங்கே பார்க்க வேண்டும்: Clock செயலி → Alarm தாவல்',
      gu: 'ક્યાં જોશો: Clock એપ → Alarm ટેબ'
    }
  },
  'emergency-calls-sos': {
    zone: 'lock-screen-bottom',
    label: {
      en: 'Where to look: Bottom of Lock Screen → Emergency / 112',
      kn: 'ಎಲ್ಲಿ ನೋಡಬೇಕು: ಲಾಕ್ ಸ್ಕ್ರೀನ್ ಕೆಳಭಾಗ → Emergency / 112',
      hi: 'कहाँ देखें: लॉक स्क्रीन के नीचे → Emergency / 112',
      mr: 'कुठे पहावे: लॉक स्क्रीनच्या खाली → Emergency / 112',
      bn: 'কোথায় দেখবেন: লক স্ক্রিনের নিচে → Emergency / 112',
      ta: 'எங்கே பார்க்க வேண்டும்: பூட்டுத் திரையின் கீழே → Emergency / 112',
      gu: 'ક્યાં જોશો: લૉક સ્ક્રીનના તળિયે → Emergency / 112'
    }
  },
  'searching-installed-app': {
    zone: 'app-drawer-top',
    label: {
      en: 'Where to look: Swipe up → Search bar at top of all apps',
      kn: 'ಎಲ್ಲಿ ನೋಡಬೇಕು: ಮೇಲಕ್ಕೆ ಸ್ವೈಪ್ → ಆ್ಯಪ್ ಪಟ್ಟಿಯ ಮೇಲಿರುವ Search ಬಾರ್',
      hi: 'कहाँ देखें: ऊपर स्वाइप करें → ऐप सूची के ऊपर Search बार',
      mr: 'कुठे पहावे: वर स्वाइप करा → अ‍ॅप यादीच्या वर Search बार',
      bn: 'কোথায় দেখবেন: ওপরে সোয়াইপ → অ্যাপ তালিকার ওপরে Search বার',
      ta: 'எங்கே பார்க்க வேண்டும்: மேலே ஸ்வைப் → செயலி பட்டியலின் மேலே Search பட்டி',
      gu: 'ક્યાં જોશો: ઉપર સ્વાઇપ કરો → એપ યાદીની ટોચ પર Search બાર'
    }
  },
  'changing-wallpaper': {
    zone: 'settings-list',
    label: {
      en: 'Where to look: Hold empty home space or Settings → Wallpaper',
      kn: 'ಎಲ್ಲಿ ನೋಡಬೇಕು: ಹೋಮ್ ಸ್ಕ್ರೀನ್ ಖಾಲಿ ಜಾಗ ಅಥವಾ Settings → Wallpaper',
      hi: 'कहाँ देखें: खाली होम स्क्रीन दबाएँ या Settings → Wallpaper',
      mr: 'कुठे पहावे: रिकामी होम स्क्रीन दाबा किंवा Settings → Wallpaper',
      bn: 'কোথায় দেখবেন: ফাঁকা হোম স্ক্রিন চেপে ধরুন বা Settings → Wallpaper',
      ta: 'எங்கே பார்க்க வேண்டும்: காலி முகப்புத் திரை அல்லது Settings → Wallpaper',
      gu: 'ક્યાં જોશો: ખાલી હોમ સ્ક્રીન દબાવી રાખો અથવા Settings → Wallpaper'
    }
  },
  'screen-lock-fingerprint': {
    zone: 'settings-list',
    label: {
      en: 'Where to look: Settings → Security / Lock screen → Screen lock',
      kn: 'ಎಲ್ಲಿ ನೋಡಬೇಕು: Settings → Security / Lock screen → Screen lock',
      hi: 'कहाँ देखें: Settings → Security / Lock screen → Screen lock',
      mr: 'कुठे पहावे: Settings → Security / Lock screen → Screen lock',
      bn: 'কোথায় দেখবেন: Settings → Security / Lock screen → Screen lock',
      ta: 'எங்கே பார்க்க வேண்டும்: Settings → Security / Lock screen → Screen lock',
      gu: 'ક્યાં જોશો: Settings → Security / Lock screen → Screen lock'
    }
  },
  'keypad-languages': {
    zone: 'settings-list',
    label: {
      en: 'Where to look: Settings → System → Languages & input',
      kn: 'ಎಲ್ಲಿ ನೋಡಬೇಕು: Settings → System → Languages & input',
      hi: 'कहाँ देखें: Settings → System → Languages & input',
      mr: 'कुठे पहावे: Settings → System → Languages & input',
      bn: 'কোথায় দেখবেন: Settings → System → Languages & input',
      ta: 'எங்கே பார்க்க வேண்டும்: Settings → System → Languages & input',
      gu: 'ક્યાં જોશો: Settings → System → Languages & input'
    }
  },
  'wifi-and-hotspot': {
    zone: 'quick-settings-top',
    label: {
      en: 'Where to look: Quick Settings or Settings → Network & internet',
      kn: 'ಎಲ್ಲಿ ನೋಡಬೇಕು: Quick Settings ಅಥವಾ Settings → Network & internet',
      hi: 'कहाँ देखें: Quick Settings या Settings → Network & internet',
      mr: 'कुठे पहावे: Quick Settings किंवा Settings → Network & internet',
      bn: 'কোথায় দেখবেন: Quick Settings বা Settings → Network & internet',
      ta: 'எங்கே பார்க்க வேண்டும்: Quick Settings அல்லது Settings → Network & internet',
      gu: 'ક્યાં જોશો: Quick Settings અથવા Settings → Network & internet'
    }
  },
  'installing-app-safely': {
    zone: 'play-store-profile',
    label: {
      en: 'Where to look: Google Play Store → Top Search bar',
      kn: 'ಎಲ್ಲಿ ನೋಡಬೇಕು: Google Play Store → ಮೇಲಿನ Search ಬಾರ್',
      hi: 'कहाँ देखें: Google Play Store → ऊपर Search बार',
      mr: 'कुठे पहावे: Google Play Store → वर Search बार',
      bn: 'কোথায় দেখবেন: Google Play Store → ওপরের Search বার',
      ta: 'எங்கே பார்க்க வேண்டும்: Google Play Store → மேலே Search பட்டி',
      gu: 'ક્યાં જોશો: Google Play Store → ઉપર Search બાર'
    }
  },
  'uninstalling-unwanted-app': {
    zone: 'app-drawer-top',
    label: {
      en: 'Where to look: Long-press app icon on Home / App list',
      kn: 'ಎಲ್ಲಿ ನೋಡಬೇಕು: ಹೋಮ್ / ಆ್ಯಪ್ ಪಟ್ಟಿಯಲ್ಲಿ ಆ್ಯಪ್ ಐಕಾನ್ ಒತ್ತಿ ಹಿಡಿಯಿರಿ',
      hi: 'कहाँ देखें: होम / ऐप सूची में ऐप आइकन दबाए रखें',
      mr: 'कुठे पहावे: होम / अ‍ॅप यादीत अ‍ॅप आयकॉन दाबून धरा',
      bn: 'কোথায় দেখবেন: হোম / অ্যাপ তালিকায় অ্যাপ আইকন চেপে ধরুন',
      ta: 'எங்கே பார்க்க வேண்டும்: முகப்பு / செயலி பட்டியலில் ஐகானை அழுத்தவும்',
      gu: 'ક્યાં જોશો: હોમ / એપ યાદીમાં એપ આઇકન દબાવી રાખો'
    }
  },
  'bluetooth-pairing': {
    zone: 'settings-list',
    label: {
      en: 'Where to look: Settings → Connected devices / Bluetooth',
      kn: 'ಎಲ್ಲಿ ನೋಡಬೇಕು: Settings → Connected devices / Bluetooth',
      hi: 'कहाँ देखें: Settings → Connected devices / Bluetooth',
      mr: 'कुठे पहावे: Settings → Connected devices / Bluetooth',
      bn: 'কোথায় দেখবেন: Settings → Connected devices / Bluetooth',
      ta: 'எங்கே பார்க்க வேண்டும்: Settings → Connected devices / Bluetooth',
      gu: 'ક્યાં જોશો: Settings → Connected devices / Bluetooth'
    }
  },
  'google-youtube-search': {
    zone: 'app-drawer-top',
    label: {
      en: 'Where to look: Google or YouTube → Top Search / Mic icon',
      kn: 'ಎಲ್ಲಿ ನೋಡಬೇಕು: Google ಅಥವಾ YouTube → ಮೇಲಿನ Search / Mic ಐಕಾನ್',
      hi: 'कहाँ देखें: Google या YouTube → ऊपर Search / Mic आइकन',
      mr: 'कुठे पहावे: Google किंवा YouTube → वर Search / Mic आयकॉन',
      bn: 'কোথায় দেখবেন: Google বা YouTube → ওপরের Search / Mic আইকন',
      ta: 'எங்கே பார்க்க வேண்டும்: Google அல்லது YouTube → மேலே Search / Mic ஐகான்',
      gu: 'ક્યાં જોશો: Google અથવા YouTube → ઉપર Search / Mic આઇકન'
    }
  },
  'find-my-device': {
    zone: 'settings-list',
    label: {
      en: 'Where to look: Settings → Security / Google → Find My Device',
      kn: 'ಎಲ್ಲಿ ನೋಡಬೇಕು: Settings → Security / Google → Find My Device',
      hi: 'कहाँ देखें: Settings → Security / Google → Find My Device',
      mr: 'कुठे पहावे: Settings → Security / Google → Find My Device',
      bn: 'কোথায় দেখবেন: Settings → Security / Google → Find My Device',
      ta: 'எங்கே பார்க்க வேண்டும்: Settings → Security / Google → Find My Device',
      gu: 'ક્યાં જોશો: Settings → Security / Google → Find My Device'
    }
  },
  'google-play-protect': {
    zone: 'play-store-profile',
    label: {
      en: 'Where to look: Play Store → Top-right profile icon → Play Protect',
      kn: 'ಎಲ್ಲಿ ನೋಡಬೇಕು: Play Store → ಮೇಲಿನ ಬಲ ಪ್ರೊಫೈಲ್ ಐಕಾನ್ → Play Protect',
      hi: 'कहाँ देखें: Play Store → ऊपर दाएँ प्रोफ़ाइल आइकन → Play Protect',
      mr: 'कुठे पहावे: Play Store → वर उजवीकडे प्रोफाइल आयकॉन → Play Protect',
      bn: 'কোথায় দেখবেন: Play Store → ওপরের ডানে প্রোফাইল আইকন → Play Protect',
      ta: 'எங்கே பார்க்க வேண்டும்: Play Store → மேல் வலது சுயவிவரம் → Play Protect',
      gu: 'ક્યાં જોશો: Play Store → ઉપર જમણે પ્રોફાઇલ આઇકન → Play Protect'
    }
  },
  'managing-app-permissions': {
    zone: 'settings-list',
    label: {
      en: 'Where to look: Settings → Apps → Select app → Permissions',
      kn: 'ಎಲ್ಲಿ ನೋಡಬೇಕು: Settings → Apps → ಆ್ಯಪ್ ಆಯ್ಕೆ → Permissions',
      hi: 'कहाँ देखें: Settings → Apps → ऐप चुनें → Permissions',
      mr: 'कुठे पहावे: Settings → Apps → अ‍ॅप निवडा → Permissions',
      bn: 'কোথায় দেখবেন: Settings → Apps → অ্যাপ বেছে নিন → Permissions',
      ta: 'எங்கே பார்க்க வேண்டும்: Settings → Apps → செயலி → Permissions',
      gu: 'ક્યાં જોશો: Settings → Apps → એપ પસંદ કરો → Permissions'
    }
  },
  'phone-and-app-updates': {
    zone: 'settings-list',
    label: {
      en: 'Where to look: Settings → System update or Play Store profile',
      kn: 'ಎಲ್ಲಿ ನೋಡಬೇಕು: Settings → System update ಅಥವಾ Play Store ಪ್ರೊಫೈಲ್',
      hi: 'कहाँ देखें: Settings → System update या Play Store प्रोफ़ाइल',
      mr: 'कुठे पहावे: Settings → System update किंवा Play Store प्रोफाइल',
      bn: 'কোথায় দেখবেন: Settings → System update বা Play Store প্রোফাইল',
      ta: 'எங்கே பார்க்க வேண்டும்: Settings → System update அல்லது Play Store சுயவிவரம்',
      gu: 'ક્યાં જોશો: Settings → System update અથવા Play Store પ્રોફાઇલ'
    }
  },
  'hiding-lock-screen-notifications': {
    zone: 'settings-list',
    label: {
      en: 'Where to look: Settings → Notifications / Lock screen',
      kn: 'ಎಲ್ಲಿ ನೋಡಬೇಕು: Settings → Notifications / Lock screen',
      hi: 'कहाँ देखें: Settings → Notifications / Lock screen',
      mr: 'कुठे पहावे: Settings → Notifications / Lock screen',
      bn: 'কোথায় দেখবেন: Settings → Notifications / Lock screen',
      ta: 'எங்கே பார்க்க வேண்டும்: Settings → Notifications / Lock screen',
      gu: 'ક્યાં જોશો: Settings → Notifications / Lock screen'
    }
  },
  'sim-security-and-backup': {
    zone: 'settings-list',
    label: {
      en: 'Where to look: Settings → Security / System → Backup',
      kn: 'ಎಲ್ಲಿ ನೋಡಬೇಕು: Settings → Security / System → Backup',
      hi: 'कहाँ देखें: Settings → Security / System → Backup',
      mr: 'कुठे पहावे: Settings → Security / System → Backup',
      bn: 'কোথায় দেখবেন: Settings → Security / System → Backup',
      ta: 'எங்கே பார்க்க வேண்டும்: Settings → Security / System → Backup',
      gu: 'ક્યાં જોશો: Settings → Security / System → Backup'
    }
  }
};

function getSavedLanguage(fallback = 'en') {
  try {
    return (
      localStorage.getItem('sahayak_lang') ||
      localStorage.getItem('sahayakLanguage') ||
      localStorage.getItem('lang') ||
      document.documentElement.lang ||
      fallback
    );
  } catch {
    return fallback;
  }
}

function playConfirmationChime() {
  try {
    const audio = new Audio(CHIME_AUDIO_PATH);
    audio.volume = 0.6;
    audio.play().catch(() => {});
  } catch {}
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

export function getSmartphoneIconSvg(iconKey) {
  return SMARTPHONE_ICONS[iconKey] || SMARTPHONE_ICONS.power;
}

export function getPlacementInfo(lessonId, lang = 'en') {
  const entry = ICON_PLACEMENTS[lessonId];
  if (!entry) {
    return { zone: 'settings-list', text: 'Where to look: On your phone screen' };
  }
  return {
    zone: entry.zone,
    text: entry.label[lang] || entry.label.en
  };
}

export function createDeviceSimulator(container, options = {}) {
  if (!container) return null;

  let lang = options.lang || getSavedLanguage('en');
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
    keypadLang: lang,
    wifiConnected: false,
    hotspotOn: false,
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

  function syncLanguageFromApp(nextLang) {
    if (nextLang && nextLang !== lang) {
      lang = nextLang;
      render();
    }
  }

  function onStorageChange(e) {
    if (!e || ['sahayak_lang', 'sahayakLanguage', 'lang'].includes(e.key)) {
      syncLanguageFromApp(getSavedLanguage(lang));
    }
  }

  function onCustomLangEvent(e) {
    const next = e?.detail?.lang || e?.detail?.language || getSavedLanguage(lang);
    syncLanguageFromApp(next);
  }

  window.addEventListener('storage', onStorageChange);
  window.addEventListener('sahayak:languageChanged', onCustomLangEvent);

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

  function iconButton(iconKey, label, action, primary = true) {
    return `
      <button type="button" class="sim-btn ${primary ? 'sim-btn-primary' : ''}" data-action="${action}" style="display:flex;align-items:center;justify-content:center;gap:10px;width:100%;">
        <span style="display:inline-flex;align-items:center;">${getSmartphoneIconSvg(iconKey)}</span>
        <span>${label}</span>
      </button>
    `;
  }

  function renderBodyByType(lesson) {
    switch (lesson.simulatorType) {
      case 'power-control': {
        const statusText = !state.powerOn
          ? 'Phone is switched OFF. Press and hold Power to turn it on.'
          : state.powerMenuOpen
            ? 'Power menu open. Tap Power off safely.'
            : 'Phone is ON and ready.';
        return `
          <div class="sim-power-status">${escapeHtml(statusText)}</div>
          <div class="sim-list">
            ${iconButton('power', 'Press &amp; Hold Power', 'hold-power', true)}
            ${
              state.powerOn && state.powerMenuOpen
                ? iconButton('power', 'Power off safely', 'confirm-power-off', false)
                : ''
            }
          </div>
        `;
      }

      case 'torch-control':
        return `
          <div class="sim-torch-indicator ${state.torchOn ? 'is-on' : ''}">
            ${state.torchOn ? 'Torch / Flashlight is ON' : 'Torch / Flashlight is OFF'}
          </div>
          ${iconButton('torch', state.torchOn ? 'Turn Torch OFF' : 'Turn Torch ON', 'toggle-torch', true)}
        `;

      case 'dialer-contacts':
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
            ${iconButton('contacts', 'Save Contact', 'save-contact', true)}
          </div>
        `;

      case 'display-sound':
        return `
          <div class="sim-list">
            <div class="sim-row-card">
              <div style="display:flex;align-items:center;gap:10px;">
                ${getSmartphoneIconSvg('brightness')}
                <div class="sim-row-meta">
                  <span class="sim-row-label">Brightness</span>
                  <span class="sim-row-sub">${state.brightness}%</span>
                </div>
              </div>
              <button type="button" class="sim-btn" data-action="cycle-brightness">Adjust</button>
            </div>
            <div class="sim-row-card">
              <div style="display:flex;align-items:center;gap:10px;">
                ${getSmartphoneIconSvg('alarm')}
                <div class="sim-row-meta">
                  <span class="sim-row-label">Ring Volume</span>
                  <span class="sim-row-sub">${state.volume}%</span>
                </div>
              </div>
              <button type="button" class="sim-btn" data-action="cycle-volume">Adjust</button>
            </div>
          </div>
        `;

      case 'camera-photos':
        return `
          <div class="sim-list">
            ${iconButton('camera', 'Click Shutter Button', 'take-photo', true)}
            <div class="sim-row-sub">${state.photoTaken ? '1 photo saved in Gallery.' : 'No practice photo clicked yet.'}</div>
          </div>
        `;

      case 'alarm-reminder':
        return `
          <div class="sim-list">
            ${iconButton('alarm', state.alarmSet ? 'Daily 8:00 AM Reminder Saved' : 'Set 8:00 AM Medicine Reminder', 'set-alarm', true)}
          </div>
        `;

      case 'emergency-sos':
        return `
          <div class="sim-list">
            ${iconButton('sos', 'Practice Dial 112 (Safe Demo)', 'dial-112', true)}
          </div>
        `;

      case 'app-search':
        return `
          <div class="sim-list">
            <input type="text" data-input="appQuery" value="${escapeHtml(state.appQuery)}" placeholder="Type app name (e.g., Clock)" style="width:100%;min-height:48px;padding:10px;border-radius:10px;border:1.5px solid var(--sim-border);font-size:1rem;" />
            ${iconButton('search', 'Search Apps', 'find-app', true)}
          </div>
        `;

      case 'wallpaper-picker':
        return `
          <div class="sim-list">
            ${iconButton('wallpaper', `Set Calm Wallpaper (${escapeHtml(state.wallpaperName)})`, 'change-wallpaper', true)}
          </div>
        `;

      case 'screen-lock':
        return `
          <div class="sim-list">
            <input type="password" inputmode="numeric" maxlength="6" data-input="pinEntered" value="${escapeHtml(state.pinEntered)}" placeholder="Enter 4-digit practice PIN" style="width:100%;min-height:48px;padding:10px;border-radius:10px;border:1.5px solid var(--sim-border);font-size:1rem;" />
            ${iconButton('lock', 'Confirm Screen Lock PIN', 'set-pin', true)}
          </div>
        `;

      case 'keypad-language':
        return `
          <div class="sim-list">
            ${iconButton('keypad', `Switch Keypad Language (${escapeHtml(state.keypadLang.toUpperCase())})`, 'switch-keypad-lang', true)}
          </div>
        `;

      case 'wifi-hotspot':
        return `
          <div class="sim-list">
            <button type="button" class="sim-row-card" data-action="toggle-wifi">
              <div style="display:flex;align-items:center;gap:10px;">
                ${getSmartphoneIconSvg('wifi')}
                <div class="sim-row-meta">
                  <span class="sim-row-label">Home Wi-Fi</span>
                  <span class="sim-row-sub">${state.wifiConnected ? 'Connected' : 'Tap to connect'}</span>
                </div>
              </div>
              <span>${state.wifiConnected ? 'ON' : 'OFF'}</span>
            </button>
            <button type="button" class="sim-row-card" data-action="toggle-hotspot">
              <div style="display:flex;align-items:center;gap:10px;">
                ${getSmartphoneIconSvg('wifi')}
                <div class="sim-row-meta">
                  <span class="sim-row-label">Wi-Fi Hotspot</span>
                  <span class="sim-row-sub">${state.hotspotOn ? 'Sharing internet' : 'Tap to turn on'}</span>
                </div>
              </div>
              <span>${state.hotspotOn ? 'ON' : 'OFF'}</span>
            </button>
          </div>
        `;

      case 'play-store-safe':
        return `
          <div class="sim-list">
            <button type="button" class="sim-row-card" data-action="pick-ad">
              <div style="display:flex;align-items:center;gap:10px;">
                ${getSmartphoneIconSvg('playstore')}
                <div class="sim-row-meta">
                  <span class="sim-row-label">Quick Loan &amp; Cash App</span>
                  <span class="sim-row-sub">Sponsored · Ad</span>
                </div>
              </div>
              <span>Ad</span>
            </button>
            <button type="button" class="sim-row-card" data-action="pick-genuine">
              <div style="display:flex;align-items:center;gap:10px;">
                ${getSmartphoneIconSvg('shield')}
                <div class="sim-row-meta">
                  <span class="sim-row-label">DigiLocker (Official)</span>
                  <span class="sim-row-sub">Verified Publisher · No Ad</span>
                </div>
              </div>
              <span>Install</span>
            </button>
          </div>
        `;

      case 'uninstall-app':
        return `
          <div class="sim-list">
            ${iconButton('uninstall', state.uninstalledApp ? 'Unwanted App Removed' : 'Uninstall Unused Demo App', 'uninstall-demo-app', true)}
          </div>
        `;

      case 'bluetooth-pair':
        return `
          <div class="sim-list">
            <button type="button" class="sim-row-card" data-action="pair-speaker">
              <div style="display:flex;align-items:center;gap:10px;">
                ${getSmartphoneIconSvg('bluetooth')}
                <div class="sim-row-meta">
                  <span class="sim-row-label">Living Room Speaker</span>
                  <span class="sim-row-sub">${state.bluetoothPaired ? 'Connected' : 'Tap to pair'}</span>
                </div>
              </div>
              <span>${state.bluetoothPaired ? 'Paired' : 'Pair'}</span>
            </button>
          </div>
        `;

      case 'safe-search':
        return `
          <div class="sim-list">
            <input type="text" data-input="searchTopic" value="${escapeHtml(state.searchTopic)}" placeholder="Try searching: weather or bhajan" style="width:100%;min-height:48px;padding:10px;border-radius:10px;border:1.5px solid var(--sim-border);font-size:1rem;" />
            ${iconButton('search', 'Search Safely', 'run-safe-search', true)}
          </div>
        `;

      case 'find-device':
        return `
          <div class="sim-list">
            ${iconButton('finddevice', state.findDeviceOn ? 'Find My Device is ON' : 'Turn ON Find My Device', 'toggle-find-device', true)}
          </div>
        `;

      case 'play-protect':
        return iconButton('shield', state.playProtectScanned ? 'Scan Again with Play Protect' : 'Scan Device with Play Protect', 'run-play-protect', true);

      case 'app-permissions':
        return `
          <div class="sim-list">
            ${iconButton('permissions', `Camera Access: ${escapeHtml(state.permissionMode)}`, 'toggle-permission', true)}
          </div>
        `;

      case 'system-updates':
        return `
          <div class="sim-list">
            ${iconButton('update', state.updateDone ? 'System & Apps Up to Date' : 'Check & Install Safe Update', 'run-update', true)}
          </div>
        `;

      case 'lock-notifications':
        return `
          <div class="sim-list">
            ${iconButton('eyeoff', state.hideLockPreviews ? 'Sensitive OTPs Hidden on Lock Screen' : 'Hide Sensitive OTPs on Lock Screen', 'toggle-lock-privacy', true)}
          </div>
        `;

      case 'sim-backup':
        return `
          <div class="sim-list">
            ${iconButton('backup', state.backupDone ? 'Contacts & Photos Backed Up' : 'Back Up Contacts & Photos Now', 'run-backup', true)}
          </div>
        `;

      default:
        return iconButton('shield', 'Practice Step Complete', 'complete-practice', true);
    }
  }

  function render() {
    lang = options.lang || getSavedLanguage(lang);
    const lesson = getLesson();
    const titleText = lesson.title?.[lang] || lesson.title?.en || '';
    const placement = getPlacementInfo(lesson.id, lang);

    container.innerHTML = `
      <div class="sahayak-sim-wrapper" data-lang="${escapeHtml(lang)}">
        <div class="sim-phone-frame">
          <div class="sim-phone-notch" aria-hidden="true"></div>
          <div class="sim-phone-screen">
            <div>
              <div class="sim-screen-header">
                <div style="display:flex;align-items:center;gap:8px;">
                  <span style="display:inline-flex;color:var(--sim-accent);">${getSmartphoneIconSvg(lesson.icon)}</span>
                  <h3 class="sim-screen-title">${escapeHtml(titleText)}</h3>
                </div>
                <span class="sim-safe-pill">Safe Practice</span>
              </div>
              <div class="sim-row-sub" data-placement-zone="${escapeHtml(placement.zone)}" style="margin-top:8px;font-weight:600;">
                ${escapeHtml(placement.text)}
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
              keypadLang: lang,
              wifiConnected: false,
              hotspotOn: false,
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
      options.lang = nextLang || getSavedLanguage('en');
      lang = options.lang;
      render();
    },
    setLesson(nextLessonId) {
      lessonId = nextLessonId;
      render();
    },
    destroy() {
      window.removeEventListener('storage', onStorageChange);
      window.removeEventListener('sahayak:languageChanged', onCustomLangEvent);
      container.innerHTML = '';
    }
  };
}

// Bridge helper for main app / simulator-host integration
window.SahayakDeviceSim = {
  _instance: null,
  mount(targetOrSelector, opts = {}) {
    const el =
      typeof targetOrSelector === 'string'
        ? document.querySelector(targetOrSelector)
        : targetOrSelector;
    if (!el) return null;
    if (this._instance && typeof this._instance.destroy === 'function') {
      this._instance.destroy();
    }
    this._instance = createDeviceSimulator(el, opts);
    return this._instance;
  },
  setLanguage(nextLang) {
    if (this._instance && typeof this._instance.setLanguage === 'function') {
      this._instance.setLanguage(nextLang);
    }
  },
  setLesson(nextLessonId) {
    if (this._instance && typeof this._instance.setLesson === 'function') {
      this._instance.setLesson(nextLessonId);
    }
  }
};

function createSimulatorHostRenderer(fixedLessonId) {
  return function renderDeviceSimulatorInHost(ctx) {
    if (!ctx || !ctx.viewport) return undefined;

    const initialLang =
      typeof ctx.getLanguage === 'function'
        ? ctx.getLanguage()
        : getSavedLanguage('en');

    const mountNode = document.createElement('div');
    ctx.viewport.innerHTML = '';
    ctx.viewport.appendChild(mountNode);

    const instance = createDeviceSimulator(mountNode, {
      lang: initialLang,
      lessonId: fixedLessonId || ctx.simulatorId
    });

    if (!instance) return undefined;

    if (window.SahayakDeviceSim) {
      window.SahayakDeviceSim._instance = instance;
    }

    return {
      destroy() {
        if (window.SahayakDeviceSim && window.SahayakDeviceSim._instance === instance) {
          window.SahayakDeviceSim._instance = null;
        }
        if (typeof instance.destroy === 'function') {
          instance.destroy();
        }
      }
    };
  };
}

export const DEVICE_SIMULATORS = DEVICE_SECURITY_LESSONS.reduce((registry, lesson) => {
  const renderer = createSimulatorHostRenderer(lesson.id);
  registry[lesson.id] = renderer;
  if (lesson.simulatorType && !registry[lesson.simulatorType]) {
    registry[lesson.simulatorType] = renderer;
  }
  return registry;
}, {});

Object.keys(ICON_PLACEMENTS).forEach((lessonId) => {
  if (!DEVICE_SIMULATORS[lessonId]) {
    DEVICE_SIMULATORS[lessonId] = createSimulatorHostRenderer(lessonId);
  }
});

export default DEVICE_SIMULATORS;