/**
- Sahayak — Member 3 Curriculum Data
- File: src/data/lessons-device-security.js
- Categories:
-   1. Phone Basics & Contacts (9 core + 2 added: Power On/Off, Torch/Flashlight = 11 lessons)
-   2. Internet, Apps & Device Connections (5 lessons)
-   6. Mobile Phone Security & Device Protection (6 lessons)
- Languages: en, kn, hi, mr, bn, ta, gu
 */

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English', nativeLabel: 'English', speechLang: 'en-IN', dir: 'ltr' },
  { code: 'kn', label: 'Kannada', nativeLabel: 'ಕನ್ನಡ', speechLang: 'kn-IN', dir: 'ltr' },
  { code: 'hi', label: 'Hindi', nativeLabel: 'हिन्दी', speechLang: 'hi-IN', dir: 'ltr' },
  { code: 'mr', label: 'Marathi', nativeLabel: 'मराठी', speechLang: 'mr-IN', dir: 'ltr' },
  { code: 'bn', label: 'Bengali', nativeLabel: 'বাংলা', speechLang: 'bn-IN', dir: 'ltr' },
  { code: 'ta', label: 'Tamil', nativeLabel: 'தமிழ்', speechLang: 'ta-IN', dir: 'ltr' },
  { code: 'gu', label: 'Gujarati', nativeLabel: 'ગુજરાતી', speechLang: 'gu-IN', dir: 'ltr' }
];

export const L = (en, kn, hi, mr, bn, ta, gu) => ({
  en,
  kn,
  hi,
  mr,
  bn,
  ta,
  gu
});

