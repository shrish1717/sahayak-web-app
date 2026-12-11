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
    'Print Cheat Sheet': 'प्रिंट / सेव करें',
    'Open Lesson →': 'पाठ खोलें →'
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
    'Print Cheat Sheet': 'ಮುದ್ರಿಸಿ / ಉಳಿಸಿ',
    'Open Lesson →': 'ಪಾಠ ತೆರೆಯಿರಿ →'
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
    'Offline Ready': 'ऑफलाइन तयार',
    'Open Lesson →': 'धडा उघडा →'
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
    'Offline Ready': 'অফলাইন প্রস্তুত',
    'Open Lesson →': 'পাঠ খুলুন →'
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
    'Offline Ready': 'ஆஃப்லைன் தயார்',
    'Open Lesson →': 'பாடத்தைத் திற →'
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
    'Offline Ready': 'ઑફલાઇન તૈયાર',
    'Open Lesson →': 'પાઠ ખોલો →'
  }
};

function normalizeUiKey(str) {
  return String(str || '')
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/\s+/g, ' ')
    .trim();
}

const GLOSSARY_FULL_7LANG = {
  en: {
    heading: 'Visual Phone Symbol Glossary',
    subheading: 'Tap any of the 8 common phone symbols to see what it means.',
    printBtn: '1-Tap Print Cheat Sheet',
    whatMeans: 'What it means:',
    whereSee: 'Where you see it:',
    helpfulTip: 'Helpful tip:',
    items: [
      { name: 'Wi-Fi Signal', desc: 'Shows your phone is connected to wireless internet.', where: 'Top corner of your screen and in Quick Settings.', tip: 'Full curved bars mean a strong signal. An exclamation mark means no internet.' },
      { name: 'Battery & Power', desc: 'Shows how much battery charge is left.', where: 'Top-right corner of your screen.', tip: 'Charge your phone before it drops below 20% so it never switches off suddenly.' },
      { name: 'Settings (Gear)', desc: 'Opens your main phone controls like text size, sound, and Wi-Fi.', where: 'On your Home screen, App Drawer, or Quick Settings shade.', tip: 'Look for this wheel icon whenever you want to adjust brightness or ringtone.' },
      { name: 'Search (Magnifier)', desc: 'Lets you find apps, messages, contacts, or help topics.', where: 'At the top of Settings, WhatsApp, Contacts, and Play Store.', tip: 'Tap the magnifying glass and type just the first 2–3 letters of what you need.' },
      { name: 'Volume & Sound', desc: 'Controls ringtone, call, and video loudness.', where: 'When you press the side volume buttons or inside Sound settings.', tip: 'Make sure the bell icon does not have a line through it so you do not miss calls.' },
      { name: 'Bluetooth', desc: 'Connects wireless headphones, speakers, or car audio.', where: 'In Quick Settings (swipe down from top) and Settings.', tip: 'Turn Bluetooth off when not in use to save battery.' },
      { name: 'Camera & Photos', desc: 'Opens your camera to take pictures or record videos.', where: 'On your Home screen, Lock screen corner, and inside WhatsApp.', tip: 'Wipe the back camera lens gently with a soft cloth if photos look blurry.' },
      { name: 'Lock & Security', desc: 'Protects your phone screen or shows a website connection is private.', where: 'Browser address bar and Security / Passcode settings.', tip: 'Never share your unlock PIN or one-time codes with callers or text links.' }
    ]
  },
  kn: {
    heading: 'ಫೋನ್ ಚಿಹ್ನೆಗಳ ಮಾರ್ಗದರ್ಶಿ',
    subheading: 'ಅದರ ಅರ್ಥವನ್ನು ತಿಳಿಯಲು ಕೆಳಗಿನ 8 ಚಿಹ್ನೆಗಳಲ್ಲಿ ಯಾವುದನ್ನಾದರೂ ಒತ್ತಿರಿ.',
    printBtn: 'ಮುದ್ರಿಸಿ / ಉಳಿಸಿ',
    whatMeans: 'ಇದರ ಅರ್ಥ:',
    whereSee: 'ಎಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ:',
    helpfulTip: 'ಉಪಯುಕ್ತ ಸಲಹೆ:',
    items: [
      { name: 'Wi-Fi ಸಿಗ್ನಲ್', desc: 'ನಿಮ್ಮ ಫೋನ್ ವೈರ್‌ಲೆಸ್ ಇಂಟರ್ನೆಟ್‌ಗೆ ಸಂಪರ್ಕಗೊಂಡಿದೆ ಎಂದು ತೋರಿಸುತ್ತದೆ.', where: 'ಪರದೆಯ ಮೇಲಿನ ಮೂಲೆಯಲ್ಲಿ ಮತ್ತು Quick Settings ನಲ್ಲಿ.', tip: 'ಪೂರ್ಣ ಗೆರೆಗಳಿದ್ದರೆ ಸಿಗ್ನಲ್ ಬಲವಾಗಿದೆ; ಆಶ್ಚರ್ಯಚಿಹ್ನೆ (!) ಇದ್ದರೆ ಇಂಟರ್ನೆಟ್ ಇಲ್ಲ ಎಂದರ್ಥ.' },
      { name: 'ಬ್ಯಾಟರಿ ಮತ್ತು ಪವರ್', desc: 'ಫೋನಿನಲ್ಲಿ ಎಷ್ಟು ಬ್ಯಾಟರಿ ಚಾರ್ಜ್ ಉಳಿದಿದೆ ಎಂದು ತೋರಿಸುತ್ತದೆ.', where: 'ನಿಮ್ಮ ಪರದೆಯ ಮೇಲಿನ ಬಲ ಮೂಲೆಯಲ್ಲಿ.', tip: 'ಬ್ಯಾಟರಿ 20% ಕ್ಕಿಂತ ಕಡಿಮೆಯಾಗುವ ಮೊದಲೇ ಚಾರ್ಜ್ ಮಾಡಿ.' },
      { name: 'Settings (ಸೆಟ್ಟಿಂಗ್ಸ್)', desc: 'ಅಕ್ಷರದ ಗಾತ್ರ, ಧ್ವನಿ ಮತ್ತು Wi-Fi ನಿಯಂತ್ರಣಗಳನ್ನು ತೆರೆಯುತ್ತದೆ.', where: 'ಮುಖಪುಟದಲ್ಲಿ ಅಥವಾ ಮೇಲಿನಿಂದ ಕೆಳಕ್ಕೆ ಎಳೆದಾಗ ಕಾಣಿಸುತ್ತದೆ.', tip: 'ರಿಂಗ್‌ಟೋನ್ ಅಥವಾ ಪರದೆಯ ಬೆಳಕನ್ನು ಬದಲಾಯಿಸಲು ಈ ಚಕ್ರದ ಚಿಹ್ನೆಯನ್ನು ಒತ್ತಿರಿ.' },
      { name: 'Search (ಹುಡುಕಿ)', desc: 'ಆಪ್‌ಗಳು, ಸಂದೇಶಗಳು ಅಥವಾ ಸಂಪರ್ಕಗಳನ್ನು ಹುಡುಕಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ.', where: 'Settings, WhatsApp ಮತ್ತು Contacts ಮೇಲ್ಭಾಗದಲ್ಲಿ.', tip: 'ಭೂತಕನ್ನಡಿ ಚಿಹ್ನೆಯನ್ನು ಒತ್ತಿ ನಿಮಗೆ ಬೇಕಾದ ಹೆಸರಿನ ಮೊದಲ 2-3 ಅಕ್ಷರಗಳನ್ನು ಟೈಪ್ ಮಾಡಿ.' },
      { name: 'ಧ್ವನಿ (Volume)', desc: 'ರಿಂಗ್‌ಟೋನ್, ಕರೆ ಮತ್ತು ವೀಡಿಯೊ ಧ್ವನಿಯನ್ನು ನಿಯಂತ್ರಿಸುತ್ತದೆ.', where: 'ಫೋನ್ ಪಕ್ಕದ ಬಟನ್ ಒತ್ತಿದಾಗ ಅಥವಾ Sound ಸೆಟ್ಟಿಂಗ್‌ನಲ್ಲಿ.', tip: 'ಕರೆಗಳು ತಪ್ಪಿಹೋಗದಂತೆ ಗಂಟೆ ಚಿಹ್ನೆಯ ಮೇಲೆ ಅಡ್ಡ ಗೆರೆ ಇಲ್ಲದಿರುವುದನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.' },
      { name: 'Bluetooth (ಬ್ಲೂಟೂತ್)', desc: 'ವೈರ್‌ಲೆಸ್ ಹೆಡ್‌ಫೋನ್ ಅಥವಾ ಸ್ಪೀಕರ್‌ಗಳನ್ನು ಸಂಪರ್ಕಿಸುತ್ತದೆ.', where: 'ಮೇಲಿನಿಂದ ಕೆಳಕ್ಕೆ ಎಳೆದಾಗ (Quick Settings) ಮತ್ತು Settings ನಲ್ಲಿ.', tip: 'ಬಳಸದಿದ್ದಾಗ ಬ್ಯಾಟರಿ ಉಳಿಸಲು Bluetooth ಆಫ್ ಮಾಡಿ.' },
      { name: 'ಕ್ಯಾಮೆರಾ ಮತ್ತು ಫೋಟೋ', desc: 'ಫೋಟೋ ತೆಗೆಯಲು ಅಥವಾ ವೀಡಿಯೊ ರೆಕಾರ್ಡ್ ಮಾಡಲು ಕ್ಯಾಮೆರಾ ತೆರೆಯುತ್ತದೆ.', where: 'ಮುಖಪುಟದಲ್ಲಿ ಮತ್ತು WhatsApp ಚಾಟ್‌ನ ಒಳಗೆ.', tip: 'ಫೋಟೋ ಮಸುಕಾಗಿ ಕಂಡರೆ ಕ್ಯಾಮೆರಾ ಲೆನ್ಸ್ ಅನ್ನು ಮೃದುವಾದ ಬಟ್ಟೆಯಿಂದ ಒರೆಸಿ.' },
      { name: 'ಲಾಕ್ ಮತ್ತು ಭದ್ರತೆ', desc: 'ನಿಮ್ಮ ಫೋನ್ ಪರದೆಯನ್ನು ರಕ್ಷಿಸುತ್ತದೆ ಮತ್ತು ಸುರಕ್ಷತೆಯನ್ನು ತೋರಿಸುತ್ತದೆ.', where: 'ಬ್ರೌಸರ್ ವಿಳಾಸ ಪಟ್ಟಿ ಮತ್ತು Security ಸೆಟ್ಟಿಂಗ್‌ಗಳಲ್ಲಿ.', tip: 'ನಿಮ್ಮ ಫೋನ್ PIN ಅಥವಾ OTP ಸಂಖ್ಯೆಯನ್ನು ಯಾರಿಗೂ ಹೇಳಬೇಡಿ.' }
    ]
  },
  hi: {
    heading: 'फ़ोन के मुख्य चिह्न (Symbol Glossary)',
    subheading: 'किसी भी चिह्न पर टैप करें और जानें कि उसका क्या मतलब है।',
    printBtn: 'प्रिंट / सेव करें',
    whatMeans: 'इसका मतलब:',
    whereSee: 'यह कहाँ दिखता है:',
    helpfulTip: 'जरूरी सुझाव:',
    items: [
      { name: 'Wi-Fi सिग्नल', desc: 'दिखाता है कि आपका फ़ोन वायरलेस इंटरनेट से जुड़ा है।', where: 'स्क्रीन के सबसे ऊपर कोने में और Quick Settings में।', tip: 'पूरी धारियाँ मतलब तेज़ इंटरनेट; विस्मयादिबोधक चिह्न (!) मतलब इंटरनेट नहीं है।' },
      { name: 'बैटरी और पावर', desc: 'दिखाता है कि फ़ोन में कितनी बैटरी बची है।', where: 'आपकी स्क्रीन के ऊपर दाईं ओर।', tip: 'बैटरी 20% से कम होने से पहले चार्ज पर लगा दें ताकि फ़ोन अचानक बंद न हो।' },
      { name: 'Settings (सेटिंग्स)', desc: 'अक्षर का आकार, आवाज़ और Wi-Fi जैसी मुख्य सेटिंग खोलता है।', where: 'होम स्क्रीन पर या ऊपर से नीचे स्वाइप करने पर।', tip: 'रिंगटोन या स्क्रीन की रोशनी बदलने के लिए इस पहिये जैसे आइकन पर टैप करें।' },
      { name: 'Search (खोजें)', desc: 'ऐप, मैसेज, संपर्क नंबर या मदद खोजने के लिए।', where: 'Settings, WhatsApp और Contacts के सबसे ऊपर।', tip: 'आवर्धक लेंस पर टैप करें और नाम के शुरुआती 2-3 अक्षर लिखें।' },
      { name: 'आवाज़ और रिंगटोन', desc: 'रिंगटोन, कॉल और वीडियो की आवाज़ कम या ज़्यादा करता है।', where: 'फ़ोन के साइड बटन दबाने पर या Sound सेटिंग में।', tip: 'सुनिश्चित करें कि घंटी के आइकन पर कटी हुई रेखा न हो ताकि कोई कॉल न छूटे।' },
      { name: 'Bluetooth (ब्लूटूथ)', desc: 'वायरलेस हेडफ़ोन, स्पीकर या कार ऑडियो जोड़ता है।', where: 'Quick Settings (ऊपर से नीचे खींचें) और Settings में।', tip: 'बैटरी बचाने के लिए उपयोग न होने पर Bluetooth बंद रखें।' },
      { name: 'कैमरा और फ़ोटो', desc: 'फ़ोटो खींचने या वीडियो बनाने के लिए कैमरा खोलता है।', where: 'होम स्क्रीन पर और WhatsApp चैट के अंदर।', tip: 'अगर फ़ोटो धुंधली आए तो कैमरे के लेंस को मुलायम कपड़े से साफ़ करें।' },
      { name: 'लॉक और सुरक्षा', desc: 'फ़ोन की स्क्रीन सुरक्षित रखता है या वेबसाइट की सुरक्षा दिखाता है।', where: 'ब्राउज़र एड्रेस बार और Security / Passcode सेटिंग में।', tip: 'अपना अनलॉक PIN या OTP किसी भी अनजान कॉलर या लिंक पर साझा न करें।' }
    ]
  },
  mr: {
    heading: 'फोनची मुख्य चिन्हे (Symbol Glossary)',
    subheading: 'त्याचा अर्थ पाहण्यासाठी खालील ८ चिन्हांपैकी कोणत्याही चिन्हावर टॅप करा.',
    printBtn: 'प्रिंट / सेव्ह करा',
    whatMeans: 'याचा अर्थ:',
    whereSee: 'हे कुठे दिसते:',
    helpfulTip: 'उपयुक्त टीप:',
    items: [
      { name: 'Wi-Fi सिग्नल', desc: 'तुमचा फोन वायरलेस इंटरनेटशी जोडलेला असल्याचे दाखवते.', where: 'स्क्रीनच्या वरच्या कोपऱ्यात आणि Quick Settings मध्ये.', tip: 'पूर्ण रेषा म्हणजे चांगले इंटरनेट; उद्गारचिन्ह (!) म्हणजे इंटरनेट बंद आहे.' },
      { name: 'बॅटरी आणि पॉवर', desc: 'फोनमध्ये किती बॅटरी चार्ज शिल्लक आहे ते दाखवते.', where: 'स्क्रीनच्या वरच्या उजव्या कोपऱ्यात.', tip: 'बॅटरी २०% पेक्षा कमी होण्यापूर्वी फोन चार्जिंगला लावा.' },
      { name: 'Settings (सेटिंग्ज)', desc: 'अक्षरांचा आकार, आवाज आणि Wi-Fi पर्याय उघडते.', where: 'होम स्क्रीनवर किंवा वरून खाली स्वाइप केल्यावर.', tip: 'रिंगटोन किंवा स्क्रीनचा प्रकाश बदलण्यासाठी या चक्रावर टॅप करा.' },
      { name: 'Search (शोधा)', desc: 'ॲप्स, मेसेज किंवा संपर्क शोधण्यासाठी मदत करते.', where: 'Settings, WhatsApp आणि Contacts च्या वरच्या बाजूला.', tip: 'भिंगाच्या चिन्हावर टॅप करून नावाची पहिली २-३ अक्षरे टाइप करा.' },
      { name: 'आवाज (Volume)', desc: 'रिंगटोन, कॉल आणि व्हिडिओचा आवाज नियंत्रित करते.', where: 'फोनचे बाजूचे बटण दाबल्यावर किंवा Sound सेटिंगमध्ये.', tip: 'कॉल चुकू नयेत म्हणून घंटा चिन्हावर तिरकी रेषा नसल्याची खात्री करा.' },
      { name: 'Bluetooth (ब्लूटूथ)', desc: 'वायरलेस हेडफोन किंवा स्पीकर जोडते.', where: 'Quick Settings आणि Settings मध्ये.', tip: 'बॅटरी वाचवण्यासाठी वापर नसताना Bluetooth बंद ठेवा.' },
      { name: 'कॅमेरा आणि फोटो', desc: 'फोटो काढण्यासाठी किंवा व्हिडिओ रेकॉर्ड करण्यासाठी कॅमेरा उघडते.', where: 'होम स्क्रीनवर आणि WhatsApp चॅटमध्ये.', tip: 'फोटो अस्पष्ट दिसल्यास कॅमेरा लेन्स मऊ कापडाने पुसून घ्या.' },
      { name: 'लॉक आणि सुरक्षा', desc: 'फोनची स्क्रीन सुरक्षित ठेवते आणि वेबसाइट सुरक्षित असल्याचे दाखवते.', where: 'ब्राउझर ॲड्रेस बार आणि Security सेटिंगमध्ये.', tip: 'तुमचा अनलॉक PIN किंवा OTP कोणालाही सांगू नका.' }
    ]
  },
  bn: {
    heading: 'ফোনের প্রতীক নির্দেশিকা (Symbol Glossary)',
    subheading: 'অর্থ জানতে নিচের ৮টি চিহ্নের যেকোনো একটিতে ট্যাপ করুন।',
    printBtn: 'প্রিন্ট / সেভ করুন',
    whatMeans: 'এর অর্থ:',
    whereSee: 'কোথায় দেখা যায়:',
    helpfulTip: 'দরকারি পরামর্শ:',
    items: [
      { name: 'Wi-Fi সিগন্যাল', desc: 'আপনার ফোন ওয়্যারলেস ইন্টারনেটের সাথে যুক্ত আছে তা দেখায়।', where: 'স্ক্রিনের উপরের কোণায় এবং Quick Settings-এ।', tip: 'পূর্ণ দাগ মানে ভালো সিগন্যাল; বিস্ময়সূচক চিহ্ন (!) মানে ইন্টারনেট নেই।' },
      { name: 'ব্যাটারি ও পাওয়ার', desc: 'ফোনে কতটুকু ব্যাটারি চার্জ বাকি আছে তা দেখায়।', where: 'স্ক্রিনের উপরের ডান কোণায়।', tip: 'ব্যাটারি ২০% এর নিচে নামার আগেই চার্জ দিন।' },
      { name: 'Settings (সেটিংস)', desc: 'লেখার আকার, সাউন্ড এবং Wi-Fi নিয়ন্ত্রণ খোলে।', where: 'হোম স্ক্রিনে বা উপর থেকে নিচে টানলে।', tip: 'রিংটোন বা স্ক্রিনের আলো বদলাতে এই চাকার আইকনে ট্যাপ করুন।' },
      { name: 'Search (খুঁজুন)', desc: 'অ্যাপ, মেসেজ বা কন্টাক্ট নম্বর খুঁজতে সাহায্য করে।', where: 'Settings, WhatsApp এবং Contacts-এর উপরে।', tip: 'আতশকাঁচ আইকনে ট্যাপ করে নামের প্রথম ২-৩টি অক্ষর লিখুন।' },
      { name: 'সাউন্ড ও ভলিউম', desc: 'রিংটোন, কল এবং ভিডিওর শব্দ কম বা বেশি করে।', where: 'ফোনের পাশের বাটন চাপলে বা Sound সেটিংসে।', tip: 'কল মিস না করতে ঘণ্টার আইকনে কাটা দাগ নেই তা নিশ্চিত করুন।' },
      { name: 'Bluetooth (ব্লুটুথ)', desc: 'ওয়্যারলেস হেডফোন বা স্পিকার যুক্ত করে।', where: 'Quick Settings এবং Settings-এ।', tip: 'ব্যাটারি বাঁচাতে ব্যবহার না করলে Bluetooth বন্ধ রাখুন।' },
      { name: 'ক্যামেরা ও ছবি', desc: 'ছবি তুলতে বা ভিডিও রেকর্ড করতে ক্যামেরা খোলে।', where: 'হোম স্ক্রিনে এবং WhatsApp চ্যাটের ভেতরে।', tip: 'ছবি ঝাপসা হলে নরম কাপড় দিয়ে ক্যামেরার লেন্স মুছে নিন।' },
      { name: 'লক ও নিরাপত্তা', desc: 'ফোনের স্ক্রিন সুরক্ষিত রাখে এবং ওয়েবসাইটের নিরাপত্তা দেখায়।', where: 'ব্রাউজার অ্যাড্রেস বার এবং Security সেটিংসে।', tip: 'আপনার আনলক PIN বা OTP কখনো কাউকে বলবেন না।' }
    ]
  },
  ta: {
    heading: 'போன் சின்னங்கள் வழிகாட்டி',
    subheading: 'அதன் பொருளை அறிய கீழே உள்ள 8 சின்னங்களில் எதையும் தட்டவும்.',
    printBtn: 'அச்சிடு / சேமி',
    whatMeans: 'இதன் பொருள்:',
    whereSee: 'எங்கே காணலாம்:',
    helpfulTip: 'பயனுள்ள குறிப்பு:',
    items: [
      { name: 'Wi-Fi சிக்னல்', desc: 'உங்கள் போன் வயர்லெஸ் இணையத்துடன் இணைக்கப்பட்டுள்ளதைக் காட்டுகிறது.', where: 'திரையின் மேல் மூலையிலும் Quick Settings-லும்.', tip: 'முழு கோடுகள் வலுவான சிக்னலைக் குறிக்கும்; ஆச்சரியக்குறி (!) இணையம் இல்லை என்பதைக் குறிக்கும்.' },
      { name: 'பேட்டரி & பவர்', desc: 'போனில் எவ்வளவு பேட்டரி சார்ஜ் உள்ளது என்பதைக் காட்டுகிறது.', where: 'திரையின் மேல் வலது மூலையில்.', tip: 'பேட்டரி 20%-க்கு கீழ் குறையும் முன்பே சார்ஜ் செய்யவும்.' },
      { name: 'Settings (அமைப்புகள்)', desc: 'எழுத்து அளவு, ஒலி மற்றும் Wi-Fi கட்டுப்பாடுகளைத் திறக்கும்.', where: 'முகப்புத் திரையில் அல்லது மேலிருந்து கீழே இழுக்கும்போது.', tip: 'ரிங்டோன் அல்லது திரை வெளிச்சத்தை மாற்ற இந்தச் சக்கர சின்னத்தைத் தட்டவும்.' },
      { name: 'Search (தேடு)', desc: 'செயலிகள், செய்திகள் அல்லது எண்களைத் தேட உதவும்.', where: 'Settings, WhatsApp மற்றும் Contacts மேற்பகுதியில்.', tip: 'பூதக்கண்ணாடி சின்னத்தைத் தட்டி பெயரின் முதல் 2-3 எழுத்துக்களைத் தட்டச்சு செய்யவும்.' },
      { name: 'ஒலி (Volume)', desc: 'ரிங்டோன், அழைப்பு மற்றும் வீடியோ ஒலியைக் கட்டுப்படுத்தும்.', where: 'போனின் பக்கவாட்டு பொத்தானை அழுத்தும்போது.', tip: 'அழைப்புகள் தவறாமல் இருக்க மணி சின்னத்தில் குறுக்குக் கோடு இல்லாமல் பார்த்துக்கொள்ளவும்.' },
      { name: 'Bluetooth (புளூடூத்)', desc: 'வயர்லெஸ் ஹெட்போன் அல்லது ஸ்பீக்கர்களை இணைக்கும்.', where: 'Quick Settings மற்றும் Settings-ல்.', tip: 'பேட்டரியைச் சேமிக்கப் பயன்படுத்தாதபோது Bluetooth-ஐ அணைத்து வைக்கவும்.' },
      { name: 'கேமரா & புகைப்படம்', desc: 'புகைப்படம் எடுக்க அல்லது வீடியோ பதிவு செய்ய கேமராவைத் திறக்கும்.', where: 'முகப்புத் திரையிலும் WhatsApp அரட்டையிலும்.', tip: 'புகைப்படம் மங்கலாக இருந்தால் மென்மையான துணியால் கேமரா லென்ஸைத் துடைக்கவும்.' },
      { name: 'பூட்டு & பாதுகாப்பு', desc: 'போன் திரையைப் பாதுகாக்கிறது மற்றும் இணையதளப் பாதுகாப்பைக் காட்டுகிறது.', where: 'உலாவி முகவரிப் பட்டையிலும் Security அமைப்புகளிலும்.', tip: 'உங்கள் கடவுச்சொல் (PIN) அல்லது OTP எண்களை யாரிடமும் பகிர வேண்டாம்.' }
    ]
  },
  gu: {
    heading: 'ફોનના ચિહ્નોની માર્ગદર્શિકા',
    subheading: 'તેનો અર્થ જાણવા માટે નીચેના 8 ચિહ્નોમાંથી કોઈપણ પર ટૅપ કરો.',
    printBtn: 'પ્રિન્ટ / સેવ કરો',
    whatMeans: 'તેનો અર્થ:',
    whereSee: 'ક્યાં જોવા મળે છે:',
    helpfulTip: 'ઉપયોગી ટિપ:',
    items: [
      { name: 'Wi-Fi સિગ્નલ', desc: 'તમારો ફોન વાયરલેસ ઇન્ટરનેટ સાથે જોડાયેલ છે તે બતાવે છે.', where: 'સ્ક્રીનના ઉપરના ખૂણામાં અને Quick Settings માં.', tip: 'પૂરી રેખાઓ મજબૂત સિગ્નલ બતાવે છે; ઉદ્ગાર ચિહ્ન (!) એટલે ઇન્ટરનેટ નથી.' },
      { name: 'બૅટરી અને પાવર', desc: 'ફોનમાં કેટલી બૅટરી ચાર્જ બાકી છે તે બતાવે છે.', where: 'સ્ક્રીનના ઉપરના જમણા ખૂણામાં.', tip: 'બૅટરી ૨૦% થી ઓછી થાય તે પહેલાં ચાર્જિંગ પર મૂકો.' },
      { name: 'Settings (સેટિંગ્સ)', desc: 'અક્ષરનું કદ, અવાજ અને Wi-Fi નિયંત્રણો ખોલે છે.', where: 'હોમ સ્ક્રીન પર અથવા ઉપરથી નીચે સ્વાઇપ કરવા પર.', tip: 'રિંગટોન અથવા સ્ક્રીનનો પ્રકાશ બદલવા માટે આ ચક્ર પર ટૅપ કરો.' },
      { name: 'Search (શોધો)', desc: 'એપ્સ, મેસેજ અથવા સંપર્કો શોધવામાં મદદ કરે છે.', where: 'Settings, WhatsApp અને Contacts ની ઉપર.', tip: 'બિલોરી કાચ પર ટૅપ કરીને નામના પહેલા ૨-૩ અક્ષરો લખો.' },
      { name: 'અવાજ (Volume)', desc: 'રિંગટોન, કૉલ અને વિડિયોનો અવાજ નિયંત્રિત કરે છે.', where: 'ફોનનું બાજુનું બટન દબાવવા પર અથવા Sound સેટિંગમાં.', tip: 'કૉલ ચૂકી ન જવાય તે માટે ઘંટડી પર આડી લીટી ન હોય તેની ખાતરી કરો.' },
      { name: 'Bluetooth (બ્લૂટૂથ)', desc: 'વાયરલેસ હેડફોન અથવા સ્પીકર જોડે છે.', where: 'Quick Settings અને Settings માં.', tip: 'બૅટરી બચાવવા માટે ઉપયોગ ન હોય ત્યારે Bluetooth બંધ રાખો.' },
      { name: 'કૅમેરા અને ફોટો', desc: 'ફોટો પાડવા અથવા વિડિયો રેકોર્ડ કરવા કૅમેરા ખોલે છે.', where: 'હોમ સ્ક્રીન પર અને WhatsApp ચૅટની અંદર.', tip: 'ફોટો ઝાંખો દેખાય તો નરમ કપડાથી કૅમેરા લેન્સ સાફ કરો.' },
      { name: 'લૉક અને સુરક્ષા', desc: 'ફોનની સ્ક્રીન સુરક્ષિત રાખે છે અને વેબસાઇટ સુરક્ષિત હોવાનું બતાવે છે.', where: 'બ્રાઉઝર એડ્રેસ બાર અને Security સેટિંગમાં.', tip: 'તમારો અનલૉક PIN અથવા OTP ક્યારેય કોઈને જણાવશો નહીં.' }
    ]
  }
};

