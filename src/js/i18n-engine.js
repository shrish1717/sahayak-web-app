window.renderAnchoredText = function (rawText) {
  if (!rawText) return '';
  const escaped = String(rawText)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  return escaped.replace(/\[\[(.*?)\]\]/g, '<kbd class="phone-term">$1</kbd>');
};

const STATIC_UI_TRANSLATIONS = {
  hi: {
    'Home': 'होम',
    'Back to Home': '← होम पर वापस जाएं',
    'Ask a question or search a phone problem (type or use voice)': 'कोई सवाल पूछें या फ़ोन की समस्या खोजें (लिखें या बोलें)',
    'Try: no sound, wifi, batery, upi, whatsapp, scam...': 'उदाहरण: आवाज़, वाई-फ़ाई, बैटरी, UPI, व्हाट्सएप...',
    'Voice Search': '🎤 बोलकर खोजें',
    'Clear': 'साफ़ करें',
    'Learn Your Phone Step by Step': 'अपना फ़ोन चलाना सीखें — आसान चरणों में',
    'Choose a topic below or use the 8-icon symbol guide.': 'नीचे कोई विषय चुनें या 8-चिह्न प्रतीक गाइड देखें।',
    'High Contrast': 'हाई कंट्रास्ट',
    'Language': 'भाषा',
    'Offline Ready': 'ऑफ़लाइन तैयार',
    'Print Cheat Sheet': 'प्रिंट / सेव करें'
  },
  kn: {
    'Home': 'ಮುಖಪುಟ',
    'Back to Home': '← ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
    'Ask a question or search a phone problem (type or use voice)': 'ಪ್ರಶ್ನೆ ಕೇಳಿ ಅಥವಾ ಫೋನ್ ಸಮಸ್ಯೆ ಹುಡುಕಿ (ಟೈಪ್ ಮಾಡಿ ಅಥವಾ ಮಾತನಾಡಿ)',
    'Try: no sound, wifi, batery, upi, whatsapp, scam...': 'ಉದಾ: ಧ್ವನಿ, ವೈ-ಫೈ, ಬ್ಯಾಟರಿ, UPI, ವಾಟ್ಸಾಪ್...',
    'Voice Search': '🎤 ಮಾತನಾಡಿ ಹುಡುಕಿ',
    'Clear': 'ಅಳಿಸಿ',
    'Learn Your Phone Step by Step': 'ನಿಮ್ಮ ಫೋನ್ ಬಳಸುವುದನ್ನು ಹಂತ ಹಂತವಾಗಿ ಕಲಿಯಿರಿ',
    'Choose a topic below or use the 8-icon symbol guide.': 'ಕೆಳಗಿನ ವಿಷಯವನ್ನು ಆಯ್ಕೆಮಾಡಿ ಅಥವಾ 8-ಚಿಹ್ನೆಗಳ ಮಾರ್ಗದರ್ಶಿ ಬಳಸಿ.',
    'High Contrast': 'ಹೆಚ್ಚಿನ ಕಾಂಟ್ರಾಸ್ಟ್',
    'Language': 'ಭಾಷೆ',
    'Offline Ready': 'ಆಫ್‌ಲೈನ್ ಸಿದ್ಧ',
    'Print Cheat Sheet': 'ಮುದ್ರಿಸಿ / ಉಳಿಸಿ'
  },
  mr: {
    'Home': 'मुख्य पान',
    'Back to Home': '← मुख्य पानावर परत जा',
    'Ask a question or search a phone problem (type or use voice)': 'प्रश्न विचारा किंवा फोनची समस्या शोधा (टाइप करा किंवा बोला)',
    'Voice Search': '🎤 बोलून शोधा',
    'Clear': 'साफ करा',
    'Learn Your Phone Step by Step': 'तुमचा फोन टप्प्याटप्प्याने चालवायला शिका',
    'Choose a topic below or use the 8-icon symbol guide.': 'खालील विषय निवडा किंवा 8-चिन्ह मार्गदर्शक वापरा.',
    'High Contrast': 'हाय कॉन्ट्रास्ट',
    'Language': 'भाषा',
    'Offline Ready': 'ऑफलाइन तयार'
  },
  bn: {
    'Home': 'হোম',
    'Back to Home': '← হোমে ফিরে যান',
    'Ask a question or search a phone problem (type or use voice)': 'প্রশ্ন করুন বা ফোনের সমস্যা খুঁজুন (লিখুন বা বলুন)',
    'Voice Search': '🎤 বলে খুঁজুন',
    'Clear': 'মুছুন',
    'Learn Your Phone Step by Step': 'ধাপে ধাপে আপনার ফোন চালানো শিখুন',
    'Choose a topic below or use the 8-icon symbol guide.': 'নিচের একটি বিষয় বেছে নিন বা ৮-চিহ্নের গাইড দেখুন।',
    'High Contrast': 'হাই কনট্রাস্ট',
    'Language': 'ভাষা',
    'Offline Ready': 'অফলাইন প্রস্তুত'
  },
  ta: {
    'Home': 'முகப்பு',
    'Back to Home': '← முகப்புக்குத் திரும்புக',
    'Ask a question or search a phone problem (type or use voice)': 'கேள்வி கேளுங்கள் அல்லது போன் சிக்கலைத் தேடுங்கள் (தட்டச்சு அல்லது குரல்)',
    'Voice Search': '🎤 பேசித் தேடுங்கள்',
    'Clear': 'அழி',
    'Learn Your Phone Step by Step': 'உங்கள் போனை படிப்படியாகக் கற்றுக்கொள்ளுங்கள்',
    'Choose a topic below or use the 8-icon symbol guide.': 'கீழே ஒரு தலைப்பைத் தேர்ந்தெடுக்கவும் அல்லது 8-சின்ன வழிகாட்டியைப் பயன்படுத்தவும்.',
    'High Contrast': 'அதிக மாறுபாடு',
    'Language': 'மொழி',
    'Offline Ready': 'ஆஃப்லைன் தயார்'
  },
  gu: {
    'Home': 'હોમ',
    'Back to Home': '← હોમ પર પાછા જાઓ',
    'Ask a question or search a phone problem (type or use voice)': 'પ્રશ્ન પૂછો અથવા ફોનની સમસ્યા શોધો (લખો અથવા બોલો)',
    'Voice Search': '🎤 બોલીને શોધો',
    'Clear': 'સાફ કરો',
    'Learn Your Phone Step by Step': 'તમારો ફોન પગલું-દર-પગલું શીખો',
    'Choose a topic below or use the 8-icon symbol guide.': 'નીચેનો વિષય પસંદ કરો અથવા 8-ચિહ્ન માર્ગદર્શિકા જુઓ.',
    'High Contrast': 'હાઈ કોન્ટ્રાસ્ટ',
    'Language': 'ભાષા',
    'Offline Ready': 'ઑફલાઇન તૈયાર'
  }
};