export const SMARTPHONE_ICONS = {
  power: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v10"/><path d="M18.36 6.64a9 9 0 1 1-12.73 0"/></svg>`,
  torch: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V2h12z"/><line x1="6" y1="6" x2="18" y2="6"/></svg>`,
  contacts: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" y1="8" x2="19" y2="14"/><line x1="22" y1="11" x2="16" y2="11"/></svg>`,
  brightness: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
  camera: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
  alarm: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2 2"/><path d="M5 3 2 6"/><path d="m22 6-3-3"/></svg>`,
  sos: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  search: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  wallpaper: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><polyline points="21 15 16 10 5 21"/></svg>`,
  lock: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  keypad: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M6 8h.01"/><path d="M10 8h.01"/><path d="M14 8h.01"/><path d="M18 8h.01"/><path d="M8 12h.01"/><path d="M12 12h.01"/><path d="M16 12h.01"/><path d="M7 16h10"/></svg>`,
  wifi: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>`,
  playstore: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
  uninstall: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>`,
  bluetooth: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="6.5 6.5 17.5 17.5 12 23 12 1 17.5 6.5 6.5 17.5"/></svg>`,
  finddevice: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,
  permissions: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/></svg>`,
  update: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  eyeoff: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
  backup: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>`
};

export const DEVICE_SECURITY_CATEGORIES = [
  {
    id: 'phone-basics',
    categoryNumber: 1,
    icon: '📱',
    title: L(
      'Phone Basics & Contacts',
      'ಫೋನ್ ಮೂಲಭೂತ ವಿಷಯಗಳು ಮತ್ತು ಸಂಪರ್ಕಗಳು',
      'फ़ोन की बुनियादी बातें और संपर्क',
      'फोनची मूलभूत माहिती आणि संपर्क',
      'ফোনের সাধারণ ব্যবহার ও পরিচিতি',
      'தொலைபேசி அடிப்படைகள் மற்றும் தொடர்புகள்',
      'ફોનની મૂળભૂત વાતો અને સંપર્કો'
    ),
    description: L(
      'Switch on/off, torch, contacts, volume, camera, alarms, SOS, lock screen, and typing languages.',
      'ಫೋನ್ ಆನ್/ಆಫ್, ಟಾರ್ಚ್, ಸಂಪರ್ಕಗಳು, ಧ್ವನಿ, ಕ್ಯಾಮೆರಾ, ಅಲಾರಂ, SOS, ಲಾಕ್ ಸ್ಕ್ರೀನ್ ಮತ್ತು ಭಾಷೆ.',
      'फ़ोन ऑन/ऑफ़, टॉर्च, संपर्क, आवाज़, कैमरा, अलार्म, SOS, लॉक स्क्रीन और टाइपिंग भाषाएँ।',
      'फोन सुरू/बंद करणे, टॉर्च, संपर्क, आवाज, कॅमेरा, अलार्म, SOS, लॉक स्क्रीन आणि भाषा.',
      'ফোন চালু/বন্ধ, টর্চ, নম্বর সেভ, ভলিউম, ক্যামেরা, অ্যালার্ম, SOS, লক স্ক্রিন ও ভাষা।',
      'போன் ஆன்/ஆஃப், டார்ச், தொடர்புகள், ஒலி, கேமரா, அலாரம், SOS, லாக் ஸ்கிரீன் மற்றும் மொழி.',
      'ફોન ચાલુ/બંધ, ટોર્ચ, સંપર્કો, અવાજ, કેમેરા, એલાર્મ, SOS, લૉક સ્ક્રીન અને ભાષા.'
    )
  },
  {
    id: 'internet-apps-connections',
    categoryNumber: 2,
    legacyIds: ['internet-apps'],
    icon: '🌐',
    title: L(
      'Internet, Apps & Device Connections',
      'ಇಂಟರ್ನೆಟ್, ಆ್ಯಪ್‌ಗಳು ಮತ್ತು ಸಂಪರ್ಕಗಳು',
      'इंटरनेट, ऐप्स और कनेक्शन',
      'इंटरनेट, अ‍ॅप्स आणि कनेक्शन',
      'ইন্টারনেট, অ্যাপ ও সংযোগ',
      'இணையம், செயலிகள் மற்றும் இணைப்புகள்',
      'ઇન્ટરનેટ, એપ્સ અને કનેક્શન'
    ),
    description: L(
      'Wi-Fi and hotspot, safe app install and uninstall, Bluetooth speakers, and Google/YouTube search.',
      'ವೈ-ಫೈ ಮತ್ತು ಹಾಟ್‌ಸ್ಪಾಟ್, ಸುರಕ್ಷಿತ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್/ಅನ್‌ಇನ್‌ಸ್ಟಾಲ್, ಬ್ಲೂಟೂತ್ ಮತ್ತು ಗೂಗಲ್/ಯೂಟ್ಯೂಬ್.',
      'वाई-फ़ाई और हॉटस्पॉट, सुरक्षित ऐप इंस्टॉल/हटाना, ब्लूटूथ और गूगल/यूट्यूब खोज।',
      'वाय-फाय आणि हॉटस्पॉट, सुरक्षित अ‍ॅप इंस्टॉल/डिलीट, ब्लूटूथ आणि गुगल/यूट्यूब शोध.',
      'ওয়াই-ফাই ও হটস্পট, নিরাপদ অ্যাপ ইনস্টল/আনইনস্টল, ব্লুটুথ এবং গুগল/ইউটিউব খোঁজা।',
      'வை-பை மற்றும் ஹாட்ஸ்பாட், பாதுகாப்பான செயலி நிறுவுதல்/நீக்குதல், புளூடூத் மற்றும் தேடல்.',
      'વાઇ-ફાઇ અને હૉટસ્પોટ, સુરક્ષિત એપ ઇન્સ્ટોલ/દૂર કરવી, બ્લૂટૂથ અને ગૂગલ/યૂટ્યૂબ શોધ.'
    )
  },
  {
    id: 'phone-security',
    categoryNumber: 6,
    icon: '🛡️',
    title: L(
      'Mobile Phone Security & Device Protection',
      'ಮೊಬೈಲ್ ಫೋನ್ ಸುರಕ್ಷತೆ ಮತ್ತು ರಕ್ಷಣೆ',
      'मोबाइल फ़ोन सुरक्षा और बचाव',
      'मोबाइल फोन सुरक्षा आणि संरक्षण',
      'মোবাইল ফোন নিরাপত্তা ও সুরক্ষা',
      'மொபைல் போன் பாதுகாப்பு',
      'મોબાઇલ ફોન સુરક્ષા અને રક્ષણ'
    ),
    description: L(
      'Find My Device, Play Protect, app permissions, updates, lock-screen privacy, and backups.',
      'ಫೈಂಡ್ ಮೈ ಡಿವೈಸ್, ಪ್ಲೇ ಪ್ರೊಟೆಕ್ಟ್, ಆ್ಯಪ್ ಅನುಮತಿ, ಅಪ್‌ಡೇಟ್, ಲಾಕ್ ಸ್ಕ್ರೀನ್ ಗೌಪ್ಯತೆ ಮತ್ತು ಬ್ಯಾಕಪ್.',
      'फाइंड माय डिवाइस, प्ले प्रोटेक्ट, ऐप अनुमतियाँ, अपडेट, लॉक-स्क्रीन गोपनीयता और बैकअप।',
      'फाइंड माय डिव्हाइस, प्ले प्रोटेक्ट, अ‍ॅप परवानग्या, अपडेट, लॉक-स्क्रीन गोपनीयता आणि बॅकअप.',
      'ফাইন্ড মাই ডিভাইস, প্লে প্রোটেক্ট, অ্যাপ অনুমতি, আপডেট, লক-স্ক্রিন গোপনীয়তা ও ব্যাকআপ।',
      'ஃபைண்ட் மை டிவைஸ், பிளே புரொடெக்ட், அனுமதிகள், அப்டேட், லாக்-ஸ்கிரீன் மற்றும் பேக்கப்.',
      'ફાઇન્ડ માય ડિવાઇસ, પ્લે પ્રોટેક્ટ, એપ પરવાનગી, અપડેટ, લૉક-સ્ક્રીન ગોપનીયતા અને બેકઅપ.'
    )
  }
];

function makeStep(stepNumber, en, kn, hi, mr, bn, ta, gu) {
  return {
    stepNumber,
    text: L(en, kn, hi, mr, bn, ta, gu)
  };
}

export const DEVICE_SECURITY_LESSONS = [
  // =========================================================================
  // CATEGORY 1: PHONE BASICS & CONTACTS (9 Core + 2 Added = 11 Lessons)
  // =========================================================================
  {
    id: 'power-on-off',
    categoryId: 'phone-basics',
    icon: 'power',
    simulatorType: 'power-control',
    title: L(
      'Switching Your Phone On and Off Safely',
      'ಫೋನ್ ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಆನ್ ಮತ್ತು ಆಫ್ ಮಾಡುವುದು',
      'फ़ोन को सुरक्षित रूप से चालू और बंद करना  (Switching On/Off)',
      'फोन सुरक्षितपणे सुरू आणि बंद करणे (Switching On/Off)',
      'ফোন নিরাপদে চালু ও বন্ধ করা (Switching On/Off)',
      'போனை பாதுகாப்பாக ஆன் மற்றும் ஆஃப் செய்தல் (Switching On/Off)',
      'ફોનને સુરક્ષિત રીતે ચાલુ અને બંધ કરવું (Switching On/Off)'
    ),
    steps: [
      makeStep(
        1,
        'To turn on a switched-off phone, press and hold the side [[Power]] button until the screen lights up.',
        'ಆಫ್ ಆಗಿರುವ ಫೋನ್ ಆನ್ ಮಾಡಲು, ಸ್ಕ್ರೀನ್ ಬೆಳಗುವವರೆಗೆ ಪಕ್ಕದ [[Power]] ಬಟನ್ ಒತ್ತಿ ಹಿಡಿಯಿರಿ.',
        'बंद फ़ोन चालू करने के लिए स्क्रीन जलने तक साइड [[Power]] बटन दबाए रखें।',
        'बंद फोन सुरू करण्यासाठी स्क्रीन पेटेपर्यंत बाजूचे [[Power]] बटन दाबून धरा.',
        'ফোন চালু করতে স্ক্রিন জ্বলে ওঠা পর্যন্ত পাশের [[Power]] বোতাম চেপে ধরে রাখুন।',
        'ஆஃப் ஆன போனை ஆன் செய்ய, திரை ஒளிரும் வரை பக்கவாட்டு [[Power]] பட்டனை அழுத்திப் பிடிக்கவும்.',
        'બંધ ફોન ચાલુ કરવા માટે સ્ક્રીન પ્રકાશિત થાય ત્યાં સુધી બાજુનું [[Power]] બટન દબાવી રાખો.'
      ),
      makeStep(
        2,
        'To turn off an on phone, press and hold the side [[Power]] button until the power menu appears on screen.',
        'ಆನ್ ಇರುವ ಫೋನ್ ಆಫ್ ಮಾಡಲು, ಪವರ್ ಮೆನು ಕಾಣಿಸುವವರೆಗೆ [[Power]] ಬಟನ್ ಒತ್ತಿ ಹಿಡಿಯಿರಿ.',
        'चालू फ़ोन बंद करने के लिए [[Power]] बटन तब तक दबाए रखें जब तक स्क्रीन पर पावर मेन्यू न दिखे।',
        'सुरू फोन बंद करण्यासाठी स्क्रीनवर पॉवर मेनू दिसेपर्यंत [[Power]] बटन दाबून धरा.',
        'চালু থাকা ফোন বন্ধ করতে স্ক্রিনে পাওয়ার মেনু না আসা পর্যন্ত [[Power]] বোতাম চেপে রাখুন।',
        'ஆன் ஆன போனை ஆஃப் செய்ய, பவர் மெனு வரும் வரை [[Power]] பட்டனை அழுத்திப் பிடிக்கவும்.',
        'ચાલુ ફોન બંધ કરવા માટે સ્ક્રીન પર પાવર મેનૂ દેખાય ત્યાં સુધી [[Power]] બટન દબાવી રાખો.'
      ),
      makeStep(
        3,
        'Tap [[Power off]] and confirm—your phone shuts down safely without losing saved numbers or photos.',
        '[[Power off]] ಟ್ಯಾಪ್ ಮಾಡಿ ಖಚಿತಪಡಿಸಿ—ಉಳಿಸಿದ ನಂಬರ್ ಅಥವಾ ಫೋಟೋಗಳಿಗೆ ಏನೂ ಆಗುವುದಿಲ್ಲ.',
        '[[Power off]] टैप करके पुष्टि करें—आपके सेव नंबर या फ़ोटो को कोई नुकसान नहीं होता।',
        '[[Power off]] वर टॅप करून खात्री करा—तुमचे नंबर किंवा फोटो सुरक्षित राहतात.',
        '[[Power off]] ট্যাপ করে নিশ্চিত করুন—আপনার নম্বর বা ছবি একদম নিরাপদ থাকে।',
        '[[Power off]] தட்டி உறுதி செய்யவும்—சேமித்த எண்கள் அல்லது புகைப்படங்கள் பாதுகாப்பாக இருக்கும்.',
        '[[Power off]] ટૅપ કરીને ખાતરી કરો—તમારા નંબર કે ફોટા એકદમ સુરક્ષિત રહે છે.'
      )
    ]
  },
  {
    id: 'torch-flashlight',
    categoryId: 'phone-basics',
    icon: 'torch',
    simulatorType: 'torch-control',
    title: L(
    'Using the Torch (Flashlight) in Low Light',
    'ಕಡಿಮೆ ಬೆಳಕಿನಲ್ಲಿ ಟಾರ್ಚ್ (Flashlight) ಬಳಸುವುದು',
    'कम रोशनी में टॉर्च  (Flashlight)  का उपयोग',
    'कमी उजेडात टॉर्च (Flashlight) वापरणे',
    'কম আলোয় টর্চ (Flashlight) ব্যবহার করা',
    'குறைந்த வெளிச்சத்தில் டார்ச் (Flashlight) பயன்படுத்துதல்',
    'ઓછા અજવાળામાં ટોર્ચ (Flashlight) વાપરવી'
  ),
    steps: [
      makeStep(
        1,
        'Swipe down from the top of the screen to open the quick settings panel.',
        'ಕ್ವಿಕ್ ಸೆಟ್ಟಿಂಗ್ಸ್ ತೆರೆಯಲು ಸ್ಕ್ರೀನ್ ಮೇಲಿನಿಂದ ಕೆಳಗೆ ಸ್ವೈಪ್ ಮಾಡಿ.',
        'क्विक सेटिंग्स खोलने के लिए स्क्रीन के ऊपर से नीचे की ओर स्वाइप करें।',
        'क्विक सेटिंग्ज उघडण्यासाठी स्क्रीनच्या वरून खाली स्वाइप करा.',
        'কুইক সেটিংস খুলতে স্ক্রিনের ওপর থেকে নিচে সোয়াইপ করুন।',
        'விரைவு அமைப்புகளைத் திறக்க திரையின் மேலிருந்து கீழே ஸ்வைப் செய்யவும்.',
        'ક્વિક સેટિંગ્સ ખોલવા માટે સ્ક્રીનની ઉપરથી નીચે સ્વાઇપ કરો.'
      ),
      makeStep(
        2,
        'Tap [[Flashlight]] or [[Torch]] once to turn on the bright light at the back of your phone.',
        'ಫೋನ್ ಹಿಂಭಾಗದ ಬೆಳಕು ಆನ್ ಮಾಡಲು [[Flashlight]] ಅಥವಾ [[Torch]] ಒಮ್ಮೆ ಟ್ಯಾಪ್ ಮಾಡಿ.',
        'फ़ोन के पीछे की रोशनी चालू करने के लिए [[Flashlight]] या [[Torch]] एक बार टैप करें।',
        'फोनच्या मागील दिवा सुरू करण्यासाठी [[Flashlight]] किंवा [[Torch]] एकदा टॅप करा.',
        'ফোনের পেছনের আলো জ্বালাতে [[Flashlight]] বা [[Torch]] একবার ট্যাপ করুন।',
        'போனின் பின்புற வெளிச்சத்தை ஆன் செய்ய [[Flashlight]] அல்லது [[Torch]] ஒருமுறை தட்டவும்.',
        'ફોન પાછળની લાઇટ ચાલુ કરવા માટે [[Flashlight]] અથવા [[Torch]] એકવાર ટૅપ કરો.'
      ),
      makeStep(
        3,
        'Tap [[Flashlight]] or [[Torch]] again when finished so the battery stays full.',
        'ಕೆಲಸ ಮುಗಿದ ಮೇಲೆ ಬ್ಯಾಟರಿ ಉಳಿಸಲು [[Flashlight]] ಅಥವಾ [[Torch]] ಮತ್ತೆ ಟ್ಯಾಪ್ ಮಾಡಿ.',
        'काम पूरा होने पर बैटरी बचाने के लिए [[Flashlight]] या [[Torch]] फिर से टैप करें।',
        'काम झाल्यावर बॅटरी वाचवण्यासाठी [[Flashlight]] किंवा [[Torch]] पुन्हा टॅप करा.',
        'কাজ শেষ হলে ব্যাটারি বাঁচাতে [[Flashlight]] বা [[Torch]] আবার ট্যাপ করুন।',
        'வேலை முடிந்ததும் பேட்டரியைச் சேமிக்க [[Flashlight]] அல்லது [[Torch]] மீண்டும் தட்டவும்.',
        'કામ પૂરું થાય ત્યારે બેટરી બચાવવા [[Flashlight]] અથવા [[Torch]] ફરીથી ટૅપ કરો.'
      )
    ]
  },
  {
    id: 'saving-contacts',
    categoryId: 'phone-basics',
    icon: 'contacts',
    simulatorType: 'dialer-contacts',
    title: L(
      'Saving a Phone Number as a Contact',
      'ಫೋನ್ ನಂಬರ್ ಅನ್ನು ಕಾಂಟ್ಯಾಕ್ಟ್ ಆಗಿ ಉಳಿಸುವುದು',
      'फ़ोन नंबर को कॉन्टैक्ट के रूप में सेव करना',
      'फोन नंबर कॉन्टॅक्ट म्हणून सेव्ह करणे',
      'ফোন নম্বর কন্ট্যাক্ট হিসেবে সেভ করা',
      'தொலைபேசி எண்ணை தொடர்பாகச் சேமித்தல்',
      'ફોન નંબરને કોન્ટેક્ટ તરીકે સેવ કરવું'
    ),
    steps: [
      makeStep(
        1,
        'Open the [[Phone]] app and type the 10-digit mobile number on the keypad.',
        '[[Phone]] ಆ್ಯಪ್ ತೆರೆದು ಕೀಪ್ಯಾಡ್‌ನಲ್ಲಿ 10 ಅಂಕಿಯ ಮೊಬೈಲ್ ನಂಬರ್ ಟೈಪ್ ಮಾಡಿ.',
        '[[Phone]] ऐप खोलें और कीपैड पर 10 अंकों का मोबाइल नंबर टाइप करें।',
        '[[Phone]] अ‍ॅप उघडा आणि कीपॅडवर 10 अंकी मोबाइल नंबर टाइप करा.',
        '[[Phone]] অ্যাপ খুলে কিপ্যাডে ১০ সংখ্যার মোবাইল নম্বর লিখুন।',
        '[[Phone]] செயலியைத் திறந்து கீபேடில் 10 இலக்க எண்ணை டைப் செய்யவும்.',
        '[[Phone]] એપ ખોલી કીપેડ પર 10 અંકનો મોબાઇલ નંબર ટાઇપ કરો.'
      ),
      makeStep(
        2,
        'Tap [[Create new contact]] or [[Add to contacts]] shown on screen.',
        'ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ ಕಾಣಿಸುವ [[Create new contact]] ಅಥವಾ [[Add to contacts]] ಟ್ಯಾಪ್ ಮಾಡಿ.',
        'स्क्रीन पर दिखने वाले [[Create new contact]] या [[Add to contacts]] पर टैप करें।',
        'स्क्रीनवर दिसणाऱ्या [[Create new contact]] किंवा [[Add to contacts]] वर टॅप करा.',
        'স্ক্রিনে থাকা [[Create new contact]] বা [[Add to contacts]] ট্যাপ করুন।',
        'திரையில் தெரியும் [[Create new contact]] அல்லது [[Add to contacts]] தட்டவும்.',
        'સ્ક્રીન પર દેખાતા [[Create new contact]] અથવા [[Add to contacts]] પર ટૅપ કરો.'
      ),
      makeStep(
        3,
        'Type the person’s name clearly and tap [[Save]] so you can find them easily next time.',
        'ವ್ಯಕ್ತಿಯ ಹೆಸರು ಸ್ಪಷ್ಟವಾಗಿ ಬರೆದು [[Save]] ಟ್ಯಾಪ್ ಮಾಡಿ—ಮುಂದೆ ಸುಲಭವಾಗಿ ಸಿಗುತ್ತದೆ.',
        'व्यक्ति का नाम साफ लिखें और [[Save]] टैप करें ताकि अगली बार आसानी से मिल जाए।',
        'व्यक्तीचे नाव नीट लिहा आणि [[Save]] टॅप करा—पुढे सहज सापडते.',
        'ব্যক্তির নাম স্পষ্ট করে লিখে [[Save]] ট্যাপ করুন—পরের বার সহজে খুঁজে পাবেন।',
        'நபரின் பெயரைத் தெளிவாக எழுதி [[Save]] தட்டவும்—அடுத்த முறை எளிதாகக் கிடைக்கும்.',
        'વ્યક્તિનું નામ સ્પષ્ટ લખી [[Save]] ટૅપ કરો—આગળથી સરળતાથી મળી રહેશે.'
      )
    ]
  },
  {
    id: 'brightness-volume-ringtone',
    categoryId: 'phone-basics',
    icon: 'brightness',
    simulatorType: 'display-sound',
    title: L(
      'Adjusting Brightness, Volume, and Ringtone',
      'ಬ್ರೈಟ್‌ನೆಸ್, ವಾಲ್ಯೂಮ್ ಮತ್ತು ರಿಂಗ್‌ಟೋನ್ ಸರಿಪಡಿಸುವುದು ',
      'ब्राइटनेस, वॉल्यूम और रिंगटोन ठीक करना',
      'ब्राइटनेस, व्हॉल्यूम आणि रिंगटोन बदलणे',
      'উজ্জ্বলতা, ভলিউম ও রিংটোন ঠিক করা',
      'பிரகாசம், ஒலியளவு மற்றும் ரிங்டோன் சரிசெய்தல்',
      'બ્રાઇટનેસ, વોલ્યુમ અને રિંગટોન બદલવું'
    ),
    steps: [
      makeStep(
        1,
        'Open [[Settings]] and tap [[Display]] to slide [[Brightness]] to a comfortable level.',
        '[[Settings]] ತೆರೆದು [[Display]] ಟ್ಯಾಪ್ ಮಾಡಿ [[Brightness]] ಅನ್ನು ಕಣ್ಣಿಗೆ ಆರಾಮವಾಗುವಂತೆ ಇಡಿ.',
        '[[Settings]] खोलें और [[Display]] टैप करके [[Brightness]] को आरामदायक स्तर पर रखें।',
        '[[Settings]] उघडून [[Display]] टॅप करा आणि [[Brightness]] सोयीस्कर ठेवा.',
        '[[Settings]] খুলে [[Display]] ট্যাপ করে [[Brightness]] চোখের আরামমতো রাখুন।',
        '[[Settings]] திறந்து [[Display]] தட்டி [[Brightness]] கண்களுக்கு ஏற்றவாறு வைக்கவும்.',
        '[[Settings]] ખોલી [[Display]] ટૅપ કરીને [[Brightness]] આંખને અનુકૂળ રાખો.'
      ),
      makeStep(
        2,
        'Press the physical [[Volume]] buttons on the side or open [[Sound & vibration]] in [[Settings]].',
        'ಪಕ್ಕದ [[Volume]] ಬಟನ್ ಒತ್ತಿ ಅಥವಾ [[Settings]] ನಲ್ಲಿ [[Sound & vibration]] ತೆರೆಯಿರಿ.',
        'साइड के [[Volume]] बटन दबाएँ या [[Settings]] में [[Sound & vibration]] खोलें।',
        'बाजूचे [[Volume]] बटन दाबा किंवा [[Settings]] मधील [[Sound & vibration]] उघडा.',
        'পাশের [[Volume]] বোতাম চাপুন বা [[Settings]] থেকে [[Sound & vibration]] খুলুন।',
        'பக்கவாட்டு [[Volume]] பொத்தான்களை அழுத்தவும் அல்லது [[Settings]]-இல் [[Sound & vibration]] திறக்கவும்.',
        'બાજુના [[Volume]] બટન દબાવો અથવા [[Settings]] માં [[Sound & vibration]] ખોલો.'
      ),
      makeStep(
        3,
        'Raise [[Ring volume]] and pick a clear [[Phone ringtone]] so you never miss important calls.',
        'ಪ್ರಮುಖ ಕರೆಗಳು ತಪ್ಪದಿರಲು [[Ring volume]] ಹೆಚ್ಚಿಸಿ ಮತ್ತು ಸ್ಪಷ್ಟ [[Phone ringtone]] ಆರಿಸಿ.',
        'ज़रूरी कॉल न छूटें इसके लिए [[Ring volume]] बढ़ाएँ और साफ [[Phone ringtone]] चुनें।',
        'महत्त्वाचे कॉल चुकू नयेत म्हणून [[Ring volume]] वाढवा आणि स्पष्ट [[Phone ringtone]] निवडा.',
        'জরুরি কল মিস না হতে [[Ring volume]] বাড়ান এবং স্পষ্ট [[Phone ringtone]] বেছে নিন।',
        'முக்கிய அழைப்புகள் தவறாமல் இருக்க [[Ring volume]] உயர்த்தித் தெளிவான [[Phone ringtone]] தேர்ந்தெடுக்கவும்.',
        'મહત્વના કોલ ન ચૂકાય તે માટે [[Ring volume]] વધારો અને સ્પષ્ટ [[Phone ringtone]] પસંદ કરો.'
      )
    ]
  },
  {
    id: 'camera-and-photos',
    categoryId: 'phone-basics',
    icon: 'camera',
    simulatorType: 'camera-photos',
    title: L(
      'Taking Photos and Viewing Them in Gallery',
      'ಫೋಟೋ ತೆಗೆಯುವುದು ಮತ್ತು ಗ್ಯಾಲರಿಯಲ್ಲಿ ನೋಡುವುದು',
      'फ़ोटो लेना और गैलरी में देखना',
      'फोटो काढणे आणि गॅलरीत पाहणे',
      'ছবি তোলা এবং গ্যালারিতে দেখা',
      'புகைப்படம் எடுத்தல் மற்றும் கேலரியில் பார்த்தல்',
      'ફોટા પાડવા અને ગેલેરીમાં જોવા'
    ),
    steps: [
      makeStep(
        1,
        'Tap the [[Camera]] icon on your home screen and point the phone at your subject.',
        'ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿರುವ [[Camera]] ಐಕಾನ್ ಟ್ಯಾಪ್ ಮಾಡಿ ಮತ್ತು ಫೋಟೋ ತೆಗೆಯುವ ವಸ್ತುವಿನತ್ತ ಹಿಡಿಯಿರಿ.',
        'होम स्क्रीन पर [[Camera]] आइकन टैप करें और फ़ोन को विषय की ओर रखें।',
        'होम स्क्रीनवरील [[Camera]] आयकॉन टॅप करा आणि फोन समोर धरा.',
        'হোম স্ক্রিনে [[Camera]] আইকন ট্যাপ করে যেদিকে ছবি তুলবেন সেদিকে ধরুন।',
        'முகப்புத் திரையில் [[Camera]] ஐகானைத் தட்டிப் படமெடுக்கும் பொருளின் பக்கம் காட்டவும்.',
        'હોમ સ્ક્રીન પર [[Camera]] આઇકન ટૅપ કરી ફોન યોગ્ય દિશામાં રાખો.'
      ),
      makeStep(
        2,
        'Hold the phone steady for a moment and tap the big shutter button to click the photo.',
        'ಫೋನ್ ಸ್ವಲ್ಪ ಹೊತ್ತು ಸ್ಥಿರವಾಗಿ ಹಿಡಿದು ಫೋಟೋ ತೆಗೆಯಲು ದೊಡ್ಡ ಶಟರ್ ಬಟನ್ ಟ್ಯಾಪ್ ಮಾಡಿ.',
        'फ़ोन को पल भर स्थिर रखें और फ़ोटो क्लिक करने के लिए बड़ा शटर बटन टैप करें।',
        'फोन थोडा वेळ स्थिर धरून फोटो काढण्यासाठी मोठे शटर बटन टॅप करा.',
        'ফোনটি এক মুহূর্ত স্থির ধরে ছবি তুলতে বড় শাটার বোতাম ট্যাপ করুন।',
        'போனை சிறிது நேரம் அசையாமல் பிடித்துப் படம் எடுக்கப் பெரிய ஷட்டர் பட்டனைத் தட்டவும்.',
        'ફોન થોડી વાર સ્થિર રાખી ફોટો લેવા મોટું શટર બટન ટૅપ કરો.'
      ),
      makeStep(
        3,
        'Open [[Photos]] or [[Gallery]] to view your saved pictures calmly at any time.',
        'ಉಳಿಸಿದ ಫೋಟೋಗಳನ್ನು ಯಾವುದೇ ಸಮಯದಲ್ಲಿ ಶಾಂತವಾಗಿ ನೋಡಲು [[Photos]] ಅಥವಾ [[Gallery]] ತೆರೆಯಿರಿ.',
        'सेव की गई तस्वीरें कभी भी आराम से देखने के लिए [[Photos]] या [[Gallery]] खोलें।',
        'साठवलेले फोटो कधीही शांतपणे पाहण्यासाठी [[Photos]] किंवा [[Gallery]] उघडा.',
        'তোলা ছবি যেকোনো সময় শান্তিতে দেখতে [[Photos]] বা [[Gallery]] খুলুন।',
        'எடுத்த புகைப்படங்களை எப்போது வேண்டுமானாலும் பார்க்க [[Photos]] அல்லது [[Gallery]] திறக்கவும்.',
        'લીધેલા ફોટા ગમે ત્યારે શાંતિથી જોવા [[Photos]] અથવા [[Gallery]] ખોલો.'
      )
    ]
  },
  {
    id: 'alarms-medicine-reminders',
    categoryId: 'phone-basics',
    icon: 'alarm',
    simulatorType: 'alarm-reminder',
    title: L(
      'Setting Alarms and Daily Medicine Reminders',
      'ಅಲಾರಂ ಮತ್ತು ಪ್ರತಿದಿನದ ಔಷಧಿ ನೆನಪು ಸೆಟ್ ಮಾಡುವುದು',
      'अलार्म और रोज़ की दवाई का रिमाइंडर लगाना',
      'अलार्म आणि रोजच्या औषधांचा रिमाइंडर लावणे',
      'অ্যালার্ম ও প্রতিদিনের ওষুধের রিমাইন্ডার সেট করা',
      'அலாரம் மற்றும் தினசரி மருந்து நினைவூட்டல் அமைத்தல்',
      'એલાર્મ અને રોજની દવાનું રિમાઇન્ડર સેટ કરવું'
    ),
    steps: [
      makeStep(
        1,
        'Open the [[Clock]] app and tap [[Alarm]] or the [[+]] add button.',
        '[[Clock]] ಆ್ಯಪ್ ತೆರೆದು [[Alarm]] ಅಥವಾ [[+]] ಬಟನ್ ಟ್ಯಾಪ್ ಮಾಡಿ.',
        '[[Clock]] ऐप खोलें और [[Alarm]] या [[+]] बटन टैप करें।',
        '[[Clock]] अ‍ॅप उघडून [[Alarm]] किंवा [[+]] बटण टॅप करा.',
        '[[Clock]] অ্যাপ খুলে [[Alarm]] বা [[+]] বোতাম ট্যাপ করুন।',
        '[[Clock]] செயலியைத் திறந்து [[Alarm]] அல்லது [[+]] பட்டனைத் தட்டவும்.',
        '[[Clock]] એપ ખોલી [[Alarm]] અથવા [[+]] બટન ટૅપ કરો.'
      ),
      makeStep(
        2,
        'Choose the exact time for your morning wake-up or medicine dose.',
        'ಬೆಳಿಗ್ಗೆ ಏಳುವ ಅಥವಾ ಔಷಧಿ ತೆಗೆದುಕೊಳ್ಳುವ ನಿಖರ ಸಮಯವನ್ನು ಆರಿಸಿ.',
        'सुबह उठने या दवाई खाने का सही समय चुनें।',
        'सकाळी उठण्याची किंवा औषध घेण्याची योग्य वेळ निवडा.',
        'সকালে ওঠার বা ওষুধ খাওয়ার সঠিক সময় বেছে নিন।',
        'காலை எழுந்திருக்க அல்லது மாத்திரை எடுக்கச் சரியான நேரத்தைத் தேர்ந்தெடுக்கவும்.',
        'સવારે ઉઠવાનો અથવા દવા લેવાનો ચોક્કસ સમય પસંદ કરો.'
      ),
      makeStep(
        3,
        'Turn on daily repeat if needed and tap [[Save]]—the phone will chime at that time.',
        'ಅಗತ್ಯವಿದ್ದರೆ ಪ್ರತಿದಿನದ ರಿಪೀಟ್ ಆನ್ ಮಾಡಿ [[Save]] ಟ್ಯಾಪ್ ಮಾಡಿ—ಆ ಸಮಯಕ್ಕೆ ಫೋನ್ ರಿಂಗ್ ಆಗುತ್ತದೆ.',
        'ज़रूरत हो तो रोज़ का रिपीट चालू करें और [[Save]] टैप करें—फ़ोन उस समय बजेगा।',
        'गरज असल्यास रोजचा रिपीट सुरू करा आणि [[Save]] टॅप करा—वेळेवर फोन वाजेल.',
        'প্রয়োজনে প্রতিদিন রিপিট চালু করে [[Save]] ট্যাপ করুন—ঠিক সময়ে ফোন বেজে উঠবে।',
        'தேவைப்பட்டால் தினசரி ரிப்பீட்டை ஆன் செய்து [[Save]] தட்டவும்—சரியான நேரத்தில் ஒலிக்கும்.',
        'જરૂર હોય તો રોજનું રિપીટ ચાલુ કરી [[Save]] ટૅપ કરો—તે સમયે ફોન વાગશે.'
      )
    ]
  },
  {
    id: 'emergency-calls-sos',
    categoryId: 'phone-basics',
    icon: 'sos',
    simulatorType: 'emergency-sos',
    title: L(
      'Making Emergency 112 Calls and SOS Help',
      'ತುರ್ತು 112 ಕರೆ ಮತ್ತು SOS ಸಹಾಯ ಬಳಸುವುದು',
      'आपातकालीन 112 कॉल और SOS मदद का उपयोग',
      'आपत्कालीन 112 कॉल आणि SOS मदत वापरणे',
      'জরুরি ১১২ কল ও SOS সাহায্য ব্যবহার করা',
      'அவசர 112 அழைப்பு மற்றும் SOS உதவி பயன்படுத்துதல்',
      'ઇમરજન્સી 112 કોલ અને SOS મદદ વાપરવી'
    ),
    steps: [
      makeStep(
        1,
        'Even on a locked screen, tap [[Emergency call]] or [[SOS]] at the bottom.',
        'ಸ್ಕ್ರೀನ್ ಲಾಕ್ ಆಗಿದ್ದರೂ ಕೆಳಗಿರುವ [[Emergency call]] ಅಥವಾ [[SOS]] ಟ್ಯಾಪ್ ಮಾಡಿ.',
        'स्क्रीन लॉक होने पर भी नीचे [[Emergency call]] या [[SOS]] टैप करें।',
        'स्क्रीन लॉक असतानाही खालील [[Emergency call]] किंवा [[SOS]] वर टॅप करा.',
        'স্ক্রিন লক থাকলেও নিচের [[Emergency call]] বা [[SOS]] ট্যাপ করুন।',
        'திரை பூட்டப்பட்டிருந்தாலும் கீழே உள்ள [[Emergency call]] அல்லது [[SOS]] தட்டவும்.',
        'સ્ક્રીન લોક હોય ત્યારે પણ નીચેના [[Emergency call]] અથવા [[SOS]] પર ટૅપ કરો.'
      ),
      makeStep(
        2,
        'Dial [[112]] for India’s unified emergency helpline (police, ambulance, fire).',
        'ಭಾರತದ ತುರ್ತು ಸಹಾಯವಾಣಿಗೆ (ಪೊಲೀಸ್, ಆಂಬ್ಯುಲೆನ್ಸ್, ಅಗ್ನಿಶಾಮಕ) [[112]] ಡಯಲ್ ಮಾಡಿ.',
        'भारत की आपातकालीन हेल्पलाइन (पुलिस, एम्बुलेंस, दमकल) के लिए [[112]] डायल करें।',
        'भारताच्या आपत्कालीन मदतीसाठी (पोलिस, रुग्णवाहिका, अग्निशमन) [[112]] डायल करा.',
        'ভারতের জরুরি সহায়তার (পুলিশ, অ্যাম্বুলেন্স, দমকল) জন্য [[112]] ডায়াল করুন।',
        'இந்திய அவசர உதவிக்கு (காவல், ஆம்புலன்ஸ், தீயணைப்பு) [[112]] டயல் செய்யவும்.',
        'ભારતની ઇમરજન્સી હેલ્પલાઇન (પોલીસ, એમ્બ્યુલન્સ, ફાયર) માટે [[112]] ડાયલ કરો.'
      ),
      makeStep(
        3,
        'Tap the green [[Call]] button and speak calmly to share your location and need.',
        'ಹಸಿರು [[Call]] ಬಟನ್ ಟ್ಯಾಪ್ ಮಾಡಿ ಮತ್ತು ನಿಮ್ಮ ಸ್ಥಳ ಹಾಗೂ ಅಗತ್ಯವನ್ನು ಶಾಂತವಾಗಿ ತಿಳಿಸಿ.',
        'हरा [[Call]] बटन टैप करें और अपनी जगह व ज़रूरत शांत मन से बताएं।',
        'हिरवे [[Call]] बटण दाबा आणि तुमचा पत्ता व गरज शांतपणे सांगा.',
        'সবুজ [[Call]] বোতাম ট্যাপ করে আপনার অবস্থান ও প্রয়োজন শান্তভাবে বলুন।',
        'பச்சை [[Call]] பட்டனைத் தட்டி உங்கள் இடம் மற்றும் தேவையை அமைதியாகச் சொல்லவும்.',
        'લીલું [[Call]] બટન ટૅપ કરી તમારું સ્થળ અને જરૂરિયાત શાંતિથી જણાવો.'
      )
    ]
  },
  {
    id: 'searching-installed-app',
    categoryId: 'phone-basics',
    icon: 'search',
    simulatorType: 'app-search',
    title: L(
      'Finding Any Installed App Quickly',
      'ಇನ್‌ಸ್ಟಾಲ್ ಆಗಿರುವ ಯಾವುದೇ ಆ್ಯಪ್ ಬೇಗ ಹುಡುಕುವುದು',
      'इंस्टॉल किए गए किसी भी ऐप को जल्दी ढूँढना',
      'इंस्टॉल केलेले कोणतेही अ‍ॅप पटकन शोधणे',
      'ইনস্টল করা যেকোনো অ্যাপ সহজে খুঁজে বের করা',
      'நிறுவப்பட்ட எந்தச் செயலியையும் விரைவாகக் கண்டறிதல்',
      'ઇન્સ્ટોલ કરેલી કોઈ પણ એપ ઝડપથી શોધવી'
    ),
    steps: [
      makeStep(
        1,
        'Swipe up from the middle of the home screen to open all your apps.',
        'ಎಲ್ಲಾ ಆ್ಯಪ್‌ಗಳನ್ನು ನೋಡಲು ಹೋಮ್ ಸ್ಕ್ರೀನ್ ಮಧ್ಯದಿಂದ ಮೇಲಕ್ಕೆ ಸ್ವೈಪ್ ಮಾಡಿ.',
        'सभी ऐप्स देखने के लिए होम स्क्रीन के बीच से ऊपर की ओर स्वाइप करें।',
        'सर्व अ‍ॅप्स पाहण्यासाठी होम स्क्रीनच्या मध्यातून वर स्वाइप करा.',
        'সব অ্যাপ দেখতে হোম স্ক্রিনের মাঝখান থেকে ওপরে সোয়াইপ করুন।',
        'அனைத்துச் செயலிகளையும் காண முகப்புத் திரையின் நடுவிலிருந்து மேலே ஸ்வைப் செய்யவும்.',
        'બધી એપ્સ જોવા હોમ સ્ક્રીનના મધ્યમાંથી ઉપર સ્વાઇપ કરો.'
      ),
      makeStep(
        2,
        'Tap the [[Search]] bar at the top of the app list.',
        'ಆ್ಯಪ್ ಪಟ್ಟಿಯ ಮೇಲಿರುವ [[Search]] ಬಾರ್ ಟ್ಯಾಪ್ ಮಾಡಿ.',
        'ऐप सूची के ऊपर मौजूद [[Search]] बार टैप करें।',
        'अ‍ॅप यादीच्या वर असलेल्या [[Search]] बारवर टॅप करा.',
        'অ্যাপ তালিকার ওপরে থাকা [[Search]] বারে ট্যাপ করুন।',
        'செயலிப் பட்டியலின் மேலே உள்ள [[Search]] பட்டைத் தட்டவும்.',
        'એપ યાદીની ટોચ પર રહેલા [[Search]] બાર પર ટૅપ કરો.'
      ),
      makeStep(
        3,
        'Type the first few letters of the app name and tap it to open right away.',
        'ಆ್ಯಪ್ ಹೆಸರಿನ ಮೊದಲ ಕೆಲವು ಅಕ್ಷರಗಳನ್ನು ಟೈಪ್ ಮಾಡಿ ಅದನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ ತೆರೆಯಿರಿ.',
        'ऐप के नाम के शुरुआती अक्षर लिखें और खुलने पर उस पर टैप करें।',
        'अ‍ॅपच्या नावाची सुरुवातीची अक्षरे लिहा आणि दिसल्यावर त्यावर टॅप करा.',
        'অ্যাপের নামের শুরুর কয়েকটি অক্ষর লিখে সেটি ট্যাপ করে খুলুন।',
        'செயலியின் பெயரின் முதல் எழுத்துகளை டைப் செய்து அதைத் தட்டித் திறக்கவும்.',
        'એપના નામના શરૂઆતના અક્ષરો ટાઇપ કરી તેના પર ટૅપ કરીને ખોલો.'
      )
    ]
  },
  {
    id: 'changing-wallpaper',
    categoryId: 'phone-basics',
    icon: 'wallpaper',
    simulatorType: 'wallpaper-picker',
    title: L(
      'Changing Your Home or Lock Screen Wallpaper',
      'ಹೋಮ್ ಅಥವಾ ಲಾಕ್ ಸ್ಕ್ರೀನ್ ವಾಲ್‌ಪೇಪರ್ ಬದಲಾಯಿಸುವುದು',
      'होम या लॉक स्क्रीन का वॉलपेपर बदलना',
      'होम किंवा लॉक स्क्रीन वॉलपेपर बदलणे',
      'হোম বা লক স্ক্রিনের ওয়ালপেপার বদলানো',
      'முகப்பு அல்லது பூட்டுத் திரை வால்பேப்பரை மாற்றுதல்',
      'હોમ અથવા લોક સ્ક્રીન વોલપેપર બદલવું'
    ),
    steps: [
      makeStep(
        1,
        'Touch and hold an empty space on the home screen, or open [[Settings]] and tap [[Wallpaper]].',
        'ಹೋಮ್ ಸ್ಕ್ರೀನ್‌ನ ಖಾಲಿ ಜಾಗದಲ್ಲಿ ಒತ್ತಿ ಹಿಡಿಯಿರಿ ಅಥವಾ [[Settings]] ನಲ್ಲಿ [[Wallpaper]] ಟ್ಯಾಪ್ ಮಾಡಿ.',
        'होम स्क्रीन की खाली जगह दबाए रखें या [[Settings]] में [[Wallpaper]] टैप करें।',
        'होम स्क्रीनच्या रिकाम्या जागी दाबून धरा किंवा [[Settings]] मध्ये [[Wallpaper]] टॅप करा.',
        'হোম স্ক্রিনের ফাঁকা জায়গায় চেপে ধরে রাখুন বা [[Settings]] থেকে [[Wallpaper]] ট্যাপ করুন।',
        'முகப்புத் திரையின் காலி இடத்தில் அழுத்திப் பிடிக்கவும் அல்லது [[Settings]]-இல் [[Wallpaper]] தட்டவும்.',
        'હોમ સ્ક્રીનની ખાલી જગ્યા પર દબાવી રાખો અથવા [[Settings]] માં [[Wallpaper]] ટૅપ કરો.'
      ),
      makeStep(
        2,
        'Pick a calm, uncluttered picture so icons and text stay easy to read.',
        'ಐಕಾನ್ ಮತ್ತು ಅಕ್ಷರಗಳು ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುವ ಶಾಂತವಾದ ಚಿತ್ರವನ್ನು ಆರಿಸಿ.',
        'आइकन और अक्षर साफ दिखें ऐसी शांत तस्वीर चुनें।',
        'आयकॉन व अक्षरे स्पष्ट दिसावीत असे शांत चित्र निवडा.',
        'আইকন ও লেখা পরিষ্কার দেখা যায় এমন শান্ত ছবি বেছে নিন।',
        'எழுத்துகளும் ஐகான்களும் தெளிவாகத் தெரியும் அமைதியான படத்தைத் தேர்ந்தெடுக்கவும்.',
        'આઇકન અને અક્ષરો સ્પષ્ટ દેખાય તેવું શાંત ચિત્ર પસંદ કરો.'
      ),
      makeStep(
        3,
        'Tap [[Set wallpaper]] and choose [[Home screen]], [[Lock screen]], or [[Both]].',
        '[[Set wallpaper]] ಟ್ಯಾಪ್ ಮಾಡಿ [[Home screen]], [[Lock screen]] ಅಥವಾ [[Both]] ಆರಿಸಿ.',
        '[[Set wallpaper]] टैप करें और [[Home screen]], [[Lock screen]] या [[Both]] चुनें।',
        '[[Set wallpaper]] टॅप करा आणि [[Home screen]], [[Lock screen]] किंवा [[Both]] निवडा.',
        '[[Set wallpaper]] ট্যাপ করে [[Home screen]], [[Lock screen]] বা [[Both]] বেছে নিন।',
        '[[Set wallpaper]] தட்டி [[Home screen]], [[Lock screen]] அல்லது [[Both]] தேர்ந்தெடுக்கவும்.',
        '[[Set wallpaper]] ટૅપ કરી [[Home screen]], [[Lock screen]] અથવા [[Both]] પસંદ કરો.'
      )
    ]
  },
  {
    id: 'screen-lock-fingerprint',
    categoryId: 'phone-basics',
    icon: 'lock',
    simulatorType: 'screen-lock',
    title: L(
      'Setting a PIN, Password, or Fingerprint Lock',
      'PIN, ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಫಿಂಗರ್‌ಪ್ರಿಂಟ್ ಲಾಕ್ ಸೆಟ್ ಮಾಡುವುದು',
      'PIN, पासवर्ड या फ़िंगरप्रिंट लॉक लगाना',
      'PIN, पासवर्ड किंवा फिंगरप्रिंट लॉक सेट करणे',
      'PIN, পাসওয়ার্ড বা ফিঙ্গারপ্রিন্ট লক সেট করা',
      'PIN, கடவுச்சொல் அல்லது கைரேகைப் பூட்டு அமைத்தல்',
      'PIN, પાસવર્ડ અથવા ફિંગરપ્રિન્ટ લોક સેટ કરવું'
    ),
    steps: [
      makeStep(
        1,
        'Open [[Settings]] and tap [[Security]] or [[Lock screen]].',
        '[[Settings]] ತೆರೆದು [[Security]] ಅಥವಾ [[Lock screen]] ಟ್ಯಾಪ್ ಮಾಡಿ.',
        '[[Settings]] खोलें और [[Security]] या [[Lock screen]] टैप करें।',
        '[[Settings]] उघडून [[Security]] किंवा [[Lock screen]] टॅप करा.',
        '[[Settings]] খুলে [[Security]] বা [[Lock screen]] ট্যাপ করুন।',
        '[[Settings]] திறந்து [[Security]] அல்லது [[Lock screen]] தட்டவும்.',
        '[[Settings]] ખોલી [[Security]] અથવા [[Lock screen]] ટૅપ કરો.'
      ),
      makeStep(
        2,
        'Tap [[Screen lock]] and choose a [[PIN]] you can remember easily, or set [[Fingerprint]].',
        '[[Screen lock]] ಟ್ಯಾಪ್ ಮಾಡಿ ನಿಮಗೆ ನೆನಪಿಟ್ಟುಕೊಳ್ಳಲು ಸುಲಭವಾದ [[PIN]] ಅಥವಾ [[Fingerprint]] ಆರಿಸಿ.',
        '[[Screen lock]] टैप करें और याद रखने में आसान [[PIN]] या [[Fingerprint]] चुनें।',
        '[[Screen lock]] टॅप करा आणि लक्षात राहणारा [[PIN]] किंवा [[Fingerprint]] निवडा.',
        '[[Screen lock]] ট্যাপ করে মনে রাখার মতো সহজ [[PIN]] বা [[Fingerprint]] বেছে নিন।',
        '[[Screen lock]] தட்டி எளிதாக நினைவில் கொள்ளக்கூடிய [[PIN]] அல்லது [[Fingerprint]] தேர்ந்தெடுக்கவும்.',
        '[[Screen lock]] ટૅપ કરી યાદ રાખવામાં સરળ [[PIN]] અથવા [[Fingerprint]] પસંદ કરો.'
      ),
      makeStep(
        3,
        'Enter your chosen PIN twice and tap [[Confirm]]—note it safely in your diary too.',
        'ಆರಿಸಿದ PIN ಅನ್ನು ಎರಡು ಬಾರಿ ಹಾಕಿ [[Confirm]] ಟ್ಯಾಪ್ ಮಾಡಿ—ನಿಮ್ಮ ಡೈರಿಯಲ್ಲೂ ಬರೆದಿಟ್ಟುಕೊಳ್ಳಿ.',
        'चुना हुआ PIN दो बार डालें और [[Confirm]] टैप करें—इसे अपनी डायरी में भी सुरक्षित लिख लें।',
        'निवडलेला PIN दोनदा टाकून [[Confirm]] टॅप करा—डायरीतही सुरक्षित लिहून ठेवा.',
        'পছন্দের PIN দুবার লিখে [[Confirm]] ট্যাপ করুন—ডায়েরিতেও লিখে রাখুন।',
        'தேர்ந்தெடுத்த PIN-ஐ இருமுறை உள்ளிட்டு [[Confirm]] தட்டவும்—நாட்குறிப்பிலும் குறித்து வைக்கவும்.',
        'પસંદ કરેલ PIN બે વાર નાખી [[Confirm]] ટૅપ કરો—ડાયરીમાં પણ નોંધી રાખો.'
      )
    ]
  },
  {
    id: 'keypad-languages',
    categoryId: 'phone-basics',
    icon: 'keypad',
    simulatorType: 'keypad-language',
    title: L(
      'Adding Kannada, Hindi, or Other Languages to the Keypad',
      'ಕೀಪ್ಯಾಡ್‌ಗೆ ಕನ್ನಡ, ಹಿಂದಿ ಅಥವಾ ಇತರ ಭಾಷೆ ಸೇರಿಸುವುದು',
      'कीपैड में हिन्दी, कन्नड़ या अन्य भाषाएँ जोड़ना',
      'कीपॅडमध्ये मराठी, हिंदी किंवा इतर भाषा जोडणे',
      'কিপ্যাডে বাংলা, হিন্দি বা অন্যান্য ভাষা যুক্ত করা',
      'கீபேடில் தமிழ், இந்தி அல்லது பிற மொழிகளைச் சேர்த்தல்',
      'કીપેડમાં ગુજરાતી, હિન્દી અથવા અન્ય ભાષાઓ ઉમેરવી'
    ),
    steps: [
      makeStep(
        1,
        'Open [[Settings]] and tap [[System]] or [[Additional settings]], then tap [[Languages & input]].',
        '[[Settings]] ತೆರೆದು [[System]] ಅಥವಾ [[Additional settings]] ಒತ್ತಿ, ನಂತರ [[Languages & input]] ಟ್ಯಾಪ್ ಮಾಡಿ.',
        '[[Settings]] खोलें और [[System]] या [[Additional settings]] दबाएँ, फिर [[Languages & input]] टैप करें।',
        '[[Settings]] उघडून [[System]] किंवा [[Additional settings]] दाबा, नंतर [[Languages & input]] टॅप करा.',
        '[[Settings]] খুলে [[System]] বা [[Additional settings]] চাপুন, তারপর [[Languages & input]] ট্যাপ করুন।',
        '[[Settings]] திறந்து [[System]] அல்லது [[Additional settings]] தட்டி, பின் [[Languages & input]] தட்டவும்.',
        '[[Settings]] ખોલી [[System]] અથવા [[Additional settings]] દબાવો, પછી [[Languages & input]] ટૅપ કરો.'
      ),
      makeStep(
        2,
        'Tap [[On-screen keyboard]] or [[Gboard]], then select [[Languages]] and tap [[Add keyboard]].',
        '[[On-screen keyboard]] ಅಥವಾ [[Gboard]] ಒತ್ತಿ, [[Languages]] ಆರಿಸಿ [[Add keyboard]] ಟ್ಯಾಪ್ ಮಾಡಿ.',
        '[[On-screen keyboard]] या [[Gboard]] दबाएँ, फिर [[Languages]] चुनकर [[Add keyboard]] टैप करें।',
        '[[On-screen keyboard]] किंवा [[Gboard]] दाबा, नंतर [[Languages]] निवडून [[Add keyboard]] टॅप करा.',
        '[[On-screen keyboard]] বা [[Gboard]] চাপুন, তারপর [[Languages]] বেছে [[Add keyboard]] ট্যাপ করুন।',
        '[[On-screen keyboard]] அல்லது [[Gboard]] தட்டி, [[Languages]] தேர்ந்தெடுத்து [[Add keyboard]] தட்டவும்.',
        '[[On-screen keyboard]] અથવા [[Gboard]] દબાવી, [[Languages]] પસંદ કરી [[Add keyboard]] ટૅપ કરો.'
      ),
      makeStep(
        3,
        'Pick your language, tap [[Done]], and tap the globe/language key on the keyboard anytime to switch.',
        'ನಿಮ್ಮ ಭಾಷೆ ಆರಿಸಿ [[Done]] ಟ್ಯಾಪ್ ಮಾಡಿ—ಕೀಪ್ಯಾಡ್‌ನಲ್ಲಿರುವ ಗ್ಲೋಬ್ ಕೀ ಒತ್ತಿ ಯಾವಾಗ ಬೇಕಾದರೂ ಬದಲಾಯಿಸಬಹುದು.',
        'अपनी भाषा चुनें, [[Done]] टैप करें—टाइप करते समय कीपैड की भाषा कुंजी से आसानी से बदलें।',
        'तुमची भाषा निवडून [[Done]] टॅप करा—कीबोर्डवरील भाषा की दाबून कधीही बदला.',
        'আপনার ভাষা বেছে [[Done]] ট্যাপ করুন—কীপ্যাডের ভাষা বোতাম চেপে যেকোনো সময় বদলান।',
        'உங்கள் மொழியைத் தேர்ந்தெடுத்து [[Done]] தட்டவும்—கீபேடில் உள்ள மொழி விசையைத் தட்டி எப்போதும் மாற்றலாம்.',
        'તમારી ભાષા પસંદ કરી [[Done]] ટૅપ કરો—કીપેડની ભાષા કી દબાવી ગમે ત્યારે બદલો.'
      )
    ]
  },

  // =========================================================================
  // CATEGORY 2: INTERNET, APPS & DEVICE CONNECTIONS (5 Lessons)
  // =========================================================================
  {
    id: 'wifi-and-hotspot',
    categoryId: 'internet-apps-connections',
    icon: 'wifi',
    simulatorType: 'wifi-hotspot',
    title: L(
      'Connecting to Wi-Fi and Using Mobile Hotspot',
      'ವೈ-ಫೈ ಸಂಪರ್ಕ ಮತ್ತು ಮೊಬೈಲ್ ಹಾಟ್‌ಸ್ಪಾಟ್ ಬಳಕೆ',
      'वाई-फ़ाई से जुड़ना और मोबाइल हॉटस्पॉट चलाना',
      'वाय-फाय जोडणी आणि मोबाइल हॉटस्पॉट वापरणे',
      'ওয়াই-ফাই সংযোগ এবং মোবাইল হটস্পট ব্যবহার',
      'வை-பை இணைப்பு மற்றும் மொபைல் ஹாட்ஸ்பாட் பயன்பாடு',
      'વાઇ-ફાઇ જોડાણ અને મોબાઇલ હૉટસ્પોટનો ઉપયોગ'
    ),
    steps: [
      makeStep(
        1,
        'Open [[Settings]] and tap [[Network & internet]] or [[Wi-Fi]], then turn [[Wi-Fi]] on.',
        '[[Settings]] ತೆರೆದು [[Network & internet]] ಅಥವಾ [[Wi-Fi]] ಒತ್ತಿ [[Wi-Fi]] ಆನ್ ಮಾಡಿ.',
        '[[Settings]] खोलें और [[Network & internet]] या [[Wi-Fi]] दबाकर [[Wi-Fi]] चालू करें।',
        '[[Settings]] उघडून [[Network & internet]] किंवा [[Wi-Fi]] दाबा आणि [[Wi-Fi]] सुरू करा.',
        '[[Settings]] খুলে [[Network & internet]] বা [[Wi-Fi]] চাপুন এবং [[Wi-Fi]] চালু করুন।',
        '[[Settings]] திறந்து [[Network & internet]] அல்லது [[Wi-Fi]] தட்டி [[Wi-Fi]] ஆன் செய்யவும்.',
        '[[Settings]] ખોલી [[Network & internet]] અથવા [[Wi-Fi]] દબાવી [[Wi-Fi]] ચાલુ કરો.'
      ),
      makeStep(
        2,
        'Tap your home or family Wi-Fi name, enter the password carefully, and tap [[Connect]].',
        'ನಿಮ್ಮ ಮನೆಯ ವೈ-ಫೈ ಹೆಸರು ಟ್ಯಾಪ್ ಮಾಡಿ, ಪಾಸ್‌ವರ್ಡ್ ಸರಿಯಾಗಿ ಹಾಕಿ [[Connect]] ಒತ್ತಿ.',
        'अपने घर या परिवार का वाई-फ़ाई नाम चुनें, पासवर्ड डालें और [[Connect]] टैप करें।',
        'घराचे किंवा कुटुंबाचे वाय-फाय नाव निवडून पासवर्ड टाका आणि [[Connect]] टॅप करा।',
        'ঘরের বা পরিবারের ওয়াই-ফাই নাম বেছে পাসওয়ার্ড দিন এবং [[Connect]] ট্যাপ করুন।',
        'உங்கள் வீட்டு அல்லது குடும்ப வை-பை பெயரைத் தட்டி கடவுச்சொல் இட்டு [[Connect]] தட்டவும்.',
        'તમારા ઘર કે પરિવારનું વાઇ-ફાઇ નામ પસંદ કરી પાસવર્ડ નાખો અને [[Connect]] ટૅપ કરો.'
      ),
      makeStep(
        3,
        'To share internet with a tablet or family phone, open [[Hotspot & tethering]] and turn on [[Wi-Fi hotspot]].',
        'ಟ್ಯಾಬ್ಲೆಟ್ ಅಥವಾ ಮನೆಯ ಫೋನ್‌ಗೆ ಇಂಟರ್ನೆಟ್ ಹಂಚಲು [[Hotspot & tethering]] ನಲ್ಲಿ [[Wi-Fi hotspot]] ಆನ್ ಮಾಡಿ.',
        'परिवार के फ़ोन या टैबलेट को इंटरनेट देने के लिए [[Hotspot & tethering]] में [[Wi-Fi hotspot]] चालू करें।',
        'इतर डिव्हाइसला इंटरनेट देण्यासाठी [[Hotspot & tethering]] मधील [[Wi-Fi hotspot]] सुरू करा।',
        'অন্য ফোনে ইন্টারনেট দিতে [[Hotspot & tethering]]-এ গিয়ে [[Wi-Fi hotspot]] চালু করুন।',
        'மற்ற சாதனத்திற்கு இணையம் தர [[Hotspot & tethering]]-இல் [[Wi-Fi hotspot]] ஆன் செய்யவும்.',
        'અન્ય ફોનને ઇન્ટરનેટ આપવા [[Hotspot & tethering]] માં [[Wi-Fi hotspot]] ચાલુ કરો.'
      )
    ]
  },
  {
    id: 'installing-app-safely',
    categoryId: 'internet-apps-connections',
    icon: 'playstore',
    simulatorType: 'play-store-safe',
    title: L(
      'Installing a Safe App Without Clicking Ads',
      'ಜಾಹೀರಾತು ಒತ್ತದೆ ಸುರಕ್ಷಿತ ಆ್ಯಪ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡುವುದು',
      'विज्ञापन पर क्लिक किए बिना सुरक्षित ऐप इंस्टॉल करना',
      'जाहिरातींवर न दाबता सुरक्षित अ‍ॅप इंस्टॉल करणे',
      'বিজ্ঞাপনে ক্লিক না করে নিরাপদ অ্যাপ ইনস্টল করা',
      'விளம்பரங்களைத் தொடாமல் பாதுகாப்பான செயலியை நிறுவுதல்',
      'જાહેરાત પર ક્લિક કર્યા વિના સુરક્ષિત એપ ઇન્સ્ટોલ કરવી'
    ),
    steps: [
      makeStep(
        1,
        'Always open the official [[Google Play Store]] app rather than random links in messages.',
        'ಮೆಸೇಜ್‌ಗಳಲ್ಲಿ ಬರುವ ಲಿಂಕ್‌ಗಳ ಬದಲು ಅಧಿಕೃತ [[Google Play Store]] ಆ್ಯಪ್ ಮಾತ್ರ ತೆರೆಯಿರಿ.',
        'संदेशों के अनजान लिंक के बजाय हमेशा आधिकारिक [[Google Play Store]] ऐप ही खोलें।',
        'मेसेजमधील अनोळखी लिंकऐवजी नेहमी अधिकृत [[Google Play Store]] अ‍ॅपच उघडा।',
        'মেসেজের অচেনা লিংকের বদলে সবসময় [[Google Play Store]] অ্যাপ খুলুন।',
        'செய்திகளில் வரும் இணைப்புகளுக்குப் பதிலாக எப்போதும் [[Google Play Store]] செயலியைத் திறக்கவும்.',
        'મેસેજની અજાણી લિંકને બદલે હંમેશા સત્તાવાર [[Google Play Store]] એપ જ ખોલો.'
      ),
      makeStep(
        2,
        'Tap [[Search]] at the top, type the exact app name, and skip items marked [[Sponsored]] or [[Ad]].',
        'ಮೇಲಿನ [[Search]] ಒತ್ತಿ ಸರಿಯಾದ ಆ್ಯಪ್ ಹೆಸರು ಬರೆಯಿರಿ—[[Sponsored]] ಅಥವಾ [[Ad]] ಇರುವವುಗಳನ್ನು ಬಿಟ್ಟುಬಿಡಿ.',
        'ऊपर [[Search]] टैप करें, सही ऐप नाम लिखें और [[Sponsored]] या [[Ad]] लिखे विज्ञापनों को छोड़ दें।',
        'वरील [[Search]] दाबून अ‍ॅपचे नाव लिहा आणि [[Sponsored]] किंवा [[Ad]] असलेल्या जाहिराती टाळा।',
        'ওপরে [[Search]] ট্যাপ করে অ্যাপের সঠিক নাম লিখুন—[[Sponsored]] বা [[Ad]] লেখা বিজ্ঞাপন এড়িয়ে চলুন।',
        'மேலே [[Search]] தட்டி செயலியின் சரியான பெயரை எழுதி [[Sponsored]] அல்லது [[Ad]] உள்ளவற்றைத் தவிர்க்கவும்.',
        'ઉપર [[Search]] ટૅપ કરી એપનું સાચું નામ લખો અને [[Sponsored]] અથવા [[Ad]] લખેલી જાહેરાતો ટાળો.'
      ),
      makeStep(
        3,
        'Check reviews and tap [[Install]] on the genuine app.',
        'ರಿವ್ಯೂ ನೋಡಿ ನಿಜವಾದ ಆ್ಯಪ್ ಮೇಲೆ [[Install]] ಟ್ಯಾಪ್ ಮಾಡಿ.',
        'रिव्यू देखें और असली ऐप पर [[Install]] टैप करें।',
        'रिव्ह्यू पाहून अस्सल अ‍ॅपवर [[Install]] टॅप करा।',
        'রিভিউ দেখে আসল অ্যাপে [[Install]] ট্যাপ করুন।',
        'மதிப்பீடுகளைப் பார்த்து உண்மையான செயலியில் [[Install]] தட்டவும்.',
        'રિવ્યૂ જોઈ સાચી એપ પર [[Install]] ટૅપ કરો.'
      )
    ]
  },
  {
    id: 'uninstalling-unwanted-app',
    categoryId: 'internet-apps-connections',
    icon: 'uninstall',
    simulatorType: 'uninstall-app',
    title: L(
      'Removing an Unwanted App Safely',
      'ಬೇಡದ ಆ್ಯಪ್ ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ತೆಗೆದುಹಾಕುವುದು',
      'अनचाहे ऐप को सुरक्षित रूप से हटाना',
      'नको असलेले अ‍ॅप सुरक्षितपणे काढून टाकणे',
      'অপ্রয়োজনীয় অ্যাপ নিরাপদে মুছে ফেলা',
      'தேவையற்ற செயலியைப் பாதுகாப்பாக நீக்குதல்',
      'બિનજરૂરી એપ સુરક્ષિત રીતે દૂર કરવી'
    ),
    steps: [
      makeStep(
        1,
        'Press and hold the unwanted app icon until a small menu opens.',
        'ಬೇಡದ ಆ್ಯಪ್ ಐಕಾನ್ ಮೇಲೆ ಒತ್ತಿ ಹಿಡಿಯಿರಿ—ಸಣ್ಣ ಮೆನು ತೆರೆಯುತ್ತದೆ.',
        'अनचाहे ऐप के आइकन को दबाए रखें ताकि छोटा मेन्यू खुल जाए।',
        'नको असलेल्या अ‍ॅपच्या आयकॉनवर दाबून धरा जेणेकरून छोटा मेनू उघडेल।',
        'অপ্রয়োজনীয় অ্যাপের আইকনে চেপে ধরে রাখুন—একটি ছোট মেনু খুলবে।',
        'தேவையற்ற செயலி ஐகானை அழுத்திப் பிடித்துச் சிறிய மெனுவைத் திறக்கவும்.',
        'બિનજરૂરી એપના આઇકન પર દબાવી રાખો જેથી નાનું મેનૂ ખુલે.'
      ),
      makeStep(
        2,
        'Tap [[Uninstall]] or [[App info]] and then select [[Uninstall]].',
        '[[Uninstall]] ಅಥವಾ [[App info]] ಟ್ಯಾಪ್ ಮಾಡಿ, ನಂತರ [[Uninstall]] ಆರಿಸಿ.',
        '[[Uninstall]] या [[App info]] टैप करें और फिर [[Uninstall]] चुनें।',
        '[[Uninstall]] किंवा [[App info]] वर टॅप करून [[Uninstall]] निवडा।',
        '[[Uninstall]] বা [[App info]] ট্যাপ করে [[Uninstall]] বেছে নিন।',
        '[[Uninstall]] அல்லது [[App info]] தட்டி, பின் [[Uninstall]] தேர்ந்தெடுக்கவும்.',
        '[[Uninstall]] અથવા [[App info]] ટૅપ કરી પછી [[Uninstall]] પસંદ કરો.'
      ),
      makeStep(
        3,
        'Tap [[OK]] to confirm—the app is removed cleanly and frees up phone space.',
        'ಖಚಿತಪಡಿಸಲು [[OK]] ಟ್ಯಾಪ್ ಮಾಡಿ—ಆ್ಯಪ್ ತೆಗೆದುಹಾಕಲ್ಪಟ್ಟು ಫೋನ್‌ನಲ್ಲಿ ಜಾಗ ಉಳಿಯುತ್ತದೆ.',
        'पुष्टि के लिए [[OK]] टैप करें—ऐप हट जाता है और फ़ोन में जगह बचती है।',
        'खात्री करण्यासाठी [[OK]] टॅप करा—अ‍ॅप निघून फोनमध्ये जागा मोकळी होते।',
        'নিশ্চিত করতে [[OK]] ট্যাপ করুন—অ্যাপটি মুছে গিয়ে ফোনের জায়গা বাঁচে।',
        'உறுதி செய்ய [[OK]] தட்டவும்—செயலி நீக்கப்பட்டு இடமும் சேமிக்கப்படும்.',
        'ખાતરી કરવા [[OK]] ટૅપ કરો—એપ દૂર થાય છે અને ફોનમાં જગ્યા બચે છે.'
      )
    ]
  },
  {
    id: 'bluetooth-pairing',
    categoryId: 'internet-apps-connections',
    icon: 'bluetooth',
    simulatorType: 'bluetooth-pair',
    title: L(
      'Connecting Bluetooth Speakers or Earphones',
      'ಬ್ಲೂಟೂತ್ ಸ್ಪೀಕರ್ ಅಥವಾ ಇಯರ್‌ಫೋನ್ ಸಂಪರ್ಕಿಸುವುದು',
      'ब्लूटूथ स्पीकर या ईयरफ़ोन जोड़ना',
      'ब्लूटूथ स्पीकर किंवा इअरफोन जोडणे',
      'ব্লুটুথ স্পিকার বা ইয়ারফোন যুক্ত করা',
      'புளூடூத் ஸ்பீக்கர் அல்லது இயர்போனை இணைத்தல்',
      'બ્લૂટૂથ સ્પીકર અથવા ઇયરફોન જોડવું'
    ),
    steps: [
      makeStep(
        1,
        'Turn on your [[Bluetooth]] speaker or earphones so they are ready to pair.',
        '[[Bluetooth]] ಸ್ಪೀಕರ್ ಅಥವಾ ಇಯರ್‌ಫೋನ್ ಆನ್ ಮಾಡಿ—ಅದು ಸಂಪರ್ಕಕ್ಕೆ ಸಿದ್ಧವಾಗುತ್ತದೆ.',
        'अपने [[Bluetooth]] स्पीकर या ईयरफ़ोन को चालू करें ताकि वह जुड़ने के लिए तैयार हो जाए।',
        'तुमचा [[Bluetooth]] स्पीकर किंवा इअरफोन सुरू करा जेणेकरून तो जोडण्यासाठी तयार होईल।',
        'আপনার [[Bluetooth]] স্পিকার বা ইয়ারফোন চালু করুন যাতে যুক্ত হতে প্রস্তুত থাকে।',
        'உங்கள் [[Bluetooth]] ஸ்பீக்கர் அல்லது இயர்போனை ஆன் செய்யவும்.',
        'તમારું [[Bluetooth]] સ્પીકર અથવા ઇયરફોન ચાલુ કરો જેથી જોડાવા તૈયાર થાય.'
      ),
      makeStep(
        2,
        'Open [[Settings]], tap [[Connected devices]] or [[Bluetooth]], and turn [[Bluetooth]] on.',
        '[[Settings]] ತೆರೆದು [[Connected devices]] ಅಥವಾ [[Bluetooth]] ಟ್ಯಾಪ್ ಮಾಡಿ [[Bluetooth]] ಆನ್ ಮಾಡಿ.',
        '[[Settings]] खोलें, [[Connected devices]] या [[Bluetooth]] टैप करें और [[Bluetooth]] चालू करें।',
        '[[Settings]] उघडून [[Connected devices]] किंवा [[Bluetooth]] टॅप करा आणि [[Bluetooth]] सुरू करा।',
        '[[Settings]] খুলে [[Connected devices]] বা [[Bluetooth]] ট্যাপ করে [[Bluetooth]] চালু করুন।',
        '[[Settings]] திறந்து [[Connected devices]] அல்லது [[Bluetooth]] தட்டி [[Bluetooth]] ஆன் செய்யவும்.',
        '[[Settings]] ખોલી [[Connected devices]] અથવા [[Bluetooth]] ટૅપ કરી [[Bluetooth]] ચાલુ કરો.'
      ),
      makeStep(
        3,
        'Tap [[Pair new device]], select your speaker or earphone name, and tap [[Pair]].',
        '[[Pair new device]] ಟ್ಯಾಪ್ ಮಾಡಿ ನಿಮ್ಮ ಸ್ಪೀಕರ್ ಹೆಸರು ಆರಿಸಿ [[Pair]] ಒತ್ತಿ.',
        '[[Pair new device]] टैप करें, अपना स्पीकर या ईयरफ़ोन चुनें और [[Pair]] दबाएँ।',
        '[[Pair new device]] टॅप करून तुमचे डिव्हाइस निवडा आणि [[Pair]] दाबा।',
        '[[Pair new device]] ট্যাপ করে আপনার স্পিকার বা ইয়ারফোন বেছে [[Pair]] চাপুন।',
        '[[Pair new device]] தட்டி உங்கள் சாதனப் பெயரைத் தேர்ந்தெடுத்து [[Pair]] தட்டவும்.',
        '[[Pair new device]] ટૅપ કરી તમારું ડિવાઇસ પસંદ કરો અને [[Pair]] દબાવો.'
      )
    ]
  },
  {
    id: 'google-youtube-search',
    categoryId: 'internet-apps-connections',
    icon: 'search',
    simulatorType: 'safe-search',
    title: L(
      'Searching Safely on Google and YouTube',
      'ಗೂಗಲ್ ಮತ್ತು ಯೂಟ್ಯೂಬ್‌ನಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಹುಡುಕುವುದು',
      'गूगल और यूट्यूब पर सुरक्षित खोज करना',
      'गुगल आणि यूट्यूबवर सुरक्षित शोध घेणे',
      'গুগল ও ইউটিউবে নিরাপদে খোঁজা',
      'கூகிள் மற்றும் யூடியூபில் பாதுகாப்பாகத் தேடுதல்',
      'ગૂગલ અને યૂટ્યૂબ પર સુરક્ષિત રીતે શોધવું'
    ),
    steps: [
      makeStep(
        1,
        'Open [[Google]] or [[YouTube]] and tap the [[Search]] box or microphone icon.',
        '[[Google]] ಅಥವಾ [[YouTube]] ತೆರೆದು [[Search]] ಬಾಕ್ಸ್ ಅಥವಾ ಮೈಕ್ ಐಕಾನ್ ಟ್ಯಾಪ್ ಮಾಡಿ.',
        '[[Google]] या [[YouTube]] खोलें और [[Search]] बॉक्स या माइक आइकन टैप करें।',
        '[[Google]] किंवा [[YouTube]] उघडून [[Search]] बॉक्स किंवा माइक आयकॉनवर टॅप करा।',
        '[[Google]] বা [[YouTube]] খুলে [[Search]] বক্স বা মাইক আইকনে ট্যাপ করুন।',
        '[[Google]] அல்லது [[YouTube]] திறந்து [[Search]] பெட்டி அல்லது மைக் ஐகானைத் தட்டவும்.',
        '[[Google]] અથવા [[YouTube]] ખોલી [[Search]] બોક્સ અથવા માઇક આઇકન પર ટૅપ કરો.'
      ),
      makeStep(
        2,
        'Type or speak simple words—like bhajans, recipes, or weather—without clicking prize pop-ups.',
        'ಭಜನೆ, ಅಡುಗೆ ಅಥವಾ ಹವಾಮಾನದಂತಹ ಸರಳ ಪದ ಬರೆಯಿರಿ ಅಥವಾ ಹೇಳಿ—ಬಹುಮಾನದ ಪಾಪ್-ಅಪ್ ಒತ್ತಬೇಡಿ.',
        'भजन, रेसिपी या मौसम जैसे सरल शब्द लिखें या बोलें—इनाम वाले पॉप-अप पर क्लिक न करें।',
        'भजन, पाककृती किंवा हवामान असे सोपे शब्द लिहा किंवा बोला—बक्षिसांच्या पॉप-अपवर दाबू नका।',
        'ভজন, রান্না বা আবহাওয়ার মতো সহজ শব্দ লিখুন বা বলুন—পুরস্কারের পপ-আপে ক্লিক করবেন না।',
        'பஜனை, சமையல் அல்லது வானிலை போன்ற எளிய சொற்களைத் தேடுங்கள்—பரிசு விளம்பரங்களைத் தொட வேண்டாம்.',
        'ભજન, રેસીપી કે હવામાન જેવા સરળ શબ્દો લખો અથવા બોલો—ઇનામના પોપ-અપ પર ક્લિક કરશો નહીં.'
      ),
      makeStep(
        3,
        'Choose trusted results or official channels and tap [[Back]] anytime to return.',
        'ನಂಬಲಾರ್ಹ ಫಲಿತಾಂಶ ಅಥವಾ ಅಧಿಕೃತ ಚಾನೆಲ್ ಆರಿಸಿ—ಹಿಂದೆ ಬರಲು ಯಾವಾಗ ಬೇಕಾದರೂ [[Back]] ಒತ್ತಿ.',
        'भरोसेमंद परिणाम या आधिकारिक चैनल चुनें और वापस जाने के लिए [[Back]] दबाएँ।',
        'विश्वासार्ह निकाल किंवा अधिकृत चॅनेल निवडा आणि परत येण्यासाठी [[Back]] दाबा।',
        'বিশ্বস্ত ফলাফল বা চ্যানেল বেছে নিন এবং ফিরে আসতে [[Back]] চাপুন।',
        'நம்பகமான முடிவுகள் அல்லது சேனல்களைத் தேர்ந்தெடுத்துத் திரும்ப [[Back]] தட்டவும்.',
        'વિશ્વસનીય પરિણામ અથવા ચેનલ પસંદ કરો અને પાછા ફરવા [[Back]] દબાવો.'
      )
    ]
  },

  // =========================================================================
  // CATEGORY 6: MOBILE PHONE SECURITY & DEVICE PROTECTION (6 Lessons)
  // =========================================================================
  {
    id: 'find-my-device',
    categoryId: 'phone-security',
    icon: 'finddevice',
    simulatorType: 'find-device',
    title: L(
      'Turning On Find My Device in Case Your Phone Is Misplaced',
      'ಫೋನ್ ಕಳೆದುಹೋದರೆ  Find My Device  ಆನ್ ಮಾಡುವುದು',
      'फ़ोन खो जाने पर  Find My Device  चालू रखना',
      'फोन हरवल्यास  Find My Device  सुरू ठेवणे',
      'ফোন হারিয়ে গেলে  Find My Device চালু রাখা',
      'தொலைபேசி தொலைந்தால்  Find My Device-ஐ ஆன் செய்தல்',
      'ફોન ખોવાઈ જાય તો  Find My Device ચાલુ રાખવું'
    ),
    steps: [
      makeStep(
        1,
        'Open [[Settings]] and tap [[Security]] or [[Google]], then tap [[Find My Device]].',
        '[[Settings]] ತೆರೆದು [[Security]] ಅಥವಾ [[Google]] ಒತ್ತಿ, ನಂತರ [[Find My Device]] ಟ್ಯಾಪ್ ಮಾಡಿ.',
        '[[Settings]] खोलें और [[Security]] या [[Google]] दबाएँ, फिर [[Find My Device]] टैप करें।',
        '[[Settings]] उघडून [[Security]] किंवा [[Google]] दाबा, नंतर [[Find My Device]] टॅप करा।',
        '[[Settings]] খুলে [[Security]] বা [[Google]] চাপুন, তারপর [[Find My Device]] ট্যাপ করুন।',
        '[[Settings]] திறந்து [[Security]] அல்லது [[Google]] தட்டி, பின் [[Find My Device]] தட்டவும்.',
        '[[Settings]] ખોલી [[Security]] અથવા [[Google]] દબાવો, પછી [[Find My Device]] ટૅપ કરો.'
      ),
      makeStep(
        2,
        'Turn on [[Find My Device]] so you can locate or ring the phone from another device if misplaced.',
        'ಫೋನ್ ಎಲ್ಲಾದರೂ ಇಟ್ಟರೆ ಇನ್ನೊಂದು ಸಾಧನದಿಂದ ಹುಡುಕಲು ಅಥವಾ ರಿಂಗ್ ಮಾಡಲು [[Find My Device]] ಆನ್ ಮಾಡಿ.',
        'फ़ोन कहीं रखकर भूल जाने पर दूसरे डिवाइस से ढूँढने या बजाने के लिए [[Find My Device]] चालू करें।',
        'फोन सापडत नसल्यास दुसऱ्या डिव्हाइसवरून शोधण्यासाठी [[Find My Device]] सुरू करा।',
        'ফোন কোথাও রেখে ভুললে অন্য ডিভাইস থেকে খুঁজতে বা রিং করতে [[Find My Device]] চালু করুন।',
        'போனை எங்காவது வைத்து மறந்தால் வேறு சாதனத்தில் கண்டுபிடிக்க [[Find My Device]] ஆன் செய்யவும்.',
        'ફોન ક્યાંક મુકાઈ જાય તો બીજા ડિવાઇસથી શોધવા [[Find My Device]] ચાલુ કરો.'
      ),
      makeStep(
        3,
        'Keep [[Location]] turned on as well so the map position stays accurate.',
        'ನಕ್ಷೆಯ ಸ್ಥಳ ನಿಖರವಾಗಿರಲು [[Location]] ಅನ್ನು ಕೂಡ ಆನ್ ಇಡಿ.',
        'नक्शे पर सही जगह दिखे इसके लिए [[Location]] भी चालू रखें।',
        'नकाशावर अचूक जागा दिसावी म्हणून [[Location]] देखील सुरू ठेवा।',
        'ম্যাপে সঠিক অবস্থান দেখাতে [[Location]]-ও চালু রাখুন।',
        'வரைபடத்தில் சரியான இடம் தெரிய [[Location]]-ஐயும் ஆன் செய்து வைக்கவும்.',
        'નકશા પર સાચું સ્થાન દેખાય તે માટે [[Location]] પણ ચાલુ રાખો.'
      )
    ]
  },
  {
    id: 'google-play-protect',
    categoryId: 'phone-security',
    icon: 'shield',
    simulatorType: 'play-protect',
    title: L(
      'Checking Google Play Protect for Virus Safety',
      'ವೈರಸ್ ಸುರಕ್ಷತೆಗಾಗಿ Google Play Protect ಪರಿಶೀಲಿಸುವುದು',
      'वायरस सुरक्षा के लिए Google Play Protect जाँचना',
      'व्हायरस सुरक्षेसाठी Google Play Protect तपासणे',
      'ভাইরাস সুরক্ষার জন্য Google Play Protect পরীক্ষা করা',
      'வைரஸ் பாதுகாப்பிற்கு Google Play Protect சரிபார்த்தல்',
      'વાયરસ સુરક્ષા માટે Google Play Protect તપાસવું'
    ),
    steps: [
      makeStep(
        1,
        'Open [[Google Play Store]] and tap your profile picture or initial in the top-right corner.',
        '[[Google Play Store]] ತೆರೆದು ಮೇಲಿನ ಬಲ ಮೂಲೆಯಲ್ಲಿರುವ ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಚಿತ್ರ ಅಥವಾ ಅಕ್ಷರವನ್ನು ಟ್ಯಾಪ್ ಮಾಡಿ.',
        '[[Google Play Store]] खोलें और ऊपर दाएँ कोने में अपनी प्रोफ़ाइल तस्वीर या अक्षर पर टैप करें।',
        '[[Google Play Store]] उघडून वर उजव्या कोपऱ्यातील प्रोफाइल फोटो किंवा अक्षरावर टॅप करा।',
        '[[Google Play Store]] খুলে ওপরে ডান কোণায় আপনার প্রোফাইল ছবি বা অক্ষরে ট্যাপ করুন।',
        '[[Google Play Store]] திறந்து மேல் வலது மூலையில் உள்ள உங்கள் சுயவிவரப் படத்தைத் தட்டவும்.',
        '[[Google Play Store]] ખોલી ઉપર જમણા ખૂણામાં તમારો પ્રોફાઇલ ફોટો અથવા અક્ષર ટૅપ કરો.'
      ),
      makeStep(
        2,
        'Tap [[Play Protect]] from the menu that appears.',
        'ಕಾಣಿಸುವ ಮೆನುವಿನಲ್ಲಿ [[Play Protect]] ಟ್ಯಾಪ್ ಮಾಡಿ.',
        'दिखने वाले मेन्यू में [[Play Protect]] टैप करें।',
        'दिसणाऱ्या मेनूमध्ये [[Play Protect]] टॅप करा।',
        'দেখা যাওয়া মেনুতে [[Play Protect]] ট্যাপ করুন।',
        'தோன்றும் மெனுவில் [[Play Protect]] தட்டவும்.',
        'દેખાતા મેનૂમાં [[Play Protect]] ટૅપ કરો.'
      ),
      makeStep(
        3,
        'Tap [[Scan]] to check your apps—it shows a calm message when everything looks safe.',
        'ಆ್ಯಪ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಲು [[Scan]] ಟ್ಯಾಪ್ ಮಾಡಿ—ಎಲ್ಲವೂ ಸುರಕ್ಷಿತವಾಗಿದ್ದರೆ ಶಾಂತ ಸಂದೇಶ ತೋರಿಸುತ್ತದೆ.',
        'ऐप्स जाँचने के लिए [[Scan]] टैप करें—सब सुरक्षित होने पर शांत संदेश दिखता है।',
        'अ‍ॅप्स तपासण्यासाठी [[Scan]] टॅप करा—सर्व सुरक्षित असल्यास शांत संदेश दिसतो।',
        'অ্যাপগুলো পরীক্ষা করতে [[Scan]] ট্যাপ করুন—সব নিরাপদ থাকলে শান্ত বার্তা দেখা যায়।',
        'செயலிகளைச் சரிபார்க்க [[Scan]] தட்டவும்—பாதுகாப்பாக இருந்தால் அமைதியான செய்தி காட்டும்.',
        'એપ્સ તપાસવા [[Scan]] ટૅપ કરો—બધું સુરક્ષિત હોય ત્યારે શાંત સંદેશ દેખાય છે.'
      )
    ]
  },
  {
    id: 'managing-app-permissions',
    categoryId: 'phone-security',
    icon: 'permissions',
    simulatorType: 'app-permissions',
   title: L(
      'Managing App Permissions (Camera, Mic, Location)',
      'ಆ್ಯಪ್ ಅನುಮತಿಗಳನ್ನು ನಿಯಂತ್ರಿಸುವುದು (Camera, Mic, Location)',
      'ऐप अनुमतियाँ (Camera, Mic, Location) नियंत्रित करना',
      'अ‍ॅप परवानग्या (Camera, Mic, Location) नियंत्रित करणे',
      'অ্যাপের অনুমতি (Camera, Mic, Location) নিয়ন্ত্রণ করা',
      'செயலி அனுமதிகளைக் கட்டுப்படுத்துதல் (Camera, Mic, Location)',
      'એપ પરવાનગીઓ (Camera, Mic, Location) નિયંત્રિત કરવી'
    ),
    steps: [
      makeStep(
        1,
        'Open [[Settings]] and tap [[Apps]] or [[App management]], then select an app.',
        '[[Settings]] ತೆರೆದು [[Apps]] ಅಥವಾ [[App management]] ಒತ್ತಿ, ನಂತರ ಒಂದು ಆ್ಯಪ್ ಆರಿಸಿ.',
        '[[Settings]] खोलें और [[Apps]] या [[App management]] दबाएँ, फिर कोई ऐप चुनें।',
        '[[Settings]] उघडून [[Apps]] किंवा [[App management]] दाबा, नंतर अ‍ॅप निवडा।',
        '[[Settings]] খুলে [[Apps]] বা [[App management]] চাপুন, তারপর একটি অ্যাপ বেছে নিন।',
        '[[Settings]] திறந்து [[Apps]] அல்லது [[App management]] தட்டி ஒரு செயலியைத் தேர்ந்தெடுக்கவும்.',
        '[[Settings]] ખોલી [[Apps]] અથવા [[App management]] દબાવો, પછી એક એપ પસંદ કરો.'
      ),
      makeStep(
        2,
        'Tap [[Permissions]] to see what the app can access, such as [[Camera]], [[Microphone]], or [[Location]].',
        '[[Camera]], [[Microphone]] ಅಥವಾ [[Location]] ನಂತಹ ಅನುಮತಿಗಳನ್ನು ನೋಡಲು [[Permissions]] ಟ್ಯಾಪ್ ಮಾಡಿ.',
        '[[Camera]], [[Microphone]] या [[Location]] जैसी अनुमतियाँ देखने के लिए [[Permissions]] टैप करें।',
        '[[Camera]], [[Microphone]] किंवा [[Location]] परवानग्या पाहण्यासाठी [[Permissions]] टॅप करा।',
        '[[Camera]], [[Microphone]] বা [[Location]] অনুমতি দেখতে [[Permissions]] ট্যাপ করুন।',
        '[[Camera]], [[Microphone]] அல்லது [[Location]] அனுமதிகளைக் காண [[Permissions]] தட்டவும்.',
        '[[Camera]], [[Microphone]] અથવા [[Location]] પરવાનગી જોવા [[Permissions]] ટૅપ કરો.'
      ),
      makeStep(
        3,
        'Choose [[Don’t allow]] or [[Only while using the app]] so apps do not use sensors unnecessarily.',
        'ಅನಗತ್ಯವಾಗಿ ಬಳಸದಿರಲು [[Don’t allow]] ಅಥವಾ [[Only while using the app]] ಆಯ್ಕೆ ಮಾಡಿ.',
        'अनावश्यक उपयोग रोकने के लिए [[Don’t allow]] या [[Only while using the app]] चुनें।',
        'विनाकारण वापर टाळण्यासाठी [[Don’t allow]] किंवा [[Only while using the app]] निवडा।',
        'অপ্রয়োজনীয় ব্যবহার এড়াতে [[Don’t allow]] বা [[Only while using the app]] বেছে নিন।',
        'தேவையின்றிப் பயன்படுத்துவதைத் தவிர்க்க [[Don’t allow]] அல்லது [[Only while using the app]] தேர்ந்தெடுக்கவும்.',
        'બિનજરૂરી ઉપયોગ ટાળવા [[Don’t allow]] અથવા [[Only while using the app]] પસંદ કરો.'
      )
    ]
  },
  {
    id: 'phone-and-app-updates',
    categoryId: 'phone-security',
    icon: 'update',
    simulatorType: 'system-updates',
    title: L(
      'Installing Safe Phone and App Updates',
      'ಸುರಕ್ಷಿತ ಫೋನ್ ಮತ್ತು ಆ್ಯಪ್ ಅಪ್‌ಡೇಟ್ ಮಾಡುವುದು',
      'सुरक्षित फ़ोन और ऐप अपडेट करना',
      'सुरक्षित फोन आणि अ‍ॅप अपडेट करणे',
      'নিরাপদ ফোন ও অ্যাপ আপডেট করা',
      'பாதுகாப்பான போன் மற்றும் செயலி அப்டேட் செய்தல்',
      'સુરક્ષિત ફોન અને એપ અપડેટ કરવું'
    ),
    steps: [
      makeStep(
        1,
        'Connect to [[Wi-Fi]] and ensure your battery has enough charge before starting an update.',
        'ಅಪ್‌ಡೇಟ್ ಮಾಡುವ ಮೊದಲು [[Wi-Fi]] ಗೆ ಸಂಪರ್ಕಿಸಿ ಮತ್ತು ಬ್ಯಾಟರಿಯಲ್ಲಿ ಸಾಕಷ್ಟು ಚಾರ್ಜ್ ಇರಲಿ.',
        'अपडेट शुरू करने से पहले [[Wi-Fi]] से जुड़ें और फ़ोन में पर्याप्त बैटरी रखें।',
        'अपडेट करण्यापूर्वी [[Wi-Fi]] जोडा आणि फोनमध्ये पुरेशी बॅटरी ठेवा।',
        'আপডেট করার আগে [[Wi-Fi]] সংযোগ দিন এবং ফোনে পর্যাপ্ত চার্জ রাখুন।',
        'அப்டேட் செய்வதற்கு முன் [[Wi-Fi]] இணைத்துப் போதுமான பேட்டரி இருக்குமாறு பார்த்துக் கொள்ளவும்.',
        'અપડેટ કરતા પહેલાં [[Wi-Fi]] સાથે જોડાઓ અને પૂરતી બેટરી રાખો.'
      ),
      makeStep(
        2,
        'For system updates, open [[Settings]] and tap [[System update]] or [[Software update]].',
        'ಸಿಸ್ಟಮ್ ಅಪ್‌ಡೇಟ್‌ಗಾಗಿ [[Settings]] ತೆರೆದು [[System update]] ಅಥವಾ [[Software update]] ಟ್ಯಾಪ್ ಮಾಡಿ.',
        'सिस्टम अपडेट के लिए [[Settings]] खोलें और [[System update]] या [[Software update]] टैप करें।',
        'सिस्टम अपडेटसाठी [[Settings]] उघडून [[System update]] किंवा [[Software update]] टॅप करा।',
        'সিস্টেম আপডেটের জন্য [[Settings]] খুলে [[System update]] বা [[Software update]] ট্যাপ করুন।',
        'சிஸ்டம் அப்டேட்டிற்கு [[Settings]] திறந்து [[System update]] அல்லது [[Software update]] தட்டவும்.',
        'સિસ્ટમ અપડેટ માટે [[Settings]] ખોલી [[System update]] અથવા [[Software update]] ટૅપ કરો.'
      ),
      makeStep(
        3,
        'Tap [[Download and install]] or [[Update all]] in [[Google Play Store]] and let it finish calmly.',
        '[[Download and install]] ಅಥವಾ [[Google Play Store]] ನಲ್ಲಿ [[Update all]] ಒತ್ತಿ ಪೂರ್ಣಗೊಳ್ಳಲು ಬಿಡಿ.',
        '[[Download and install]] या [[Google Play Store]] में [[Update all]] टैप करें और पूरा होने दें।',
        '[[Download and install]] किंवा [[Google Play Store]] मध्ये [[Update all]] टॅप करून पूर्ण होऊ द्या।',
        '[[Download and install]] বা [[Google Play Store]]-এ [[Update all]] ট্যাপ করে শেষ হতে দিন।',
        '[[Download and install]] அல்லது [[Google Play Store]]-இல் [[Update all]] தட்டி முடிய விடவும்.',
        '[[Download and install]] અથવા [[Google Play Store]] માં [[Update all]] ટૅપ કરી પૂર્ણ થવા દો.'
      )
    ]
  },
  {
    id: 'hiding-lock-screen-notifications',
    categoryId: 'phone-security',
    icon: 'eyeoff',
    simulatorType: 'lock-notifications',
    title: L(
      'Hiding Private Messages on the Lock Screen',
      'ಲಾಕ್ ಸ್ಕ್ರೀನ್‌ನಲ್ಲಿ ಖಾಸಗಿ ಮೆಸೇಜ್‌ಗಳನ್ನು ಮರೆಮಾಡುವುದು',
      'लॉक स्क्रीन पर निजी संदेश छिपाना',
      'लॉक स्क्रीनवर खाजगी मेसेज लपवणे',
      'লক স্ক্রিনে ব্যক্তিগত মেসেজ লুকিয়ে রাখা',
      'பூட்டுத் திரையில் தனிப்பட்ட செய்திகளை மறைத்தல்',
      'લોક સ્ક્રીન પર ખાનગી મેસેજ છુપાવવા'
    ),
    steps: [
      makeStep(
        1,
        'Open [[Settings]] and tap [[Notifications]] or [[Lock screen]].',
        '[[Settings]] ತೆರೆದು [[Notifications]] ಅಥವಾ [[Lock screen]] ಟ್ಯಾಪ್ ಮಾಡಿ.',
        '[[Settings]] खोलें और [[Notifications]] या [[Lock screen]] टैप करें।',
        '[[Settings]] उघडून [[Notifications]] किंवा [[Lock screen]] टॅप करा।',
        '[[Settings]] খুলে [[Notifications]] বা [[Lock screen]] ট্যাপ করুন।',
        '[[Settings]] திறந்து [[Notifications]] அல்லது [[Lock screen]] தட்டவும்.',
        '[[Settings]] ખોલી [[Notifications]] અથવા [[Lock screen]] ટૅપ કરો.'
      ),
      makeStep(
        2,
        'Tap [[Notifications on lock screen]] or [[Sensitive notifications]].',
        '[[Notifications on lock screen]] ಅಥವಾ [[Sensitive notifications]] ಟ್ಯಾಪ್ ಮಾಡಿ.',
        '[[Notifications on lock screen]] या [[Sensitive notifications]] टैप करें।',
        '[[Notifications on lock screen]] किंवा [[Sensitive notifications]] टॅप करा।',
        '[[Notifications on lock screen]] বা [[Sensitive notifications]] ট্যাপ করুন।',
        '[[Notifications on lock screen]] அல்லது [[Sensitive notifications]] தட்டவும்.',
        '[[Notifications on lock screen]] અથવા [[Sensitive notifications]] ટૅપ કરો.'
      ),
      makeStep(
        3,
        'Choose [[Hide sensitive content]] so OTPs and private chats stay hidden until you unlock.',
        'OTP ಮತ್ತು ಖಾಸಗಿ ಚಾಟ್‌ಗಳು ಅನ್‌ಲಾಕ್ ಮಾಡುವವರೆಗೆ ಕಾಣದಿರಲು [[Hide sensitive content]] ಆರಿಸಿ.',
        'OTP और निजी चैट अनलॉक करने तक छिपे रहें इसके लिए [[Hide sensitive content]] चुनें।',
        'OTP व खाजगी मेसेज अनलॉक होईपर्यंत लपलेले राहावेत म्हणून [[Hide sensitive content]] निवडा।',
        'OTP ও ব্যক্তিগত চ্যাট আনলক না করা পর্যন্ত লুকানো রাখতে [[Hide sensitive content]] বেছে নিন।',
        'OTP மற்றும் தனிப்பட்ட செய்திகள் திறக்கும் வரை மறைய [[Hide sensitive content]] தேர்ந்தெடுக்கவும்.',
        'OTP અને ખાનગી ચેટ અનલોક થાય ત્યાં સુધી છુપાયેલા રહે તે માટે [[Hide sensitive content]] પસંદ કરો.'
      )
    ]
  },
  {
    id: 'sim-security-and-backup',
    categoryId: 'phone-security',
    icon: 'backup',
    simulatorType: 'sim-backup',
    title: L(
      'Protecting Your SIM and Backing Up Contacts & Photos',
      'SIM ರಕ್ಷಣೆ ಮತ್ತು ಕಾಂಟ್ಯಾಕ್ಟ್ ಹಾಗೂ ಫೋಟೋ ಬ್ಯಾಕಪ್ ಮಾಡುವುದು',
      'SIM की सुरक्षा और कॉन्टैक्ट व फ़ोटो का बैकअप',
      'SIM सुरक्षा आणि कॉन्टॅक्ट व फोटो बॅकअप',
      'SIM সুরক্ষা এবং কন্ট্যাক্ট ও ছবির ব্যাকআপ',
      'SIM பாதுகாப்பு மற்றும் தொடர்புகள், புகைப்படங்கள் காப்புப்பிரதி',
      'SIM સુરક્ષા અને કોન્ટેક્ટ તથા ફોટાનો બેકઅપ'
    ),
    steps: [
      makeStep(
        1,
        'Open [[Settings]], tap [[Security]] → [[SIM card lock]], and set a [[SIM PIN]] if you want extra SIM protection.',
        '[[Settings]] ತೆರೆದು [[Security]] → [[SIM card lock]] ಒತ್ತಿ ಹೆಚ್ಚಿನ ರಕ್ಷಣೆಗೆ [[SIM PIN]] ಸೆಟ್ ಮಾಡಿ.',
        '[[Settings]] खोलें, [[Security]] → [[SIM card lock]] टैप करें और अतिरिक्त सुरक्षा के लिए [[SIM PIN]] सेट करें।',
        '[[Settings]] उघडून [[Security]] → [[SIM card lock]] दाबा आणि [[SIM PIN]] सेट करा।',
        '[[Settings]] খুলে [[Security]] → [[SIM card lock]] ট্যাপ করে বাড়তি নিরাপত্তায় [[SIM PIN]] দিন।',
        '[[Settings]] திறந்து [[Security]] → [[SIM card lock]] தட்டி [[SIM PIN]] அமைக்கவும்.',
        '[[Settings]] ખોલી [[Security]] → [[SIM card lock]] ટૅપ કરી [[SIM PIN]] સેટ કરો.'
      ),
      makeStep(
        2,
        'Open [[Settings]] → [[System]] → [[Backup]] and turn on [[Backup by Google One]] or [[Back up now]].',
        '[[Settings]] → [[System]] → [[Backup]] ತೆರೆದು [[Backup by Google One]] ಅಥವಾ [[Back up now]] ಆನ್ ಮಾಡಿ.',
        '[[Settings]] → [[System]] → [[Backup]] खोलें और [[Backup by Google One]] या [[Back up now]] चालू करें।',
        '[[Settings]] → [[System]] → [[Backup]] उघडून [[Backup by Google One]] किंवा [[Back up now]] सुरू करा।',
        '[[Settings]] → [[System]] → [[Backup]] খুলে [[Backup by Google One]] বা [[Back up now]] চালু করুন।',
        '[[Settings]] → [[System]] → [[Backup]] திறந்து [[Backup by Google One]] அல்லது [[Back up now]] ஆன் செய்யவும்.',
        '[[Settings]] → [[System]] → [[Backup]] ખોલી [[Backup by Google One]] અથવા [[Back up now]] ચાલુ કરો.'
      ),
      makeStep(
        3,
        'Ensure [[Google Photos]] backup is on so your family memories stay safe even if you get a new phone.',
        'ಹೊಸ ಫೋನ್ ತೆಗೆದುಕೊಂಡರೂ ಕುಟುಂಬದ ಫೋಟೋಗಳು ಸುರಕ್ಷಿತವಾಗಿರಲು [[Google Photos]] ಬ್ಯಾಕಪ್ ಆನ್ ಇರಲಿ.',
        'नया फ़ोन लेने पर भी परिवार की यादें सुरक्षित रहें इसके लिए [[Google Photos]] बैकअप चालू रखें।',
        'नवीन फोन घेतल्यावरही फोटो सुरक्षित राहण्यासाठी [[Google Photos]] बॅकअप सुरू ठेवा।',
        'নতুন ফোন নিলেও পরিবারের ছবি নিরাপদ রাখতে [[Google Photos]] ব্যাকআপ চালু রাখুন।',
        'புதிய போன் வாங்கினாலும் குடும்பப் புகைப்படங்கள் பாதுகாப்பாக இருக்க [[Google Photos]] பேக்கப் ஆன் செய்யவும்.',
        'નવો ફોન લો ત્યારે પણ પરિવારના ફોટા સુરક્ષિત રહે તે માટે [[Google Photos]] બેકઅપ ચાલુ રાખો.'
      )
    ]
  }
];

if (typeof window !== 'undefined') {
  window.SAHAYAK_DEVICE_SECURITY_DATA = {
    SUPPORTED_LANGUAGES,
    DEVICE_SECURITY_CATEGORIES,
    DEVICE_SECURITY_LESSONS,
    SMARTPHONE_ICONS
  };
  window.LESSONS_DEVICE_SECURITY = DEVICE_SECURITY_LESSONS;
}