window.translateGlossaryUI = function (langCode) {
  const activeLang = GLOSSARY_FULL_7LANG[langCode] ? langCode : 'en';
  const pack = GLOSSARY_FULL_7LANG[activeLang];

  const root = document.querySelector('#glossary-modal, #glossary-section, .glossary-panel, .symbol-glossary');
  if (!root) return;

  const titleEl = root.querySelector('h2');
  if (titleEl && titleEl.textContent !== pack.heading) titleEl.textContent = pack.heading;

  const subEl = root.querySelector('p');
  if (subEl && subEl.textContent !== pack.subheading) subEl.textContent = pack.subheading;

  const printBtn = root.querySelector('#print-glossary-btn, button[id*="print"]');
  if (printBtn && printBtn.textContent !== pack.printBtn) printBtn.textContent = pack.printBtn;

  const cards = root.querySelectorAll('#glossary-grid button, #glossary-grid .glossary-card, .glossary-grid button, .glossary-grid .glossary-card, .symbol-card');
  let selectedIndex = typeof window.__sahayakSelectedGlossaryIdx === 'number' ? window.__sahayakSelectedGlossaryIdx : 0;

  cards.forEach((card, idx) => {
    if (
      card.classList.contains('is-active') ||
      card.classList.contains('is-selected') ||
      card.getAttribute('aria-pressed') === 'true'
    ) {
      selectedIndex = idx;
    }
    const entry = pack.items[idx];
    if (!entry) return;
    const titleNode = card.querySelector('h3, strong, .glossary-title, span:nth-of-type(2)');
    const descNode = card.querySelector('p, .glossary-desc, span:last-of-type');
    if (titleNode && titleNode.textContent !== entry.name) titleNode.textContent = entry.name;
    if (descNode && descNode !== titleNode && descNode.textContent !== entry.desc) descNode.textContent = entry.desc;
  });

  const detailBox = root.querySelector('#glossary-detail, #glossary-detail-box, .glossary-detail, .symbol-detail-box');
  const activeEntry = pack.items[selectedIndex];
  if (detailBox && activeEntry) {
    const detailHeading = detailBox.querySelector('h3, strong.detail-title');
    if (detailHeading && detailHeading.textContent !== activeEntry.name) {
      detailHeading.textContent = activeEntry.name;
    }

    const detailRows = detailBox.querySelectorAll('p, div.detail-row, li');
    detailRows.forEach((row, rowIdx) => {
      const labelEl = row.querySelector('strong');
      if (!labelEl) return;
      const labelText = labelEl.textContent.trim();

      if (rowIdx === 0 || /what it means/i.test(labelText)) {
        row.innerHTML = `<strong>${pack.whatMeans}</strong> ${activeEntry.desc}`;
      } else if (rowIdx === 1 || /where you see it/i.test(labelText)) {
        row.innerHTML = `<strong>${pack.whereSee}</strong> ${activeEntry.where}`;
      } else if (rowIdx === 2 || /helpful tip/i.test(labelText)) {
        row.innerHTML = `<strong>${pack.helpfulTip}</strong> ${activeEntry.tip}`;
      }
    });
  }
};