function normalizeUiKey(str) {
  return String(str || '')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

window.applyLanguage = function (langCode) {
  const dict = (window.I18N_UI && window.I18N_UI[langCode]) || (window.I18N_UI && window.I18N_UI.en);
  document.documentElement.lang = langCode;

  if (dict) {
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const path = el.getAttribute('data-i18n').split('.');
      let value = dict;
      for (const key of path) {
        value = value && value[key];
      }
      if (typeof value === 'string') {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = value;
        } else {
          el.innerHTML = window.renderAnchoredText(value);
        }
      }
    });
  }

  const phraseMap = STATIC_UI_TRANSLATIONS[langCode] || {};
  const reverseLookup = {};
  Object.values(STATIC_UI_TRANSLATIONS).forEach((langMap) => {
    Object.entries(langMap).forEach(([enText, localText]) => {
      reverseLookup[normalizeUiKey(localText)] = enText;
    });
  });

  document.querySelectorAll('h1, h2, p, label, button, a, span').forEach((el) => {
    if (el.children.length > 0) return;
    const normalized = normalizeUiKey(el.textContent);
    const canonicalEn = reverseLookup[normalized] || normalized;
    if (langCode === 'en' && reverseLookup[normalized]) {
      el.textContent = canonicalEn;
    } else if (phraseMap[canonicalEn]) {
      el.textContent = phraseMap[canonicalEn];
    }
  });

  document.querySelectorAll('input[placeholder]').forEach((inp) => {
    const normalizedPh = normalizeUiKey(inp.getAttribute('placeholder'));
    const canonicalEn = reverseLookup[normalizedPh] || normalizedPh;
    if (langCode === 'en' && reverseLookup[normalizedPh]) {
      inp.setAttribute('placeholder', canonicalEn);
    } else if (phraseMap[canonicalEn]) {
      inp.setAttribute('placeholder', phraseMap[canonicalEn]);
    }
  });
};