document.addEventListener('click', (event) => {
  const clickedCard = event.target.closest('#glossary-grid button, #glossary-grid .glossary-card, .glossary-grid button, .symbol-card');
  if (clickedCard) {
    const allCards = Array.from(
      document.querySelectorAll('#glossary-grid button, #glossary-grid .glossary-card, .glossary-grid button, .symbol-card')
    );
    const clickedIdx = allCards.indexOf(clickedCard);
    if (clickedIdx >= 0) {
      window.__sahayakSelectedGlossaryIdx = clickedIdx;
    }

    requestAnimationFrame(() => {
      const lang = document.documentElement.lang || 'en';
      if (typeof window.translateGlossaryUI === 'function') {
        window.translateGlossaryUI(lang);
      }
    });
  }
}, true);


window.translateDynamicUI = function (langCode) {
  const activeLang = langCode || document.documentElement.lang || 'en';

  const PACKS = {
    en: {
      voiceIdle: 'Voice Search',
      listeningBtn: 'Listening...',
      listeningPrompt: 'Listening... speak now',
      startArrow: 'Start →',
      openLesson: 'Open Lesson →',
      lessonsCount: (n) => `${n} Lessons`,
      foundHeader: (n) => `Tap a matching lesson to open it (${n} found):`
    },
    hi: {
      voiceIdle: '🎤 बोलकर खोजें',
      listeningBtn: 'सुन रहा है...',
      listeningPrompt: 'सुन रहा है... अब बोलें',
      startArrow: 'शुरू करें →',
      openLesson: 'पाठ खोलें →',
      lessonsCount: (n) => `${n} पाठ`,
      foundHeader: (n) => `पाठ खोलने के लिए नीचे दिए गए परिणाम पर टैप करें (${n} मिले):`
    },
    kn: {
      voiceIdle: '🎤 ಮಾತನಾಡಿ ಹುಡುಕಿ',
      listeningBtn: 'ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದೆ...',
      listeningPrompt: 'ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದೆ... ಈಗ ಮಾತನಾಡಿ',
      startArrow: 'ಪ್ರಾರಂಭಿಸಿ →',
      openLesson: 'ಪಾಠ ತೆರೆಯಿರಿ →',
      lessonsCount: (n) => `${n} ಪಾಠಗಳು`,
      foundHeader: (n) => `ಪಾಠವನ್ನು ತೆರೆಯಲು ಕೆಳಗಿನ ಫಲಿತಾಂಶವನ್ನು ಒತ್ತಿರಿ (${n} ಕಂಡುಬಂದಿವೆ):`
    },
    mr: {
      voiceIdle: '🎤 बोलून शोधा',
      listeningBtn: 'ऐकत आहे...',
      listeningPrompt: 'ऐकत आहे... आता बोला',
      startArrow: 'सुरू करा →',
      openLesson: 'धडा उघडा →',
      lessonsCount: (n) => `${n} धडे`,
      foundHeader: (n) => `धडा उघडण्यासाठी खालील निकालावर टॅप करा (${n} सापडले):`
    },
    bn: {
      voiceIdle: '🎤 বলে খুঁজুন',
      listeningBtn: 'শুনছে...',
      listeningPrompt: 'শুনছে... এখন বলুন',
      startArrow: 'শুরু করুন →',
      openLesson: 'পাঠ খুলুন →',
      lessonsCount: (n) => `${n}টি পাঠ`,
      foundHeader: (n) => `পাঠ খুলতে নিচের ফলাফলে ট্যাপ করুন (${n}টি পাওয়া গেছে):`
    },
    ta: {
      voiceIdle: '🎤 பேசித் தேடுங்கள்',
      listeningBtn: 'கேட்கிறது...',
      listeningPrompt: 'கேட்கிறது... இப்போது பேசுங்கள்',
      startArrow: 'தொடங்கு →',
      openLesson: 'பாடத்தைத் திற →',
      lessonsCount: (n) => `${n} பாடங்கள்`,
      foundHeader: (n) => `பாடத்தைத் திறக்க கீழே உள்ள முடிவைத் தட்டவும் (${n} கிடைத்தன):`
    },
    gu: {
      voiceIdle: '🎤 બોલીને શોધો',
      listeningBtn: 'સાંભળે છે...',
      listeningPrompt: 'સાંભળે છે... હવે બોલો',
      startArrow: 'શરૂ કરો →',
      openLesson: 'પાઠ ખોલો →',
      lessonsCount: (n) => `${n} પાઠ`,
      foundHeader: (n) => `પાઠ ખોલવા માટે નીચેના પરિણામ પર ટૅપ કરો (${n} મળ્યા):`
    }
  };

  const t = PACKS[activeLang] || PACKS.en;
  const allVoiceIdle = Object.values(PACKS).map((p) => p.voiceIdle);
  const allListeningBtn = Object.values(PACKS).map((p) => p.listeningBtn);
  const allListeningPrompt = Object.values(PACKS).map((p) => p.listeningPrompt);
  const allStartArrow = Object.values(PACKS).map((p) => p.startArrow);
  const allOpenLesson = Object.values(PACKS).map((p) => p.openLesson);

  document.querySelectorAll('button, span, p, div, h3, h4').forEach((el) => {
    if (el.children.length > 0) return;
    const raw = el.textContent.trim();
    if (!raw) return;

    // 1. Voice Search button & "Listening... speak now" status
    if (el.id === 'voice-search-btn' || allVoiceIdle.includes(raw)) {
      if (el.textContent !== t.voiceIdle) el.textContent = t.voiceIdle;
      return;
    }
    if (allListeningBtn.includes(raw)) {
      if (el.textContent !== t.listeningBtn) el.textContent = t.listeningBtn;
      return;
    }
    if (allListeningPrompt.includes(raw) || /^Listening\.{0,3}\s*speak\s*now$/i.test(raw)) {
      if (el.textContent !== t.listeningPrompt) el.textContent = t.listeningPrompt;
      return;
    }

    // 2. Category Card "Start →" and "11 Lessons"
    if (allStartArrow.includes(raw) || /^Start\s*→?$/i.test(raw)) {
      if (el.textContent !== t.startArrow) el.textContent = t.startArrow;
      return;
    }
    const lessonNumMatch = raw.match(/^(\d+)\s*(?:Lessons|पाठ|ಪಾಠಗಳು|धडे|টি পাঠ|பாடங்கள்|પાઠ)$/i);
    if (lessonNumMatch) {
      const nextCount = t.lessonsCount(lessonNumMatch[1]);
      if (el.textContent !== nextCount) el.textContent = nextCount;
      return;
    }

    // 3. Search Results "Open Lesson →" and "Tap a matching lesson to open it (7 found):"
    if (allOpenLesson.includes(raw) || /^Open\s*Lesson\s*→?$/i.test(raw)) {
      if (el.textContent !== t.openLesson) el.textContent = t.openLesson;
      return;
    }
    const foundMatch = raw.match(/(?:Tap a matching lesson to open it|पाठ खोलने|ಪಾಠವನ್ನು ತೆರೆಯಲು|धडा उघडण्यासाठी|পাঠ খুলতে|பாடத்தைத் திறக்க|પાઠ ખોલવા).*?\((\d+)\s*(?:found|मिले|ಕಂಡುಬಂದಿವೆ|सापडले|টি পাওয়া গেছে|கிடைத்தன|મળ્યા)\)\s*:?$/i);
    if (foundMatch) {
      const nextHeader = t.foundHeader(foundMatch[1]);
      if (el.textContent !== nextHeader) el.textContent = nextHeader;
    }
  });
  if (typeof window.translateGlossaryUI === 'function') {
    window.translateGlossaryUI(activeLang);
  }
};

window.translateSearchResultsUI = window.translateDynamicUI;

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

  if (typeof window.translateGlossaryUI === 'function') {
    window.translateGlossaryUI(langCode);
  }
  if (typeof window.translateDynamicUI === 'function') {
    window.translateDynamicUI(langCode);
  }
};

// Safe, loop-free Voice Search helper + dynamic UI observer
(function initSafeVoiceHelpers() {
  const PHONETIC_TERMS = [
    [/व्हाट्स\s*[एऐ]प|वाट्स\s*[एऐ]प|ವಾಟ್ಸಾಪ್|व्हॉट्सॲप|হোয়াটসঅ্যাপ|வாட்ஸ்அப்|વોટ્સએપ/gi, 'WhatsApp'],
    [/वाई[\s-]*फाई|वाइ[\s-]*फाइ|ವೈ-ಫೈ|वाय-फाय|ওয়াই-ফাই|வை-ஃபை|વાઇ-ફાઇ/gi, 'Wi-Fi'],
    [/ओटीपी|ಒಟಿಪಿ|ওটিপি|ஓடிபி|ઓટીપી/gi, 'OTP'],
    [/यूपीआई|ಯುಪಿಐ|ইউপিআই|யுபிஐ|યુપીઆઇ/gi, 'UPI'],
    [/बैटरी|ಬ್ಯಾಟರಿ|बॅटरी|ব্যাটারি|பேட்டரி|બૅટરી/gi, 'battery'],
    [/ब्लूटूथ|ಬ್ಲೂಟೂತ್|ब्लूटूथ|ব্লুটুথ|புளூடூத்|બ્લૂટૂથ/gi, 'Bluetooth'],
    [/आवाज़|आवाज|ध्वनि|ಧ್ವನಿ|आवाज|সাউন্ড|ஒலி|અવાજ/gi, 'sound'],
    [/फ़ोटो|फोटो|कॅमेरा|कैमरा|ಕ್ಯಾಮೆರಾ|ক্যামেরা|கேமரா|કૅમેરા/gi, 'camera']
  ];

  let isNormalizing = false;
  let scheduled = false;

  function scheduleDynamicTranslate() {
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      window.translateDynamicUI(document.documentElement.lang || 'en');
    });
  }

  function setup() {
    const input = document.getElementById('search-input');
    const voiceBtn = document.getElementById('voice-search-btn');

    if (typeof MutationObserver !== 'undefined' && document.body) {
      new MutationObserver(scheduleDynamicTranslate).observe(document.body, {
        childList: true,
        subtree: true,
        characterData: true
      });
    }

    if (!input) return;

    let clearBtn = document.getElementById('search-clear-btn') || document.getElementById('sahayak-clear-btn');
    if (!clearBtn) {
      clearBtn = document.createElement('button');
      clearBtn.type = 'button';
      clearBtn.id = 'sahayak-clear-btn';
      clearBtn.className = 'btn btn-secondary';
      clearBtn.style.marginLeft = '8px';
      if (voiceBtn && voiceBtn.parentNode) {
        voiceBtn.parentNode.insertBefore(clearBtn, voiceBtn.nextSibling);
      }
    }

    function syncClearVisibility() {
      const lang = document.documentElement.lang || 'en';
      const labels = { en: 'Clear', hi: 'साफ़ करें', kn: 'ಅಳಿಸಿ', mr: 'साफ करा', bn: 'মুছুন', ta: 'அழி', gu: 'સાફ કરો' };
      clearBtn.textContent = labels[lang] || 'Clear';
      clearBtn.classList.remove('hidden');
      clearBtn.style.display = input.value.trim() ? 'inline-flex' : 'none';
    }

    clearBtn.addEventListener('click', () => {
      input.value = '';
      input.dispatchEvent(new Event('input', { bubbles: true }));
      syncClearVisibility();
      input.focus();
    });

    input.addEventListener('input', () => {
      syncClearVisibility();
      if (isNormalizing) return;

      let val = input.value;
      let changed = false;
      PHONETIC_TERMS.forEach(([pattern, replacement]) => {
        if (pattern.test(val)) {
          val = val.replace(pattern, replacement);
          changed = true;
        }
      });

      if (changed) {
        isNormalizing = true;
        input.value = val;
        input.dispatchEvent(new Event('input', { bubbles: true }));
        isNormalizing = false;
      }

      scheduleDynamicTranslate();
    });

    if (voiceBtn) {
      voiceBtn.addEventListener('click', () => {
        const label = voiceBtn.textContent.trim().toLowerCase();
        if (label.includes('listening') || label.includes('सुन रहा') || label.includes('ಕೇಳಿಸಿಕೊಳ್ಳುತ್ತಿದೆ')) {
          if (window.activeSpeechRecognition && typeof window.activeSpeechRecognition.stop === 'function') {
            window.activeSpeechRecognition.stop();
          }
        }
        scheduleDynamicTranslate();
      }, true);
    }

    syncClearVisibility();
    scheduleDynamicTranslate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }
})();