/**
 * Sahayak — Member 4: Interactive "Safe Sandbox" Simulators (Categories 3, 4, 5 + Emergency 112)
 *
 * Implements 19 beginner-safe, zero-risk interactive mock-phone simulators:
 *   Category 3 (8): whatsapp-calls, whatsapp-voice-notes, whatsapp-photos-location,
 *     whatsapp-delete-message, whatsapp-mute-storage, whatsapp-status, whatsapp-pdf,
 *     whatsapp-family-group
 *   Category 4 (5): maps-directions, book-cab-auto, order-medicines-groceries,
 *     digilocker-ids, read-translate-web
 *   Category 5 (5): upi-qr-pay, upi-balance-history, otp-pin-safety,
 *     spot-scam-sms, block-spam-callers
 *   Bonus Lock-Screen Safety (1): emergency-112 (also aliased to sos-112)
 */

function pickLang(dict, lang) {
  if (!dict) return '';
  if (typeof dict === 'string') return dict;
  return dict[lang] || dict.en || '';
}

function createTimerBag() {
  const timers = new Set();
  const intervals = new Set();
  return {
    setTimeout(fn, ms) {
      const id = window.setTimeout(() => {
        timers.delete(id);
        fn();
      }, ms);
      timers.add(id);
      return id;
    },
    setInterval(fn, ms) {
      const id = window.setInterval(fn, ms);
      intervals.add(id);
      return id;
    },
    clearAll() {
      timers.forEach((id) => window.clearTimeout(id));
      intervals.forEach((id) => window.clearInterval(id));
      timers.clear();
      intervals.clear();
    }
  };
}

// ============================================================================
// 7-LANGUAGE COACH PROMPTS & REASSURING FEEDBACK
// ============================================================================
const T = {
  // --- 1. WhatsApp Calls ---
  calls_step1: {
    en: 'Tap [[Video Call]] (camera) or [[Voice Call]] (phone) at the top to call Asha.',
    kn: 'ಆಶಾ ಅವರಿಗೆ ಕರೆ ಮಾಡಲು ಮೇಲೆ [[Video Call]] (ಕ್ಯಾಮೆರಾ) ಅಥವಾ [[Voice Call]] (ಫೋನ್) ಒತ್ತಿ.',
    hi: 'आशा को कॉल करने के लिए ऊपर [[Video Call]] (कैमरा) या [[Voice Call]] (फोन) दबाएँ।',
    mr: 'आशाला कॉल करण्यासाठी वर [[Video Call]] (कॅमेरा) किंवा [[Voice Call]] (फोन) दाबा.',
    bn: 'আশাকে কল করতে উপরে [[Video Call]] (ক্যামেরা) বা [[Voice Call]] (ফোন) চাপুন।',
    ta: 'ஆஷாவை அழைக்க மேலே [[Video Call]] (கேமரா) அல்லது [[Voice Call]] (தொலைபேசி) தட்டவும்.',
    gu: 'આશાને કૉલ કરવા ઉપર [[Video Call]] (કૅમેરા) કે [[Voice Call]] (ફોન) દબાવો.'
  },
  calls_ringing: {
    en: 'Ringing Asha... Wait a moment for her to answer.',
    kn: 'ಆಶಾ ಅವರಿಗೆ ರಿಂಗ್ ಆಗುತ್ತಿದೆ... ಅವರು ಕರೆ ಸ್ವೀಕರಿಸುವವರೆಗೆ ಸ್ವಲ್ಪ ಕಾಯಿರಿ.',
    hi: 'आशा के फोन पर घंटी जा रही है... उनके उठाने का इंतज़ार करें।',
    mr: 'आशाला रिंग जात आहे... तिने कॉल उचलेपर्यंत थोडे थांबा.',
    bn: 'আশার ফোনে রিং হচ্ছে... তিনি ধরা পর্যন্ত একটু অপেক্ষা করুন।',
    ta: 'ஆஷாவிற்கு ரிங் ஆகிறது... அவர் எடுக்கும் வரை சற்றுக் காத்திருக்கவும்.',
    gu: 'આશાના ફોન પર રિંગ વાગી રહી છે... તે ઉપાડે ત્યાં સુધી રાહ જુઓ.'
  },
  calls_connected: {
    en: 'Connected! Try [[Speaker]] or [[Mute]], then tap red [[End Call]] when done.',
    kn: 'ಸಂಪರ್ಕವಾಗಿದೆ! [[Speaker]] ಅಥವಾ [[Mute]] ಪ್ರಯತ್ನಿಸಿ, ಮುಗಿದ ಮೇಲೆ ಕೆಂಪು [[End Call]] ಒತ್ತಿ.',
    hi: 'कॉल जुड़ गई! [[Speaker]] या [[Mute]] आज़माएँ, फिर खत्म करने के लिए लाल [[End Call]] दबाएँ।',
    mr: 'कॉल जोडला गेला! [[Speaker]] किंवा [[Mute]] वापरून पहा, मग लाल [[End Call]] दाबा.',
    bn: 'কল যুক্ত হয়েছে! [[Speaker]] বা [[Mute]] চেষ্টা করুন, শেষে লাল [[End Call]] চাপুন।',
    ta: 'இணைந்தது! [[Speaker]] அல்லது [[Mute]] முயற்சித்து, முடிந்ததும் சிவப்பு [[End Call]] தட்டவும்.',
    gu: 'કૉલ જોડાઈ ગયો! [[Speaker]] કે [[Mute]] અજમાવો, પછી લાલ [[End Call]] દબાવો.'
  },
  calls_done: {
    en: 'Well done! You safely started and ended a WhatsApp call.',
    kn: 'ಭಲೇ! ನೀವು ಸುರಕ್ಷಿತವಾಗಿ WhatsApp ಕರೆ ಮಾಡಿ ಮುಗಿಸಿದ್ದೀರಿ.',
    hi: 'बहुत बढ़िया! आपने सुरक्षित तरीके से WhatsApp कॉल करना और बंद करना सीख लिया।',
    mr: 'शाब्बास! तुम्ही सुरक्षितपणे WhatsApp कॉल करून बंद केला आहे.',
    bn: 'দারুণ! আপনি নিরাপদে WhatsApp কল করা ও কাটা শিখে গেছেন।',
    ta: 'நன்று! WhatsApp அழைப்பைப் பாதுகாப்பாகச் செய்து முடித்துவிட்டீர்கள்.',
    gu: 'ખૂબ સરસ! તમે સુરક્ષિત રીતે WhatsApp કૉલ કરવાનું અને બંધ કરવાનું શીખી લીધું.'
  },

  // --- 2. Voice Notes ---
  voice_step1: {
    en: 'Tap the green [[Microphone]] button below to start recording your voice.',
    kn: 'ನಿಮ್ಮ ಧ್ವನಿ ರೆಕಾರ್ಡ್ ಮಾಡಲು ಕೆಳಗಿನ ಹಸಿರು [[Microphone]] ಬಟನ್ ಒತ್ತಿ.',
    hi: 'अपनी आवाज़ रिकॉर्ड करने के लिए नीचे हरा [[Microphone]] बटन दबाएँ।',
    mr: 'तुमचा आवाज रेकॉर्ड करण्यासाठी खालील हिरवे [[Microphone]] बटण दाबा.',
    bn: 'আপনার কণ্ঠস্বর রেকর্ড করতে নিচের সবুজ [[Microphone]] বোতাম চাপুন।',
    ta: 'உங்கள் குரலைப் பதிவு செய்ய கீழே உள்ள பச்சை [[Microphone]] பொத்தானைத் தட்டவும்.',
    gu: 'તમારો અવાજ રેકોર્ડ કરવા નીચેનું લીલું [[Microphone]] બટન દબાવો.'
  },
  voice_recording: {
    en: 'Recording your voice... Speak gently, then tap [[Send]] to deliver it.',
    kn: 'ನಿಮ್ಮ ಧ್ವನಿ ರೆಕಾರ್ಡ್ ಆಗುತ್ತಿದೆ... ಮಾತನಾಡಿ ನಂತರ [[Send]] ಒತ್ತಿ.',
    hi: 'आपकी आवाज़ रिकॉर्ड हो रही है... बोलने के बाद [[Send]] दबाएँ।',
    mr: 'तुमचा आवाज रेकॉर्ड होत आहे... बोलून झाल्यावर [[Send]] दाबा.',
    bn: 'আপনার কথা রেকর্ড হচ্ছে... বলা শেষ হলে [[Send]] চাপুন।',
    ta: 'உங்கள் குரல் பதிவாகிறது... பேசி முடித்ததும் [[Send]] தட்டவும்.',
    gu: 'તમારો અવાજ રેકોર્ડ થઈ રહ્યો છે... બોલીને પછી [[Send]] દબાવો.'
  },
  voice_done: {
    en: 'Voice note sent! Tap [[Play]] on the green bubble anytime to hear it.',
    kn: 'ಧ್ವನಿ ಸಂದೇಶ ಕಳುಹಿಸಲಾಗಿದೆ! ಕೇಳಲು ಹಸಿರು ಬಬಲ್ ಮೇಲಿನ [[Play]] ಒತ್ತಿ.',
    hi: 'वॉइस नोट चला गया! सुनने के लिए हरे बॉक्स में [[Play]] दबाएँ।',
    mr: 'व्हॉइस नोट पाठवला! ऐकण्यासाठी हिरव्या बॉक्समधील [[Play]] दाबा.',
    bn: 'ভয়েস নোট পাঠানো হয়েছে! শুনতে সবুজ বক্সে [[Play]] চাপুন।',
    ta: 'குரல் செய்தி அனுப்பப்பட்டது! கேட்க [[Play]] பொத்தானைத் தட்டவும்.',
    gu: 'વૉઇસ નોટ મોકલાઈ ગઈ! સાંભળવા માટે લીલા બૉક્સમાં [[Play]] દબાવો.'
  },

  // --- 3. Photos & Location ---
  loc_step1: {
    en: 'Tap [[Attach]] (the paperclip 📎 icon) to share a photo or your location.',
    kn: 'ಫೋಟೋ ಅಥವಾ ಸ್ಥಳ ಹಂಚಿಕೊಳ್ಳಲು [[Attach]] (ಪೇಪರ್‌ಕ್ಲಿಪ್ 📎) ಒತ್ತಿ.',
    hi: 'फोटो या लोकेशन भेजने के लिए [[Attach]] (पेपरक्लिप 📎) आइकन दबाएँ।',
    mr: 'फोटो किंवा लोकेशन शेअर करण्यासाठी [[Attach]] (पेपरक्लिप 📎) दाबा.',
    bn: 'ছবি বা লোকেশন পাঠাতে [[Attach]] (পেপারক্লিপ 📎) আইকনে ট্যাপ করুন।',
    ta: 'படம் அல்லது இருப்பிடம் பகிர [[Attach]] (பேப்பர்கிளிப் 📎) சின்னத்தைத் தட்டவும்.',
    gu: 'ફોટો કે લોકેશન મોકલવા [[Attach]] (પેપરક્લિપ 📎) આઇકન દબાવો.'
  },
  loc_step2: {
    en: 'Choose [[Gallery]] to send a photo, or [[Location]] to share where you are.',
    kn: 'ಫೋಟೋ ಕಳುಹಿಸಲು [[Gallery]] ಅಥವಾ ಜಾಗ ತಿಳಿಸಲು [[Location]] ಆರಿಸಿ.',
    hi: 'फोटो के लिए [[Gallery]] चुनें, या अपनी जगह बताने के लिए [[Location]] दबाएँ।',
    mr: 'फोटोसाठी [[Gallery]] किंवा जागेसाठी [[Location]] निवडा.',
    bn: 'ছবির জন্য [[Gallery]] বা অবস্থানের জন্য [[Location]] বেছে নিন।',
    ta: 'படத்திற்கு [[Gallery]] அல்லது இடத்திற்கு [[Location]] தேர்ந்தெடுக்கவும்.',
    gu: 'ફોટા માટે [[Gallery]] અથવા જગ્યા જણાવવા [[Location]] પસંદ કરો.'
  },
  loc_step3_loc: {
    en: 'Tap [[Share live location]] and press [[Send]] to share safely for 15 minutes.',
    kn: '15 ನಿಮಿಷ ಸುರಕ್ಷಿತವಾಗಿ ಹಂಚಿಕೊಳ್ಳಲು [[Share live location]] ಮತ್ತು [[Send]] ಒತ್ತಿ.',
    hi: '15 मिनट के लिए सुरक्षित साझा करने हेतु [[Share live location]] और [[Send]] दबाएँ।',
    mr: '15 मिनिटांसाठी शेअर करण्यास [[Share live location]] आणि [[Send]] दाबा.',
    bn: '১৫ মিনিটের জন্য নিরাপদে পাঠাতে [[Share live location]] ও [[Send]] চাপুন।',
    ta: '15 நிமிடங்களுக்குப் பகிர [[Share live location]] மற்றும் [[Send]] தட்டவும்.',
    gu: '15 મિનિટ માટે શેર કરવા [[Share live location]] અને [[Send]] દબાવો.'
  },
  loc_done: {
    en: 'Great job! Your family received it safely in the chat.',
    kn: 'ಅದ್ಭುತ! ನಿಮ್ಮ ಕುಟುಂಬದವರಿಗೆ ಚಾಟ್‌ನಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ತಲುಪಿದೆ.',
    hi: 'बहुत बढ़िया! परिवार को चैट में यह सुरक्षित मिल गया है।',
    mr: 'खूप छान! तुमच्या कुटुंबीयांना ते चॅटमध्ये सुरक्षित मिळाले आहे.',
    bn: 'দারুণ! আপনার পরিবার চ্যাটে সেটি নিরাপদে পেয়ে গেছে।',
    ta: 'மிக நன்று! உங்கள் குடும்பத்தினருக்குச் செய்தி பாதுகாப்பாகச் சென்றுவிட்டது.',
    gu: 'ખૂબ સરસ! તમારા પરિવારને ચૅટમાં તે સુરક્ષિત મળી ગયું છે.'
  },

  // --- 4. Delete for Everyone ---
  del_step1: {
    en: 'Tap the mistaken message ("Wrong photo sent!") to select it.',
    kn: 'ತಪ್ಪಾದ ಸಂದೇಶವನ್ನು ("Wrong photo sent!") ಆರಿಸಲು ಅದರ ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ.',
    hi: 'गलती से गए मैसेज ("Wrong photo sent!") को चुनने के लिए उस पर टैप करें।',
    mr: 'चुकलेल्या मेसेजवर ("Wrong photo sent!") टॅप करून तो निवडा.',
    bn: 'ভুল মেসেজটি ("Wrong photo sent!") বাছাই করতে সেটির ওপর ট্যাপ করুন।',
    ta: 'தவறான செய்தியைத் ("Wrong photo sent!") தேர்ந்தெடுக்க அதன் மேல் தட்டவும்.',
    gu: 'ભૂલથી ગયેલા મેસેજ ("Wrong photo sent!") ને પસંદ કરવા તેના પર ટૅપ કરો.'
  },
  del_step2: {
    en: 'Now tap the [[Delete]] (🗑️ trash) icon at the top-right.',
    kn: 'ಈಗ ಮೇಲೆ ಬಲಭಾಗದ [[Delete]] (🗑️ ಡಸ್ಟ್‌ಬಿನ್) ಐಕಾನ್ ಒತ್ತಿ.',
    hi: 'अब ऊपर दाईं ओर [[Delete]] (🗑️ डस्टबिन) आइकन दबाएँ।',
    mr: 'आता वर उजवीकडील [[Delete]] (🗑️ कचरापेटी) चिन्ह दाबा.',
    bn: 'এবার উপরে ডানদিকের [[Delete]] (🗑️ ডাস্টবিন) আইকনে ট্যাপ করুন।',
    ta: 'இப்போது மேலே வலதுபுறம் உள்ள [[Delete]] (🗑️) சின்னத்தைத் தட்டவும்.',
    gu: 'હવે ઉપર જમણી બાજુએ આવેલા [[Delete]] (🗑️) આઇકન પર ટૅપ કરો.'
  },
  del_step3: {
    en: 'Tap [[Delete for Everyone]] so it disappears from everyone’s phone.',
    kn: 'ಎಲ್ಲರ ಫೋನಿನಿಂದಲೂ ಅಳಿಸಲು [[Delete for Everyone]] ಒತ್ತಿ.',
    hi: 'सबके फोन से हटाने के लिए [[Delete for Everyone]] दबाएँ।',
    mr: 'सर्वांच्या फोनमधून काढण्यासाठी [[Delete for Everyone]] दाबा.',
    bn: 'সবার ফোন থেকে মুছে ফেলতে [[Delete for Everyone]] চাপুন।',
    ta: 'அனைவரின் போனிலிருந்தும் நீக்க [[Delete for Everyone]] தட்டவும்.',
    gu: 'બધાના ફોનમાંથી હટાવવા [[Delete for Everyone]] દબાવો.'
  },
  del_hint_me: {
    en: 'Wait! [[Delete for Me]] only hides it from you. Choose [[Delete for Everyone]] instead!',
    kn: 'ತಡೆಯಿರಿ! [[Delete for Me]] ನಿಮ್ಮ ಪರದೆಯಲ್ಲಿ ಮಾತ್ರ ಅಳಿಸುತ್ತದೆ. [[Delete for Everyone]] ಆರಿಸಿ!',
    hi: 'रुकिए! [[Delete for Me]] से सिर्फ आपके फोन से हटेगा। [[Delete for Everyone]] चुनें!',
    mr: 'थांबा! [[Delete for Me]] ने फक्त तुमच्याकडून जाईल. [[Delete for Everyone]] निवडा!',
    bn: 'থামুন! [[Delete for Me]] শুধু আপনার স্ক্রিন থেকে সরায়। [[Delete for Everyone]] বাছুন!',
    ta: 'நில்லுங்கள்! [[Delete for Me]] உங்களிடம் மட்டுமே நீக்கும். [[Delete for Everyone]] தேர்வு செய்யுங்கள்!',
    gu: 'થોભો! [[Delete for Me]] ફક્ત તમારામાંથી હટાવશે. [[Delete for Everyone]] પસંદ કરો!'
  },
  del_done: {
    en: 'Cleanly removed! Nobody can read the accidental message now.',
    kn: 'ಸಂಪೂರ್ಣವಾಗಿ ಅಳಿಸಲಾಗಿದೆ! ತಪ್ಪಾದ ಸಂದೇಶವನ್ನು ಈಗ ಯಾರೂ ನೋಡಲು ಸಾಧ್ಯವಿಲ್ಲ.',
    hi: 'साफ हो गया! अब कोई भी वह गलत मैसेज नहीं देख पाएगा।',
    mr: 'पूर्णपणे काढले! आता तो चुकलेला मेसेज कोणालाही दिसणार नाही.',
    bn: 'মুছে গেছে! ভুল করে পাঠানো মেসেজটি আর কেউ দেখতে পাবে না।',
    ta: 'நீக்கப்பட்டது! தவறான செய்தியை இப்போது யாராலும் பார்க்க முடியாது.',
    gu: 'સફળતાપૂર્વક હટી ગયું! હવે કોઈ તે ખોટો મેસેજ વાંચી શકશે નહીં.'
  },

  // --- 5. Mute & Storage ---
  mute_step1: {
    en: 'Tap [[⋮]] at the top-right of the noisy group to open options.',
    kn: 'ಆಯ್ಕೆಗಳನ್ನು ತೆರೆಯಲು ಗುಂಪಿನ ಮೇಲೆ ಬಲಭಾಗದ [[⋮]] ಒತ್ತಿ.',
    hi: 'विकल्प खोलने के लिए ग्रुप के ऊपर दाईं ओर [[⋮]] दबाएँ।',
    mr: 'पर्याय उघडण्यासाठी ग्रुपच्या वर उजवीकडे [[⋮]] दाबा.',
    bn: 'অপশন খুলতে গ্রুপের উপরে ডানদিকে [[⋮]]-তে ট্যাপ করুন।',
    ta: 'விருப்பங்களைத் திறக்க குழுவின் மேலே வலதுபுறம் [[⋮]] தட்டவும்.',
    gu: 'વિકલ્પો ખોલવા ગ્રુપની ઉપર જમણી બાજુ [[⋮]] દબાવો.'
  },
  mute_step2: {
    en: 'Tap [[Mute notifications]] and pick [[Always]] → [[OK]].',
    kn: '[[Mute notifications]] ಒತ್ತಿ [[Always]] → [[OK]] ಆರಿಸಿ.',
    hi: '[[Mute notifications]] दबाएँ और [[Always]] → [[OK]] चुनें।',
    mr: '[[Mute notifications]] दाबा आणि [[Always]] → [[OK]] निवडा.',
    bn: '[[Mute notifications]] ট্যাপ করে [[Always]] → [[OK]] বাছুন।',
    ta: '[[Mute notifications]] தட்டி [[Always]] → [[OK]] தேர்ந்தெடுக்கவும்.',
    gu: '[[Mute notifications]] દબાવી [[Always]] → [[OK]] પસંદ કરો.'
  },
  mute_step3: {
    en: 'Group muted! Now tap [[Manage storage]] to clear 420 MB of old videos.',
    kn: 'ಗುಂಪು ಮ್ಯೂಟ್ ಆಗಿದೆ! ಈಗ ಹಳೆಯ ವೀಡಿಯೊ ಅಳಿಸಲು [[Manage storage]] ಒತ್ತಿ.',
    hi: 'ग्रुप म्यूट हो गया! अब पुराने वीडियो हटाने के लिए [[Manage storage]] दबाएँ।',
    mr: 'ग्रुप म्यूट झाला! आता जुने व्हिडिओ काढण्यासाठी [[Manage storage]] दाबा.',
    bn: 'গ্রুপ মিউট হয়েছে! এবার পুরনো ভিডিও মুছতে [[Manage storage]] চাপুন।',
    ta: 'குழு அமைதியானது! பழைய வீடியோக்களை நீக்க [[Manage storage]] தட்டவும்.',
    gu: 'ગ્રુપ મ્યૂટ થયું! હવે જૂના વિડિયો હટાવવા [[Manage storage]] દબાવો.'
  },
  mute_done: {
    en: 'Peaceful phone & free space! Group is muted and 420 MB cleared safely.',
    kn: 'ಶಾಂತ ಫೋನ್ ಮತ್ತು ಖಾಲಿ ಜಾಗ! ಗುಂಪು ಮ್ಯೂಟ್ ಆಗಿ 420 MB ಜಾಗ ಉಳಿದಿದೆ.',
    hi: 'बधाई हो! ग्रुप शांत हो गया और 420 MB जगह सुरक्षित खाली हो गई।',
    mr: 'छान! ग्रुप शांत झाला आणि 420 MB जागा सुरक्षितपणे मोकळी झाली.',
    bn: 'চমৎকার! গ্রুপ মিউট হয়েছে এবং ৪২০ MB জায়গা নিরাপদে খালি হয়েছে।',
    ta: 'அருமை! குழு அமைதியாகி 420 MB இடமும் பாதுகாப்பாகக் காலி செய்யப்பட்டது.',
    gu: 'ખૂબ સરસ! ગ્રુપ મ્યૂટ થયું અને 420 MB જગ્યા સુરક્ષિત રીતે ખાલી થઈ.'
  },

  // --- 6. Status ---
  status_step1: {
    en: 'Tap [[Updates]] below, or tap a family circle to view their Status.',
    kn: 'ಕೆಳಗೆ [[Updates]] ಒತ್ತಿ, ಅಥವಾ ನೋಡಲು ಕುಟುಂಬದವರ ವೃತ್ತ ಒತ್ತಿ.',
    hi: 'नीचे [[Updates]] दबाएँ, या देखने के लिए परिवार के किसी स्टेटस पर टैप करें।',
    mr: 'खाली [[Updates]] दाबा किंवा पाहण्यासाठी नावाच्या वर्तुळावर टॅप करा.',
    bn: 'নিচে [[Updates]] চাপুন অথবা পরিবারের স্ট্যাটাস দেখতে বৃত্তে ট্যাপ করুন।',
    ta: 'கீழே [[Updates]] தட்டவும், அல்லது பார்க்க குடும்ப வட்டத்தைத் தட்டவும்.',
    gu: 'નીચે [[Updates]] દબાવો અથવા જોવા માટે પરિવારના વર્તુળ પર ટૅપ કરો.'
  },
  status_step2: {
    en: 'Now tap [[My status]] to post your own cheerful wish!',
    kn: 'ಈಗ ನಿಮ್ಮದೇ ಶುಭಾಶಯ ಹಾಕಲು [[My status]] ಒತ್ತಿ!',
    hi: 'अब अपनी शुभकामना लगाने के लिए [[My status]] दबाएँ!',
    mr: 'आता तुमचा संदेश ठेवण्यासाठी [[My status]] दाबा!',
    bn: 'এবার আপনার নিজের শুভেচ্ছা দিতে [[My status]]-এ ট্যাপ করুন!',
    ta: 'இப்போது உங்கள் வாழ்த்தைப் பதிவிட [[My status]] தட்டவும்!',
    gu: 'હવે તમારું સ્ટેટસ મૂકવા [[My status]] દબાવો!'
  },
  status_step3: {
    en: 'Pick a greeting card and tap [[Send]] to post for 24 hours.',
    kn: 'ಶುಭಾಶಯ ಆರಿಸಿ 24 ಗಂಟೆಗಳ ಕಾಲ ಹಾಕಲು [[Send]] ಒತ್ತಿ.',
    hi: 'कार्ड चुनें और 24 घंटे के लिए लगाने हेतु [[Send]] दबाएँ।',
    mr: 'संदेश कार्ड निवडा आणि 24 तासांसाठी ठेवण्यास [[Send]] दाबा.',
    bn: 'একটি কার্ড বেছে ২৪ ঘণ্টার জন্য পোস্ট করতে [[Send]] চাপুন।',
    ta: 'ஒரு வாழ்த்துப் படத்தைத் தேர்ந்து 24 மணி நேரம் வைக்க [[Send]] அழுத்தவும்.',
    gu: 'એક શુભેચ્છા કાર્ડ પસંદ કરો અને 24 કલાક માટે મૂકવા [[Send]] દબાવો.'
  },
  status_done: {
    en: 'Status posted! Only your saved contacts can view it for 24 hours.',
    kn: 'Status ಹಾಕಲಾಗಿದೆ! ನಿಮ್ಮ ಸೇವ್ ಮಾಡಿದ ಕಾಂಟ್ಯಾಕ್ಟ್‌ಗಳು ಮಾತ್ರ ಇದನ್ನು ನೋಡಬಹುದು.',
    hi: 'स्टेटस लग गया! सिर्फ आपके सेव किए गए कॉन्टैक्ट ही इसे 24 घंटे देख सकेंगे।',
    mr: 'स्टेटस ठेवला गेला! फक्त तुमचे सेव्ह केलेले संपर्कच तो पाहू शकतील.',
    bn: 'স্ট্যাটাস দেওয়া হয়েছে! শুধু আপনার সেভ করা পরিচিতরাই এটি ২৪ ঘণ্টা দেখবেন।',
    ta: 'Status பதிவிடப்பட்டது! உங்கள் சேமித்த தொடர்புகள் மட்டுமே 24 மணி நேரம் பார்ப்பார்கள்.',
    gu: 'સ્ટેટસ મૂકાઈ ગયું! ફક્ત તમારા સેવ કરેલા સંપર્કો જ તે 24 કલાક જોઈ શકશે.'
  },

  // --- 7. PDF Document ---
  pdf_step1: {
    en: 'Tap [[Attach]] (📎) in the clinic chat to send a clear PDF report.',
    kn: 'ಸ್ಪಷ್ಟ PDF ವರದಿ ಕಳುಹಿಸಲು ಕ್ಲಿನಿಕ್ ಚಾಟ್‌ನಲ್ಲಿ [[Attach]] (📎) ಒತ್ತಿ.',
    hi: 'साफ PDF रिपोर्ट भेजने के लिए क्लिनिक चैट में [[Attach]] (📎) दबाएँ।',
    mr: 'स्पष्ट PDF रिपोर्ट पाठवण्यासाठी क्लिनिक चॅटमध्ये [[Attach]] (📎) दाबा.',
    bn: 'পরিষ্কার PDF রিপোর্ট পাঠাতে ক্লিনিকের চ্যাটে [[Attach]] (📎) চাপুন।',
    ta: 'தெளிவான PDF அறிக்கை அனுப்ப மருத்துவமனை உரையாடலில் [[Attach]] (📎) தட்டவும்.',
    gu: 'સ્પષ્ટ PDF રિપોર્ટ મોકલવા ક્લિનિક ચૅટમાં [[Attach]] (📎) દબાવો.'
  },
  pdf_step2: {
    en: 'Tap [[Document]], select Blood_Test_Report.pdf, and press [[Send]].',
    kn: '[[Document]] ಒತ್ತಿ, Blood_Test_Report.pdf ಆರಿಸಿ [[Send]] ಒತ್ತಿ.',
    hi: '[[Document]] दबाएँ, Blood_Test_Report.pdf चुनें और [[Send]] दबा दें।',
    mr: '[[Document]] दाबा, Blood_Test_Report.pdf निवडा आणि [[Send]] दाबा.',
    bn: '[[Document]] চাপুন, Blood_Test_Report.pdf বেছে [[Send]] চাপুন।',
    ta: '[[Document]] தட்டி, Blood_Test_Report.pdf தேர்வு செய்து [[Send]] அழுத்தவும்.',
    gu: '[[Document]] દબાવો, Blood_Test_Report.pdf ચૂંટો અને [[Send]] દબાવો.'
  },
  pdf_done: {
    en: 'PDF sent cleanly! The doctor can read every number clearly.',
    kn: 'PDF ಸುರಕ್ಷಿತವಾಗಿ ಕಳುಹಿಸಲಾಗಿದೆ! ವೈದ್ಯರು ಪ್ರತಿ ಅಂಕಿಯನ್ನು ಸ್ಪಷ್ಟವಾಗಿ ಓದಬಹುದು.',
    hi: 'PDF साफ-सुथरी पहुँच गई! डॉक्टर अब हर नंबर स्पष्ट पढ़ सकते हैं।',
    mr: 'PDF स्पष्ट पोहोचली! डॉक्टर आता सर्व आकडे नीट वाचू शकतील.',
    bn: 'PDF পরিষ্কারভাবে পাঠানো হয়েছে! ডাক্তার এখন সব সংখ্যা স্পষ্ট পড়তে পারবেন।',
    ta: 'PDF தெளிவாக அனுப்பப்பட்டது! மருத்துவர் இப்போது தெளிவாகப் படிக்கலாம்.',
    gu: 'PDF સ્પષ્ટ મોકલાઈ ગઈ! ડૉક્ટર હવે દરેક આંકડો ચોખ્ખો વાંચી શકશે.'
  },

  // --- 8. Family Group ---
  grp_step1: {
    en: 'Tap [[⋮]] and select [[New group]] to start a family chat room.',
    kn: 'ಕುಟುಂಬದ ಗುಂಪು ಪ್ರಾರಂಭಿಸಲು [[⋮]] ಒತ್ತಿ [[New group]] ಆರಿಸಿ.',
    hi: 'फैमिली ग्रुप बनाने के लिए [[⋮]] दबाएँ और [[New group]] चुनें।',
    mr: 'फॅमिली ग्रुप सुरू करण्यासाठी [[⋮]] दाबा आणि [[New group]] निवडा.',
    bn: 'ফ্যামিলি গ্রুপ খুলতে [[⋮]] চেপে [[New group]] বেছে নিন।',
    ta: 'குடும்பக் குழு தொடங்க [[⋮]] தட்டி [[New group]] தேர்ந்தெடுக்கவும்.',
    gu: 'ફેમિલી ગ્રુપ બનાવવા [[⋮]] દબાવી [[New group]] પસંદ કરો.'
  },
  grp_step2: {
    en: 'Tap at least 2 family members, then tap the green [[→]] button.',
    kn: 'ಕನಿಷ್ಠ 2 ಕುಟುಂಬದವರನ್ನು ಆರಿಸಿ, ನಂತರ ಹಸಿರು [[→]] ಬಟನ್ ಒತ್ತಿ.',
    hi: 'कम से कम 2 परिवार के सदस्यों को चुनें, फिर हरा [[→]] बटन दबाएँ।',
    mr: 'किमान 2 कुटुंबीयांना निवडा, मग हिरवे [[→]] बटण दाबा.',
    bn: 'কমপক্ষে ২ জন সদস্য বেছে নিয়ে সবুজ [[→]] বোতাম চাপুন।',
    ta: 'குறைந்தது 2 குடும்பத்தினரைத் தேர்ந்து பச்சை [[→]] பொத்தானைத் தட்டவும்.',
    gu: 'ઓછામાં ઓછા 2 પરિવારના સભ્યોને પસંદ કરી લીલું [[→]] બટન દબાવો.'
  },
  grp_step3: {
    en: 'Type or choose a [[Group name]] and tap the green [[✓]] button.',
    kn: '[[Group name]] ಬರೆದು ಅಥವಾ ಆರಿಸಿ ಹಸಿರು [[✓]] ಬಟನ್ ಒತ್ತಿ.',
    hi: '[[Group name]] लिखें या चुनें और हरा [[✓]] बटन दबाएँ।',
    mr: '[[Group name]] लिहा किंवा निवडा आणि हिरवे [[✓]] बटण दाबा.',
    bn: '[[Group name]] লিখে বা বেছে সবুজ [[✓]] বোতাম চাপুন।',
    ta: '[[Group name]] உள்ளிட்டு அல்லது தேர்ந்து பச்சை [[✓]] தட்டவும்.',
    gu: '[[Group name]] લખો અથવા પસંદ કરો અને લીલું [[✓]] બટન દબાવો.'
  },
  grp_done: {
    en: 'Family Group created! Everyone in your family can chat together here.',
    kn: 'ಕುಟುಂಬದ ಗುಂಪು ರಚನೆಯಾಗಿದೆ! ನಿಮ್ಮೆಲ್ಲರೂ ಇಲ್ಲಿ ಒಟ್ಟಿಗೆ ಮಾತನಾಡಬಹುದು.',
    hi: 'फैमिली ग्रुप बन गया! अब पूरा परिवार यहाँ एक साथ बात कर सकता है।',
    mr: 'फॅमिली ग्रुप तयार झाला! आता सर्वजण येथे एकत्र बोलू शकतात.',
    bn: 'ফ্যামিলি গ্রুপ তৈরি হয়েছে! এখন পরিবারের সবাই এখানে একসাথে কথা বলতে পারবে।',
    ta: 'குடும்பக் குழு உருவானது! அனைவரும் இங்கே ஒன்றாகப் பேசலாம்.',
    gu: 'ફેમિલી ગ્રુપ બની ગયું! હવે પરિવારના બધા અહીં સાથે વાત કરી શકે છે.'
  },

  // --- 9. Google Maps ---
  maps_step1: {
    en: 'Tap [[Search here]] and select "City Hospital" to find the route.',
    kn: 'ದಾರಿ ನೋಡಲು [[Search here]] ಒತ್ತಿ "City Hospital" ಆರಿಸಿ.',
    hi: 'रास्ता देखने के लिए [[Search here]] दबाएँ और "City Hospital" चुनें।',
    mr: 'रस्ता पाहण्यासाठी [[Search here]] दाबा आणि "City Hospital" निवडा.',
    bn: 'রাস্তা দেখতে [[Search here]] চাপুন এবং "City Hospital" বাছুন।',
    ta: 'வழியைப் பார்க்க [[Search here]] தட்டி "City Hospital" தேர்ந்தெடுக்கவும்.',
    gu: 'રસ્તો જોવા [[Search here]] દબાવો અને "City Hospital" પસંદ કરો.'
  },
  maps_step2: {
    en: 'Tap the blue [[Directions]] button to preview the route.',
    kn: 'ದಾರಿಯನ್ನು ನೋಡಲು ನೀಲಿ [[Directions]] ಬಟನ್ ಒತ್ತಿ.',
    hi: 'रास्ता देखने के लिए नीला [[Directions]] बटन दबाएँ।',
    mr: 'रस्ता पाहण्यासाठी निळे [[Directions]] बटण दाबा.',
    bn: 'রাস্তা দেখতে নীল [[Directions]] বোতাম চাপুন।',
    ta: 'வழியைப் பார்க்க நீல [[Directions]] பொத்தானைத் தட்டவும்.',
    gu: 'રસ્તો જોવા વાદળી [[Directions]] બટન દબાવો.'
  },
  maps_step3: {
    en: 'Choose [[Auto / Car]] or [[Walk]], then tap [[Start]] to begin.',
    kn: '[[Auto / Car]] ಅಥವಾ [[Walk]] ಆರಿಸಿ, ನಂತರ [[Start]] ಒತ್ತಿ.',
    hi: '[[Auto / Car]] या [[Walk]] चुनें, फिर [[Start]] दबाएँ।',
    mr: '[[Auto / Car]] किंवा [[Walk]] निवडा आणि [[Start]] दाबा.',
    bn: '[[Auto / Car]] বা [[Walk]] বেছে নিয়ে [[Start]] চাপুন।',
    ta: '[[Auto / Car]] அல்லது [[Walk]] தேர்ந்து [[Start]] தட்டவும்.',
    gu: '[[Auto / Car]] કે [[Walk]] પસંદ કરી [[Start]] દબાવો.'
  },
  maps_done: {
    en: 'Navigation started! Clear voice arrows guide you safely.',
    kn: 'ದಾರಿ ಮಾರ್ಗದರ್ಶನ ಪ್ರಾರಂಭವಾಗಿದೆ! ಸ್ಪಷ್ಟ ಬಾಣಗಳು ನಿಮಗೆ ದಾರಿ ತೋರಿಸುತ್ತವೆ.',
    hi: 'रास्ता शुरू हो गया! साफ तीर और आवाज़ आपको सही मंजिल तक पहुँचाएँगे।',
    mr: 'नेव्हिगेशन सुरू झाले! स्पष्ट बाण तुम्हाला सुरक्षित मार्ग दाखवतील.',
    bn: 'রাস্তা দেখানো শুরু হয়েছে! স্পষ্ট নির্দেশনা আপনাকে সঠিক জায়গায় পৌঁছে দেবে।',
    ta: 'வழிகாட்டுதல் தொடங்கியது! தெளிவான அம்புகள் உங்களைப் பாதுகாப்பாக அழைத்துச் செல்லும்.',
    gu: 'નેવિગેશન શરૂ થયું! સ્પષ્ટ તીર અને અવાજ તમને સુરક્ષિત રીતે પહોંચાડશે.'
  },

  // --- 10. Book Cab/Auto ---
  cab_step1: {
    en: 'Tap [[Where to?]] and select "Railway Station" as your destination.',
    kn: '[[Where to?]] ಒತ್ತಿ "Railway Station" ಸ್ಥಳವನ್ನು ಆರಿಸಿ.',
    hi: '[[Where to?]] दबाएँ और "Railway Station" चुनें।',
    mr: '[[Where to?]] दाबा आणि "Railway Station" निवडा.',
    bn: '[[Where to?]] চাপুন এবং গন্তব্য হিসেবে "Railway Station" বাছুন।',
    ta: '[[Where to?]] தட்டி "Railway Station" இடத்தைத் தேர்ந்தெடுக்கவும்.',
    gu: '[[Where to?]] દબાવો અને "Railway Station" પસંદ કરો.'
  },
  cab_step2: {
    en: 'Pick [[Auto]] or [[Cab]] with the fixed fare shown, then tap [[Book Auto]].',
    kn: 'ದರ ನೋಡಿ [[Auto]] ಅಥವಾ [[Cab]] ಆರಿಸಿ [[Book Auto]] ಒತ್ತಿ.',
    hi: 'किराया देखकर [[Auto]] या [[Cab]] चुनें और [[Book Auto]] दबाएँ।',
    mr: 'भाडे पाहून [[Auto]] किंवा [[Cab]] निवडा आणि [[Book Auto]] दाबा.',
    bn: 'ভাড়া দেখে [[Auto]] বা [[Cab]] বেছে [[Book Auto]] চাপুন।',
    ta: 'கட்டணம் பார்த்து [[Auto]] அல்லது [[Cab]] தேர்ந்து [[Book Auto]] தட்டவும்.',
    gu: 'ભાડું જોઈ [[Auto]] કે [[Cab]] પસંદ કરી [[Book Auto]] દબાવો.'
  },
  cab_done: {
    en: 'Ride booked! Match the [[Vehicle Number]] first, then tell the driver your [[Ride PIN]].',
    kn: 'ಬುಕ್ ಆಗಿದೆ! ಮೊದಲು [[Vehicle Number]] ತಾಳೆ ಮಾಡಿ ನಂತರ [[Ride PIN]] ಹೇಳಿ.',
    hi: 'राइड बुक हो गई! पहले [[Vehicle Number]] मिलाएँ, फिर [[Ride PIN]] बताएँ।',
    mr: 'राइड बुक झाली! आधी [[Vehicle Number]] तपासा, मग [[Ride PIN]] सांगा.',
    bn: 'গাড়ি বুক হয়েছে! আগে [[Vehicle Number]] মিলিয়ে তারপর [[Ride PIN]] বলুন।',
    ta: 'பயணம் முன்பதிவானது! முதலில் [[Vehicle Number]] சரிபார்த்து [[Ride PIN]] சொல்லவும்.',
    gu: 'રાઈડ બુક થઈ ગઈ! પહેલાં [[Vehicle Number]] મેળવો અને પછી [[Ride PIN]] જણાવો.'
  },

  // --- 11. Medicines & Groceries ---
  med_step1: {
    en: 'Tap [[Add]] next to medicines or milk, then tap [[View Cart]].',
    kn: 'ಔಷಧಿ ಅಥವಾ ಹಾಲಿನ ಪಕ್ಕ [[Add]] ಒತ್ತಿ, ನಂತರ [[View Cart]] ಒತ್ತಿ.',
    hi: 'दवाई या दूध के पास [[Add]] दबाएँ, फिर [[View Cart]] पर टैप करें।',
    mr: 'औषध किंवा दुधापुढे [[Add]] दाबा, मग [[View Cart]] वर टॅप करा.',
    bn: 'ওষুধ বা দুধের পাশে [[Add]] চাপুন, তারপর [[View Cart]]-এ ট্যাপ করুন।',
    ta: 'மருந்து அல்லது பால் அருகே [[Add]] தட்டி, பின்னர் [[View Cart]] தட்டவும்.',
    gu: 'દવા કે દૂધની બાજુમાં [[Add]] દબાવો, પછી [[View Cart]] પર ટૅપ કરો.'
  },
  med_step2: {
    en: 'Select [[Cash on Delivery]] (safest!) and tap [[Place Order]].',
    kn: '[[Cash on Delivery]] ಆರಿಸಿ [[Place Order]] ಒತ್ತಿ.',
    hi: '[[Cash on Delivery]] चुनें और [[Place Order]] दबाएँ।',
    mr: '[[Cash on Delivery]] निवडा आणि [[Place Order]] दाबा.',
    bn: '[[Cash on Delivery]] বেছে নিয়ে [[Place Order]] চাপুন।',
    ta: '[[Cash on Delivery]] தேர்ந்து [[Place Order]] தட்டவும்.',
    gu: '[[Cash on Delivery]] પસંદ કરી [[Place Order]] દબાવો.'
  },
  med_done: {
    en: 'Order placed safely! Pay cash only after checking your bag at the door.',
    kn: 'ಆರ್ಡರ್ ಆಗಿದೆ! ಮನೆ ಬಾಗಿಲಿಗೆ ಬಂದ ಮೇಲೆ ವಸ್ತು ನೋಡಿ ಹಣ ಪಾವತಿಸಿ.',
    hi: 'ऑर्डर हो गया! सामान हाथ में आने के बाद ही नकद पैसे दें।',
    mr: 'ऑर्डर यशस्वी झाली! सामान दारात आल्यावर तपासून रोख पैसे द्या.',
    bn: 'অর্ডার সম্পন্ন হয়েছে! বাড়িতে জিনিস হাতে পেয়ে তবেই দাম দেবেন।',
    ta: 'ஆர்டர் முடிந்தது! பொருட்கள் வீட்டுக்கு வந்ததும் சரிபார்த்துப் பணம் தரலாம்.',
    gu: 'ઑર્ડર થઈ ગયો! ઘરે સામાન આવ્યા પછી તપાસીને જ રોકડા પૈસા આપો.'
  },

  // --- 12. DigiLocker ---
  digi_step1: {
    en: 'Tap [[Issued Documents]] to see your official government IDs.',
    kn: 'ನಿಮ್ಮ ಅಧಿಕೃತ ಸರ್ಕಾರಿ ದಾಖಲೆ ನೋಡಲು [[Issued Documents]] ಒತ್ತಿ.',
    hi: 'अपने सरकारी कार्ड देखने के लिए [[Issued Documents]] दबाएँ।',
    mr: 'तुमची सरकारी ओळखपत्रे पाहण्यासाठी [[Issued Documents]] दाबा.',
    bn: 'আপনার সরকারি কার্ড দেখতে [[Issued Documents]]-এ ট্যাপ করুন।',
    ta: 'உங்கள் அரசு அடையாள அட்டைகளைப் பார்க்க [[Issued Documents]] தட்டவும்.',
    gu: 'તમારા સરકારી કાર્ડ જોવા [[Issued Documents]] દબાવો.'
  },
  digi_step2: {
    en: 'Tap [[Aadhaar Card]] or [[ABHA Health ID]] to open it cleanly.',
    kn: 'ತೆರೆಯಲು [[Aadhaar Card]] ಅಥವಾ [[ABHA Health ID]] ಒತ್ತಿ.',
    hi: 'खोलने के लिए [[Aadhaar Card]] या [[ABHA Health ID]] पर टैप करें।',
    mr: 'उघडण्यासाठी [[Aadhaar Card]] किंवा [[ABHA Health ID]] वर टॅप करा.',
    bn: 'খুলতে [[Aadhaar Card]] বা [[ABHA Health ID]]-তে ট্যাপ করুন।',
    ta: 'திறக்க [[Aadhaar Card]] அல்லது [[ABHA Health ID]] தட்டவும்.',
    gu: 'ખોલવા માટે [[Aadhaar Card]] કે [[ABHA Health ID]] પર ટૅપ કરો.'
  },
  digi_done: {
    en: 'Verified Digital ID open! Accepted everywhere in India without carrying paper.',
    kn: 'ಅಧಿಕೃತ ಡಿಜಿಟಲ್ ಕಾರ್ಡ್ ತೆರೆದಿದೆ! ಕಾಗದವಿಲ್ಲದೆ ಭಾರತದಾದ್ಯಂತ ಇದು ಮಾನ್ಯವಾಗಿದೆ.',
    hi: 'असली डिजिटल कार्ड खुल गया! कागज़ साथ रखे बिना यह पूरे भारत में मान्य है।',
    mr: 'अधिकृत डिजिटल कार्ड उघडले! कागदपत्रांशिवाय हे सर्वत्र ग्राह्य आहे.',
    bn: 'আসল ডিজিটাল কার্ড খুলেছে! কাগজ ছাড়াই এটি সারা ভারতে বৈধ।',
    ta: 'அதிகாரப்பூர்வ டிஜிட்டல் அட்டை திறந்தது! காகிதம் இன்றி இது எங்கும் செல்லுபடியாகும்.',
    gu: 'માન્ય ડિજિટલ કાર્ડ ખુલી ગયું! કાગળ વગર તે આખા ભારતમાં માન્ય છે.'
  },

  // --- 13. Read & Translate ---
  web_step1: {
    en: 'This article is in small English text. Tap [[⋮]] or [[Translate...]] below.',
    kn: 'ಈ ಲೇಖನ ಚಿಕ್ಕ ಇಂಗ್ಲಿಷ್ ಅಕ್ಷರದಲ್ಲಿದೆ. [[⋮]] ಅಥವಾ [[Translate...]] ಒತ್ತಿ.',
    hi: 'यह लेख छोटे अंग्रेजी अक्षरों में है। [[⋮]] या [[Translate...]] दबाएँ।',
    mr: 'हा लेख लहान इंग्रजीत आहे. [[⋮]] किंवा [[Translate...]] दाबा.',
    bn: 'এই লেখাটি ছোট ইংরেজিতে আছে। [[⋮]] বা [[Translate...]] চাপুন।',
    ta: 'இந்தக் கட்டுரை சிறிய ஆங்கிலத்தில் உள்ளது. [[⋮]] அல்லது [[Translate...]] தட்டவும்.',
    gu: 'આ લેખ નાના અંગ્રેજી અક્ષરોમાં છે. [[⋮]] કે [[Translate...]] દબાવો.'
  },
  web_step2: {
    en: 'Translated! Now tap [[Aa]] to make the letters extra large and easy to read.',
    kn: 'ಅನುವಾದವಾಗಿದೆ! ಈಗ ಅಕ್ಷರಗಳನ್ನು ದೊಡ್ಡದಾಗಿ ಮಾಡಲು [[Aa]] ಒತ್ತಿ.',
    hi: 'अनुवाद हो गया! अब अक्षर बड़े करने के लिए [[Aa]] दबाएँ।',
    mr: 'भाषांतर झाले! आता अक्षरे मोठी करण्यासाठी [[Aa]] दाबा.',
    bn: 'অনুবাদ হয়েছে! এবার লেখা বড় করতে [[Aa]] চাপুন।',
    ta: 'மொழிபெயர்க்கப்பட்டது! எழுத்தைப் பெரிதாக்க [[Aa]] தட்டவும்.',
    gu: 'અનુવાદ થઈ ગયો! હવે અક્ષરો મોટા કરવા [[Aa]] દબાવો.'
  },
  web_done: {
    en: 'Comfortable reading! Any webpage can be read in your own language and size.',
    kn: 'ಓದಲು ಆರಾಮದಾಯಕವಾಗಿದೆ! ಯಾವುದೇ ವೆಬ್ ಪುಟವನ್ನು ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಓದಬಹುದು.',
    hi: 'आरामदायक पढ़ाई! अब आप कोई भी पेज अपनी भाषा और बड़े अक्षरों में पढ़ सकते हैं।',
    mr: 'वाचायला अगदी सोपे! कोणतेही पान तुमच्या भाषेत वाचता येते.',
    bn: 'পড়তে খুব আরাম! যেকোনো ওয়েব পেজ এখন নিজের ভাষায় বড় অক্ষরে পড়তে পারবেন।',
    ta: 'படிக்க வசதியானது! எந்தப் பக்கத்தையும் உங்கள் மொழியில் பெரிதாகப் படிக்கலாம்.',
    gu: 'વાંચવામાં આરામદાયક! કોઈપણ વેબ પેજ તમારી ભાષામાં અને મોટા અક્ષરે વાંચી શકાય.'
  },

  // --- 14. UPI QR Pay ---
  qr_step1: {
    en: 'Tap [[Scan any QR code]] to pay the shop safely.',
    kn: 'ಅಂಗಡಿಗೆ ಸುರಕ್ಷಿತವಾಗಿ ಪಾವತಿಸಲು [[Scan any QR code]] ಒತ್ತಿ.',
    hi: 'दुकान पर सुरक्षित भुगतान करने के लिए [[Scan any QR code]] दबाएँ।',
    mr: 'दुकानात सुरक्षित पेमेंट करण्यासाठी [[Scan any QR code]] दाबा.',
    bn: 'দোকানে নিরাপদে টাকা দিতে [[Scan any QR code]]-এ ট্যাপ করুন।',
    ta: 'கடையில் பாதுகாப்பாகப் பணம் செலுத்த [[Scan any QR code]] தட்டவும்.',
    gu: 'દુકાને સુરક્ષિત ચુકવણી કરવા [[Scan any QR code]] દબાવો.'
  },
  qr_step2: {
    en: 'Check shop name "Ramesh Kirana Store", pick ₹50, and tap [[Proceed to Pay]].',
    kn: '"Ramesh Kirana Store" ಹೆಸರು ನೋಡಿ ₹50 ಆರಿಸಿ [[Proceed to Pay]] ಒತ್ತಿ.',
    hi: '"Ramesh Kirana Store" नाम जाँचें, ₹50 चुनें और [[Proceed to Pay]] दबाएँ।',
    mr: '"Ramesh Kirana Store" नाव तपासा, ₹50 निवडा आणि [[Proceed to Pay]] दाबा.',
    bn: '"Ramesh Kirana Store" নাম দেখে ₹৫০ বেছে [[Proceed to Pay]] চাপুন।',
    ta: '"Ramesh Kirana Store" பெயரைச் சரிபார்த்து ₹50 தேர்ந்து [[Proceed to Pay]] தட்டவும்.',
    gu: '"Ramesh Kirana Store" નામ તપાસો, ₹50 પસંદ કરી [[Proceed to Pay]] દબાવો.'
  },
  qr_step3: {
    en: 'Enter practice [[UPI PIN]] (try 1234) and tap [[✓]]. No real money is used!',
    kn: 'ಅಭ್ಯಾಸದ [[UPI PIN]] (1234) ಹಾಕಿ [[✓]] ಒತ್ತಿ. ನಿಜವಾದ ಹಣ ಕಟ್ ಆಗುವುದಿಲ್ಲ!',
    hi: 'अभ्यास का [[UPI PIN]] (1234) डालें और [[✓]] दबाएँ। कोई असली पैसा नहीं कटेगा!',
    mr: 'सरावाचा [[UPI PIN]] (1234) टाका आणि [[✓]] दाबा. खरे पैसे कट होत नाहीत!',
    bn: 'অনুশীলনের [[UPI PIN]] (1234) দিয়ে [[✓]] চাপুন। আসল টাকা কাটবে না!',
    ta: 'பயிற்சி [[UPI PIN]] (1234) உள்ளிட்டு [[✓]] தட்டவும். உண்மையான பணம் போகாது!',
    gu: 'પ્રેક્ટિસ [[UPI PIN]] (1234) નાખી [[✓]] દબાવો. સાચા પૈસા કપાશે નહીં!'
  },
  qr_done: {
    en: '₹50 Paid Safely (Practice Only — ₹0 real money spent)!',
    kn: '₹50 ಸುರಕ್ಷಿತವಾಗಿ ಪಾವತಿಸಲಾಗಿದೆ (ಕೇವಲ ಅಭ್ಯಾಸ — ₹0 ನಿಜವಾದ ಹಣ)!',
    hi: '₹50 का सुरक्षित भुगतान सफल (केवल अभ्यास — ₹0 असली खर्च)!',
    mr: '₹50 सुरक्षित पेमेंट पूर्ण (फक्त सराव — ₹0 खरे पैसे)!',
    bn: '₹৫০ নিরাপদে পরিশোধ হয়েছে (শুধু অনুশীলন — ₹০ আসল খরচ)!',
    ta: '₹50 பாதுகாப்பாகச் செலுத்தப்பட்டது (பயிற்சி மட்டும் — ₹0 உண்மையான பணம்)!',
    gu: '₹50 સુરક્ષિત રીતે ચૂકવાયા (માત્ર પ્રેક્ટિસ — ₹0 સાચા પૈસા)!'
  },

  // --- 15. Balance & History ---
  bal_step1: {
    en: 'Tap [[Check Balance]] to check your practice bank account.',
    kn: 'ನಿಮ್ಮ ಅಭ್ಯಾಸ ಬ್ಯಾಂಕ್ ಖಾತೆ ನೋಡಲು [[Check Balance]] ಒತ್ತಿ.',
    hi: 'अपना अभ्यास बैंक बैलेंस देखने के लिए [[Check Balance]] दबाएँ।',
    mr: 'तुमचे सराव बँक बॅलन्स पाहण्यासाठी [[Check Balance]] दाबा.',
    bn: 'আপনার অনুশীলন ব্যাংক ব্যালেন্স দেখতে [[Check Balance]] চাপুন।',
    ta: 'உங்கள் பயிற்சி வங்கி இருப்பைப் பார்க்க [[Check Balance]] தட்டவும்.',
    gu: 'તમારું પ્રેક્ટિસ બેંક બેલેન્સ જોવા [[Check Balance]] દબાવો.'
  },
  bal_step2: {
    en: 'Enter dummy [[UPI PIN]] (1234) and tap [[✓]] to unlock balance.',
    kn: 'ಬ್ಯಾಲೆನ್ಸ್ ನೋಡಲು ಅಭ್ಯಾಸ [[UPI PIN]] (1234) ಹಾಕಿ [[✓]] ಒತ್ತಿ.',
    hi: 'बैलेंस देखने के लिए नकली [[UPI PIN]] (1234) डालें और [[✓]] दबाएँ।',
    mr: 'बॅलन्स पाहण्यासाठी सरावाचा [[UPI PIN]] (1234) टाकून [[✓]] दाबा.',
    bn: 'ব্যালেন্স দেখতে অনুশীলনের [[UPI PIN]] (1234) দিয়ে [[✓]] চাপুন।',
    ta: 'இருப்பைப் பார்க்க பயிற்சி [[UPI PIN]] (1234) போட்டு [[✓]] தட்டவும்.',
    gu: 'બેલેન્સ જોવા પ્રેક્ટિસ [[UPI PIN]] (1234) નાખી [[✓]] દબાવો.'
  },
  bal_step3: {
    en: 'Balance shown! Now tap [[Transaction History]] to verify past payments.',
    kn: 'ಬ್ಯಾಲೆನ್ಸ್ ಕಂಡಿದೆ! ಈಗ ಹಿಂದಿನ ಪಾವತಿ ನೋಡಲು [[Transaction History]] ಒತ್ತಿ.',
    hi: 'बैलेंस दिख गया! अब पुराने लेन-देन देखने के लिए [[Transaction History]] दबाएँ।',
    mr: 'बॅलन्स दिसले! आता मागील व्यवहार पाहण्यासाठी [[Transaction History]] दाबा.',
    bn: 'ব্যালেন্স দেখা গেছে! এবার আগের লেনদেন দেখতে [[Transaction History]] চাপুন।',
    ta: 'இருப்பு தெரிகிறது! முந்தைய கட்டணங்களைப் பார்க்க [[Transaction History]] தட்டவும்.',
    gu: 'બેલેન્સ દેખાયું! હવે જૂના વ્યવહારો જોવા [[Transaction History]] દબાવો.'
  },
  bal_done: {
    en: 'Well done! You checked both your balance and payment history calmly.',
    kn: 'ಭಲೇ! ನೀವು ಬ್ಯಾಲೆನ್ಸ್ ಮತ್ತು ಪಾವತಿ ಇತಿಹಾಸ ಎರಡನ್ನೂ ಸುಲಭವಾಗಿ ನೋಡಿದ್ದೀರಿ.',
    hi: 'शाबाश! आपने अपना बैलेंस और लेन-देन का इतिहास दोनों आसानी से देख लिए।',
    mr: 'शाब्बास! तुम्ही बॅलन्स आणि व्यवहारांचा इतिहास दोन्ही सहज तपासले.',
    bn: 'দারুণ! আপনি ব্যালেন্স ও লেনদেনের ইতিহাস দুটোই শান্তভাবে দেখে নিয়েছেন।',
    ta: 'நன்று! வங்கி இருப்பு மற்றும் பரிவர்த்தனை வரலாறு இரண்டையும் எளிதாகப் பார்த்துவிட்டீர்கள்.',
    gu: 'ખૂબ સરસ! તમે બેલેન્સ અને વ્યવહારોની વિગત બંને શાંતિથી તપાસી લીધા.'
  },

  // --- 16. OTP & PIN Golden Rules ---
  otp_intro: {
    en: 'Read each real-life situation and tap the SAFE choice.',
    kn: 'ಪ್ರತಿ ಸನ್ನಿವೇಶವನ್ನು ಓದಿ ಸುರಕ್ಷಿತ ಆಯ್ಕೆಯನ್ನು (SAFE) ಒತ್ತಿ.',
    hi: 'हर स्थिति को पढ़ें और सुरक्षित विकल्प चुनें।',
    mr: 'प्रत्येक प्रसंग वाचा आणि सुरक्षित पर्याय निवडा.',
    bn: 'প্রতিটি পরিস্থিতি পড়ে নিরাপদ সিদ্ধান্তটি বেছে নিন।',
    ta: 'ஒவ்வொரு சூழ்நிலையையும் படித்துப் பாதுகாப்பான முடிவைத் தட்டவும்.',
    gu: 'દરેક પરિસ્થિતિ વાંચો અને સુરક્ષિત વિકલ્પ પસંદ કરો.'
  },
  otp_gentle_try_again: {
    en: 'Wait—that is risky! Remember: NEVER share [[OTP]] or enter [[UPI PIN]] to receive money. Try the safe choice!',
    kn: 'ತಡೆಯಿರಿ—ಇದು ಅಪಾಯ! ಹಣ ಪಡೆಯಲು [[UPI PIN]] ಹಾಕಬೇಡಿ ಮತ್ತು [[OTP]] ಹೇಳಬೇಡಿ. ಸುರಕ್ಷಿತ ಆಯ್ಕೆ ಪ್ರಯತ್ನಿಸಿ!',
    hi: 'रुकिए—यह खतरनाक है! पैसे पाने के लिए [[UPI PIN]] नहीं डालते और [[OTP]] नहीं बताते। सुरक्षित विकल्प चुनें!',
    mr: 'थांबा—हे धोकादायक आहे! पैसे घेताना [[UPI PIN]] टाकायचा नसतो आणि [[OTP]] सांगायचा नसतो. सुरक्षित पर्याय निवडा!',
    bn: 'থামুন—এটি ঝুঁকিপূর্ণ! টাকা পেতে [[UPI PIN]] লাগে না আর [[OTP]] বলতে নেই। নিরাপদটি বেছে নিন!',
    ta: 'நில்லுங்கள்—இது ஆபத்தானது! பணம் பெற [[UPI PIN]] தேவையில்லை, [[OTP]] சொல்லக் கூடாது. பாதுகாப்பானதைத் தேர்ந்தெடுக்கவும்!',
    gu: 'થોભો—આ જોખમી છે! પૈસા મેળવવા [[UPI PIN]] નથી નાખવાનો અને [[OTP]] નથી કહેવાનો. સુરક્ષિત વિકલ્પ પસંદ કરો!'
  },
  otp_done: {
    en: 'Safety Champion! You followed every Golden Rule of OTPs and UPI PINs.',
    kn: 'ಸುರಕ್ಷತಾ ಚಾಂಪಿಯನ್! ನೀವು OTP ಮತ್ತು UPI PIN ನ ಎಲ್ಲಾ ಸುವರ್ಣ ನಿಯಮಗಳನ್ನು ಪಾಲಿಸಿದ್ದೀರಿ.',
    hi: 'सुरक्षा चैंपियन! आपने OTP और UPI PIN के सभी सुनहरे नियमों का सही पालन किया।',
    mr: 'सुरक्षा विजेता! तुम्ही OTP आणि UPI PIN चे सर्व नियम अचूक पाळले.',
    bn: 'সুরক্ষা চ্যাম্পিয়ন! আপনি OTP ও UPI PIN-এর সব সোনালী নিয়ম মেনে চলেছেন।',
    ta: 'பாதுகாப்பு வெற்றியாளர்! OTP மற்றும் UPI PIN பொன் விதிகளைச் சரியாகப் பின்பற்றினீர்கள்.',
    gu: 'સુરક્ષા ચેમ્પિયન! તમે OTP અને UPI PIN ના બધા સુવર્ણ નિયમો બરાબર પાળ્યા.'
  },

  // --- 17. Spot Scam SMS ---
  sms_intro: {
    en: 'Inspect each SMS carefully and mark whether it is Safe or a Scam.',
    kn: 'ಪ್ರತಿ SMS ಅನ್ನು ಗಮನಿಸಿ ಅದು ಸುರಕ್ಷಿತವೇ (Safe) ಅಥವಾ ವಂಚನೆಯೇ (Scam) ಎಂದು ಗುರುತಿಸಿ.',
    hi: 'हर SMS को ध्यान से पढ़ें और बताएँ कि वह Safe है या Scam (धोखा)।',
    mr: 'प्रत्येक SMS काळजीपूर्वक वाचा आणि तो Safe आहे की Scam ते ठरवा.',
    bn: 'প্রতিটি SMS মন দিয়ে পড়ে সেটি Safe নাকি Scam তা চিহ্নিত করুন।',
    ta: 'ஒவ்வொரு SMS-ஐயும் பார்த்து அது Safe-ஆ அல்லது Scam-ஆ எனக் கண்டறியுங்கள்.',
    gu: 'દરેક SMS ધ્યાનથી વાંચો અને તે Safe છે કે Scam તે ઓળખો.'
  },
  sms_gentle_hint: {
    en: 'Look closely! Check for panic threats, unknown short links (bit.ly), or 10-digit personal numbers.',
    kn: 'ಸೂಕ್ಷ್ಮವಾಗಿ ನೋಡಿ! ಬೆದರಿಕೆ, ವಿಚಿತ್ರ ಲಿಂಕ್ (bit.ly) ಅಥವಾ 10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಇದೆಯೇ ನೋಡಿ.',
    hi: 'ध्यान से देखें! क्या इसमें डराने वाली धमकी, अजीब लिंक (bit.ly) या 10 अंकों का निजी नंबर है?',
    mr: 'नीट पहा! यात धमकी, विचित्र लिंक (bit.ly) किंवा 10 अंकी वैयक्तिक नंबर आहे का?',
    bn: 'ভালো করে দেখুন! এতে ভয় দেখানো হুমকি, অচেনা লিংক (bit.ly) বা ১০ সংখ্যার নম্বর আছে কি?',
    ta: 'நன்கு பாருங்கள்! மிரட்டல், விசித்திர இணைப்பு (bit.ly) அல்லது 10 இலக்க எண் உள்ளதா?',
    gu: 'ધ્યાનથી જુઓ! શું તેમાં ધમકી, અજાણી લિંક (bit.ly) કે 10 અંકનો મોબાઈલ નંબર છે?'
  },
  sms_done: {
    en: 'Sharp eyes! You spotted all the fake scam SMS traps safely.',
    kn: 'ತೀಕ್ಷ್ಣ ನೋಟ! ನೀವು ಎಲ್ಲಾ ನಕಲಿ ವಂಚನೆ SMS ಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಪತ್ತೆಹಚ್ಚಿದ್ದೀರಿ.',
    hi: 'बहुत तेज नज़र! आपने सभी नकली SMS जाल सुरक्षित रूप से पहचान लिए।',
    mr: 'छान नजर! तुम्ही सर्व खोटे आणि फसवे SMS अचूक ओळखले.',
    bn: 'দারুণ চোখ! আপনি সব ভুয়া প্রতারণার SMS নিরাপদে ধরে ফেলেছেন।',
    ta: 'கூர்மையான பார்வை! அனைத்து போலி SMS பொறிகளையும் பாதுகாப்பாகக் கண்டறிந்தீர்கள்.',
    gu: 'સરસ નજર! તમે બધા નકલી ફ્રોડ SMS સુરક્ષિત રીતે ઓળખી લીધા.'
  },

  // --- 18. Block Spam Callers ---
  spam_step1: {
    en: 'Tap the "Suspected spam" number in [[Recents]] to open options.',
    kn: 'ಆಯ್ಕೆ ತೆರೆಯಲು [[Recents]] ನಲ್ಲಿ "Suspected spam" ಸಂಖ್ಯೆ ಒತ್ತಿ.',
    hi: 'विकल्प खोलने के लिए [[Recents]] में "Suspected spam" नंबर दबाएँ।',
    mr: 'पर्याय उघडण्यासाठी [[Recents]] मधील "Suspected spam" नंबरवर टॅप करा.',
    bn: 'অপশন খুলতে [[Recents]]-এ "Suspected spam" নম্বরে ট্যাপ করুন।',
    ta: 'விருப்பத்தைத் திறக்க [[Recents]]-ல் உள்ள "Suspected spam" எண்ணைத் தட்டவும்.',
    gu: 'વિકલ્પ ખોલવા [[Recents]] માં "Suspected spam" નંબર પર ટૅપ કરો.'
  },
  spam_step2: {
    en: 'Tap [[Block / report spam]], then confirm by tapping [[Block]].',
    kn: '[[Block / report spam]] ಒತ್ತಿ, ನಂತರ [[Block]] ಒತ್ತಿ ಖಚಿತಪಡಿಸಿ.',
    hi: '[[Block / report spam]] दबाएँ, फिर [[Block]] दबाकर पक्का करें।',
    mr: '[[Block / report spam]] दाबा, मग [[Block]] दाबून निश्चित करा.',
    bn: '[[Block / report spam]] চাপুন, তারপর [[Block]] চেপে নিশ্চিত করুন।',
    ta: '[[Block / report spam]] தட்டி, பின்னர் [[Block]] அழுத்தி உறுதிப்படுத்தவும்.',
    gu: '[[Block / report spam]] દબાવો, પછી [[Block]] દબાવીને પાક્કું કરો.'
  },
  spam_done: {
    en: 'Number blocked! That spam caller cannot ring or disturb you again.',
    kn: 'ಸಂಖ್ಯೆ ಬ್ಲಾಕ್ ಆಗಿದೆ! ಆ ಸ್ಪ್ಯಾಮ್ ಕರೆ ಇನ್ನೆಂದೂ ನಿಮಗೆ ತೊಂದರೆ ಕೊಡುವುದಿಲ್ಲ.',
    hi: 'नंबर ब्लॉक हो गया! वह स्पैम कॉलर अब आपको दोबारा परेशान नहीं कर पाएगा।',
    mr: 'नंबर ब्लॉक झाला! तो स्पॅम कॉलर तुम्हाला पुन्हा त्रास देऊ शकणार नाही.',
    bn: 'নম্বর ব্লক হয়েছে! ওই স্প্যাম কলার আর কখনো আপনাকে বিরক্ত করতে পারবে না।',
    ta: 'எண் தடுக்கப்பட்டது! அந்த ஸ்பேம் அழைப்பாளர் இனி உங்களைத் தொல்லை செய்ய முடியாது.',
    gu: 'નંબર બ્લોક થઈ ગયો! તે સ્પામ કૉલર હવે તમને ફરી હેરાન કરી શકશે નહીં.'
  },

  // --- 19. Emergency 112 & ICE Lock-Screen Dialer ---
  sos_step1: {
    en: 'The phone is locked. Tap [[Emergency]] at the bottom without needing any PIN!',
    kn: 'ಫೋನ್ ಲಾಕ್ ಆಗಿದೆ. ಯಾವುದೇ PIN ಇಲ್ಲದೆ ಕೆಳಗಿನ [[Emergency]] ಒತ್ತಿ!',
    hi: 'फोन लॉक है। बिना किसी PIN के नीचे [[Emergency]] बटन दबाएँ!',
    mr: 'फोन लॉक आहे. कोणत्याही PIN शिवाय खालील [[Emergency]] दाबा!',
    bn: 'ফোন লক করা আছে। কোনো PIN ছাড়াই নিচের [[Emergency]] বোতাম চাপুন!',
    ta: 'போன் பூட்டப்பட்டுள்ளது. PIN இல்லாமலேயே கீழே [[Emergency]] தட்டவும்!',
    gu: 'ફોન લૉક છે. કોઈ PIN વગર નીચે [[Emergency]] બટન દબાવો!'
  },
  sos_step2: {
    en: 'View ICE family info or tap the big red [[112]] Emergency Helpline button.',
    kn: 'ICE ಮಾಹಿತಿ ನೋಡಿ ಅಥವಾ ದೊಡ್ಡ ಕೆಂಪು [[112]] ತುರ್ತು ಸಹಾಯವಾಣಿ ಒತ್ತಿ.',
    hi: 'ICE परिवार जानकारी देखें या बड़ा लाल [[112]] हेल्पलाइन बटन दबाएँ।',
    mr: 'ICE माहिती पहा किंवा मोठे लाल [[112]] मदत केंद्र बटण दाबा.',
    bn: 'ICE তথ্য দেখুন অথবা বড় লাল [[112]] জরুরি হেল্পলাইন বোতাম চাপুন।',
    ta: 'ICE தகவலைப் பார்க்கவும் அல்லது பெரிய சிவப்பு [[112]] பொத்தானைத் தட்டவும்.',
    gu: 'ICE માહિતી જુઓ અથવા મોટું લાલ [[112]] ઇમરજન્સી બટન દબાવો.'
  },
  sos_done: {
    en: 'Practice 112 call placed safely! (No real call was made).',
    kn: 'ಅಭ್ಯಾಸ 112 ಕರೆ ಸುರಕ್ಷಿತವಾಗಿ ಯಶಸ್ವಿಯಾಗಿದೆ! (ನಿಜವಾದ ಕರೆ ಮಾಡಲಾಗಿಲ್ಲ).',
    hi: 'अभ्यास 112 कॉल सुरक्षित हो गई! (कोई असली कॉल नहीं की गई)।',
    mr: 'सराव 112 कॉल सुरक्षित पूर्ण झाला! (खरा कॉल केला नाही).',
    bn: 'অনুশীলন ১১২ কল নিরাপদে সম্পন্ন হয়েছে! (আসল কল করা হয়নি)।',
    ta: 'பயிற்சி 112 அழைப்பு பாதுகாப்பாக முடிந்தது! (உண்மையான அழைப்பு இல்லை).',
    gu: 'પ્રેક્ટિસ 112 કૉલ સુરક્ષિત રીતે થઈ ગયો! (કોઈ સાચો કૉલ કર્યો નથી).'
  }
};

function coachBanner(ctx, textKey, tone = 'info') {
  const cls =
    tone === 'success'
      ? 'sim-coach-bar is-success'
      : tone === 'hint'
        ? 'sim-coach-bar is-gentle-hint'
        : 'sim-coach-bar';
  const raw = pickLang(T[textKey] || textKey, ctx.getLanguage());
  return `<div class="${cls}" role="status" aria-live="polite">${ctx.formatText(raw)}</div>`;
}

// ============================================================================
// CATEGORY 3: WHATSAPP & FAMILY COMMUNICATION SIMULATORS (8)
// ============================================================================

function simWhatsappCalls(ctx) {
  const timers = createTimerBag();
  let stage = 'chat'; // chat | ringing | connected | ended
  let speakerOn = false;
  let muted = false;
  let callType = 'Video';

  function render() {
    const bannerKey =
      stage === 'chat'
        ? 'calls_step1'
        : stage === 'ringing'
          ? 'calls_ringing'
          : stage === 'connected'
            ? 'calls_connected'
            : 'calls_done';
    const tone = stage === 'ended' ? 'success' : 'info';

    let body = '';
    if (stage === 'chat' || stage === 'ended') {
      body = `
        <div class="sim-app-header" style="background:#075E54; color:#FFFFFF;">
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="width:38px; height:38px; border-radius:50%; background:#D1FAE5; color:#065F46; display:inline-flex; align-items:center; justify-content:center; font-size:1.2rem;">👩</span>
            <div>
              <div style="font-size:1.05rem;">Asha (Daughter)</div>
              <div style="font-size:0.78rem; opacity:0.88;">online</div>
            </div>
          </div>
          <div style="display:flex; gap:8px;">
            <button type="button" data-act="start-video" class="sim-tap-target" style="background:#128C7E; color:#FFF; border:2px solid #A7F3D0; padding:8px 12px;" aria-label="Video Call">📹</button>
            <button type="button" data-act="start-audio" class="sim-tap-target" style="background:#128C7E; color:#FFF; border:2px solid #A7F3D0; padding:8px 12px;" aria-label="Voice Call">📞</button>
          </div>
        </div>
        <div style="flex:1; background:#EFEAE2; padding:14px; display:flex; flex-direction:column; gap:10px;">
          <div class="sim-card" style="align-self:flex-start; max-width:84%; background:#FFFFFF;">
            <div>Namaste Maa / Papa! Free to talk now? 😊</div>
            <div style="font-size:0.75rem; color:#57534E; text-align:right; margin-top:4px;">9:38 AM</div>
          </div>
          ${
            stage === 'ended'
              ? `<div class="sim-card" style="align-self:center; background:#ECFDF5; border-color:#6EE7B7; color:#065F46; text-align:center;">
                  ✅ ${ctx.escapeHtml(callType)} Call Ended (0:42)
                </div>`
              : ''
          }
        </div>
        <div style="padding:10px; background:#F0F2F5; display:flex; gap:8px;">
          <button type="button" data-act="start-video" class="sim-tap-target sim-btn-green" style="flex:1;">📹 Video Call</button>
          <button type="button" data-act="start-audio" class="sim-tap-target sim-btn-primary" style="flex:1;">📞 Voice Call</button>
        </div>
      `;
    } else {
      body = `
        <div style="flex:1; background:linear-gradient(180deg, #064E3B 0%, #0F172A 100%); color:#FFFFFF; padding:22px 16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between; text-align:center;">
          <div>
            <div style="font-size:0.9rem; opacity:0.85;">WhatsApp ${ctx.escapeHtml(callType)} Call</div>
            <h3 style="margin:6px 0 4px; font-size:1.4rem;">Asha (Daughter)</h3>
            <div style="font-size:1rem; color:#A7F3D0;">
              ${stage === 'ringing' ? 'Ringing...' : 'Connected • 00:05'}
            </div>
          </div>
          <div style="width:128px; height:128px; border-radius:50%; background:#ECFDF5; color:#065F46; display:flex; align-items:center; justify-content:center; font-size:3.5rem; border:4px solid #34D399;">
            ${stage === 'connected' && callType === 'Video' ? '👩👋' : '👩'}
          </div>
          <div style="width:100%; display:flex; flex-direction:column; gap:12px;">
            ${
              stage === 'connected'
                ? `<div style="display:flex; gap:10px; justify-content:center;">
                    <button type="button" data-act="toggle-speaker" class="sim-tap-target" style="flex:1; background:${speakerOn ? '#1E40AF' : '#334155'}; color:#FFF; border-color:#94A3B8;">
                      🔊 Speaker ${speakerOn ? 'ON' : 'OFF'}
                    </button>
                    <button type="button" data-act="toggle-mute" class="sim-tap-target" style="flex:1; background:${muted ? '#1E40AF' : '#334155'}; color:#FFF; border-color:#94A3B8;">
                      🎙️ Mute ${muted ? 'ON' : 'OFF'}
                    </button>
                  </div>`
                : ''
            }
            <button type="button" data-act="end-call" class="sim-tap-target sim-btn-danger" style="width:100%; border-radius:999px;">
              📵 End Call
            </button>
          </div>
        </div>
      `;
    }

    ctx.viewport.innerHTML = `${coachBanner(ctx, bannerKey, tone)}${body}`;

    ctx.viewport.querySelectorAll('[data-act="start-video"], [data-act="start-audio"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        callType = btn.dataset.act === 'start-video' ? 'Video' : 'Voice';
        stage = 'ringing';
        ctx.notifyInteract({ action: 'ring', callType });
        render();
        timers.setTimeout(() => {
          if (stage === 'ringing') {
            stage = 'connected';
            render();
          }
        }, 1200);
      });
    });

    const spkBtn = ctx.viewport.querySelector('[data-act="toggle-speaker"]');
    if (spkBtn) {
      spkBtn.addEventListener('click', () => {
        speakerOn = !speakerOn;
        render();
      });
    }
    const muteBtn = ctx.viewport.querySelector('[data-act="toggle-mute"]');
    if (muteBtn) {
      muteBtn.addEventListener('click', () => {
        muted = !muted;
        render();
      });
    }
    const endBtn = ctx.viewport.querySelector('[data-act="end-call"]');
    if (endBtn) {
      endBtn.addEventListener('click', () => {
        timers.clearAll();
        const wasConnected = stage === 'connected' || stage === 'ringing';
        stage = 'ended';
        if (wasConnected) {
          ctx.notifySuccess({ callType });
        }
        render();
      });
    }
  }

  render();
  return { destroy: () => timers.clearAll() };
}

function simWhatsappVoiceNotes(ctx) {
  const timers = createTimerBag();
  let recording = false;
  let seconds = 0;
  let sentCount = 0;
  let playing = false;

  function render() {
    const bannerKey = recording
      ? 'voice_recording'
      : sentCount > 0
        ? 'voice_done'
        : 'voice_step1';
    const tone = sentCount > 0 && !recording ? 'success' : 'info';

    ctx.viewport.innerHTML = `
      ${coachBanner(ctx, bannerKey, tone)}
      <div class="sim-app-header" style="background:#075E54; color:#FFFFFF;">
        <span>👨 Rohan (Son)</span>
        <span style="font-size:0.85rem; opacity:0.9;">WhatsApp</span>
      </div>
      <div style="flex:1; background:#EFEAE2; padding:14px; display:flex; flex-direction:column; gap:10px;">
        <div class="sim-card" style="align-self:flex-start; max-width:85%;">
          Did you take your morning walk today?
        </div>
        ${
          sentCount > 0
            ? `<div class="sim-card" style="align-self:flex-end; max-width:88%; background:#DCF8C6; border-color:#86EFAC; display:flex; align-items:center; gap:10px;">
                <button type="button" data-act="play-note" class="sim-tap-target sim-btn-green" style="min-height:46px; min-width:46px; padding:6px 12px; border-radius:999px;">
                  ${playing ? '⏸ Pause' : '▶ Play'}
                </button>
                <div>
                  <div style="font-weight:700;">🎤 Voice Note (0:0${Math.max(3, seconds)})</div>
                  <div style="font-size:0.8rem; color:#065F46;">${playing ? 'Playing your voice...' : 'Sent ✓✓'}</div>
                </div>
              </div>`
            : ''
        }
      </div>
      <div style="background:#F0F2F5; padding:12px; display:flex; flex-direction:column; gap:10px;">
        ${
          recording
            ? `<div style="background:#FEF3C7; border:2px solid #F59E0B; border-radius:12px; padding:10px 14px; display:flex; align-items:center; justify-content:space-between;">
                <span style="font-weight:700; color:#92400E;">🔴 Recording... 0:0${seconds}</span>
                <div style="display:flex; gap:8px;">
                  <button type="button" data-act="cancel-rec" class="sim-tap-target sim-btn-neutral" style="padding:8px 12px;">🗑️ Cancel</button>
                  <button type="button" data-act="send-rec" class="sim-tap-target sim-btn-green" style="padding:8px 14px;">➤ Send</button>
                </div>
              </div>`
            : `<div style="display:flex; align-items:center; gap:10px;">
                <div style="flex:1; background:#FFFFFF; border:1.5px solid #D6D3D1; border-radius:999px; padding:12px 16px; color:#78716C;">
                  Tap Microphone to speak...
                </div>
                <button type="button" data-act="start-rec" class="sim-tap-target sim-btn-green" style="border-radius:999px; padding:12px 18px;">
                  🎤 Microphone
                </button>
              </div>`
        }
      </div>
    `;

    const startBtn = ctx.viewport.querySelector('[data-act="start-rec"]');
    if (startBtn) {
      startBtn.addEventListener('click', () => {
        recording = true;
        seconds = 1;
        timers.clearAll();
        timers.setInterval(() => {
          if (recording && seconds < 9) {
            seconds += 1;
            const timerLabel = ctx.viewport.querySelector('span[style*="Recording"]');
            if (timerLabel) timerLabel.textContent = `🔴 Recording... 0:0${seconds}`;
          }
        }, 1000);
        render();
      });
    }

    const cancelBtn = ctx.viewport.querySelector('[data-act="cancel-rec"]');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => {
        timers.clearAll();
        recording = false;
        render();
      });
    }

    const sendBtn = ctx.viewport.querySelector('[data-act="send-rec"]');
    if (sendBtn) {
      sendBtn.addEventListener('click', () => {
        timers.clearAll();
        recording = false;
        sentCount += 1;
        ctx.notifySuccess({ durationSec: seconds });
        render();
      });
    }

    const playBtn = ctx.viewport.querySelector('[data-act="play-note"]');
    if (playBtn) {
      playBtn.addEventListener('click', () => {
        playing = !playing;
        render();
        if (playing) {
          timers.setTimeout(() => {
            playing = false;
            render();
          }, 2200);
        }
      });
    }
  }

  render();
  return { destroy: () => timers.clearAll() };
}

function simWhatsappPhotosLocation(ctx) {
  let screen = 'chat'; // chat | menu | gallery | location | done
  let sentType = ''; // photo | location

  function render() {
    const bannerKey =
      screen === 'chat'
        ? 'loc_step1'
        : screen === 'menu' || screen === 'gallery'
          ? 'loc_step2'
          : screen === 'location'
            ? 'loc_step3_loc'
            : 'loc_done';
    const tone = screen === 'done' ? 'success' : 'info';

    let overlay = '';
    if (screen === 'menu') {
      overlay = `
        <div class="sim-card" style="margin:10px; display:grid; grid-template-columns:1fr 1fr; gap:10px; background:#FFFFFF;">
          <button type="button" data-act="open-gallery" class="sim-tap-target sim-btn-soft">🖼️ Gallery</button>
          <button type="button" data-act="open-location" class="sim-tap-target sim-btn-green">📍 Location</button>
        </div>
      `;
    } else if (screen === 'gallery') {
      overlay = `
        <div class="sim-card" style="margin:10px; display:flex; flex-direction:column; gap:10px;">
          <div style="font-weight:700;">Tap a photo to send:</div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:10px;">
            <button type="button" data-act="send-photo" data-label="🌻 Morning Garden" class="sim-tap-target sim-btn-neutral" style="flex-direction:column; padding:14px;">
              <span style="font-size:1.8rem;">🌻</span><span>Garden</span>
            </button>
            <button type="button" data-act="send-photo" data-label="☕ Tea & Snacks" class="sim-tap-target sim-btn-neutral" style="flex-direction:column; padding:14px;">
              <span style="font-size:1.8rem;">☕</span><span>Tea Time</span>
            </button>
          </div>
        </div>
      `;
    } else if (screen === 'location') {
      overlay = `
        <div class="sim-card" style="margin:10px; display:flex; flex-direction:column; gap:10px;">
          <div style="background:#DBEAFE; border-radius:10px; padding:14px; text-align:center; font-weight:700; color:#1E3A8A;">
            🗺️ Current Area: Gandhi Nagar Park
          </div>
          <button type="button" data-act="send-loc" class="sim-tap-target sim-btn-green">
            📍 Share live location (15 minutes) → Send
          </button>
        </div>
      `;
    }

    ctx.viewport.innerHTML = `
      ${coachBanner(ctx, bannerKey, tone)}
      <div class="sim-app-header" style="background:#075E54; color:#FFFFFF;">
        <span>👩 Asha (Daughter)</span>
        <span style="font-size:0.85rem;">WhatsApp</span>
      </div>
      <div style="flex:1; background:#EFEAE2; padding:14px; display:flex; flex-direction:column; gap:10px;">
        <div class="sim-card" style="align-self:flex-start; max-width:85%;">
          Where are you right now? Send a photo or location!
        </div>
        ${
          screen === 'done'
            ? `<div class="sim-card" style="align-self:flex-end; max-width:85%; background:#DCF8C6; border-color:#86EFAC;">
                ${
                  sentType === 'photo'
                    ? '🖼️ <strong>Photo Sent:</strong> 🌻 Morning Garden ✓✓'
                    : '📍 <strong>Live Location Shared</strong> (15 minutes) ✓✓'
                }
              </div>`
            : ''
        }
        ${overlay}
      </div>
      <div style="background:#F0F2F5; padding:10px; display:flex; gap:8px; align-items:center;">
        <div style="flex:1; background:#FFF; border:1.5px solid #D6D3D1; border-radius:999px; padding:10px 14px; color:#78716C;">Message...</div>
        <button type="button" data-act="open-attach" class="sim-tap-target sim-btn-primary" style="border-radius:999px;">📎 Attach</button>
      </div>
    `;

    ctx.viewport.querySelector('[data-act="open-attach"]')?.addEventListener('click', () => {
      screen = 'menu';
      render();
    });
    ctx.viewport.querySelector('[data-act="open-gallery"]')?.addEventListener('click', () => {
      screen = 'gallery';
      render();
    });
    ctx.viewport.querySelector('[data-act="open-location"]')?.addEventListener('click', () => {
      screen = 'location';
      render();
    });
    ctx.viewport.querySelectorAll('[data-act="send-photo"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        sentType = 'photo';
        screen = 'done';
        ctx.notifySuccess({ shared: 'photo' });
        render();
      });
    });
    ctx.viewport.querySelector('[data-act="send-loc"]')?.addEventListener('click', () => {
      sentType = 'location';
      screen = 'done';
      ctx.notifySuccess({ shared: 'location' });
      render();
    });
  }

  render();
}

function simWhatsappDeleteMessage(ctx) {
  let stage = 'chat'; // chat | selected | dialog | wrong_me_hint | deleted

  function render() {
    const bannerKey =
      stage === 'chat'
        ? 'del_step1'
        : stage === 'selected'
          ? 'del_step2'
          : stage === 'wrong_me_hint'
            ? 'del_hint_me'
            : stage === 'dialog'
              ? 'del_step3'
              : 'del_done';
    const tone = stage === 'deleted' ? 'success' : stage === 'wrong_me_hint' ? 'hint' : 'info';

    ctx.viewport.innerHTML = `
      ${coachBanner(ctx, bannerKey, tone)}
      <div class="sim-app-header" style="background:${stage === 'selected' ? '#1E3A8A' : '#075E54'}; color:#FFFFFF;">
        <span>${stage === 'selected' ? '1 Selected' : '🏘️ Society Group'}</span>
        ${
          stage === 'selected'
            ? `<button type="button" data-act="open-trash" class="sim-tap-target" style="background:#B91C1C; color:#FFF; padding:8px 14px;">🗑️ Delete</button>`
            : `<span style="font-size:0.85rem;">WhatsApp</span>`
        }
      </div>
      <div style="flex:1; background:#EFEAE2; padding:14px; display:flex; flex-direction:column; gap:12px;">
        <div class="sim-card" style="align-self:flex-start; max-width:85%;">
          Meeting is at 5 PM today.
        </div>
        ${
          stage === 'deleted'
            ? `<div class="sim-card" style="align-self:flex-end; max-width:88%; background:#F5F5F4; color:#57534E; font-style:italic;">
                🚫 You deleted this message
              </div>`
            : `<button type="button" data-act="select-msg" class="sim-card sim-tap-target" style="align-self:flex-end; max-width:90%; text-align:left; flex-direction:column; align-items:flex-start; background:${stage === 'selected' ? '#BFDBFE' : '#DCF8C6'}; border:2px solid ${stage === 'selected' ? '#1E40AF' : '#86EFAC'};">
                <span style="font-weight:700;">⚠️ Wrong photo sent! (Private bill)</span>
                <span style="font-size:0.82rem; color:#44403C;">Tap here to select & remove</span>
              </button>`
        }
        ${
          stage === 'dialog' || stage === 'wrong_me_hint'
            ? `<div class="sim-card" style="margin-top:auto; border:2px solid #1C1917; display:flex; flex-direction:column; gap:10px;">
                <div style="font-weight:700; font-size:1.05rem;">Delete message?</div>
                <button type="button" data-act="del-everyone" class="sim-tap-target sim-btn-danger">Delete for Everyone</button>
                <button type="button" data-act="del-me" class="sim-tap-target sim-btn-neutral">Delete for Me</button>
              </div>`
            : ''
        }
      </div>
    `;

    ctx.viewport.querySelector('[data-act="select-msg"]')?.addEventListener('click', () => {
      stage = 'selected';
      render();
    });
    ctx.viewport.querySelector('[data-act="open-trash"]')?.addEventListener('click', () => {
      stage = 'dialog';
      render();
    });
    ctx.viewport.querySelector('[data-act="del-me"]')?.addEventListener('click', () => {
      stage = 'wrong_me_hint';
      render();
    });
    ctx.viewport.querySelector('[data-act="del-everyone"]')?.addEventListener('click', () => {
      stage = 'deleted';
      ctx.notifySuccess({ deletedFor: 'everyone' });
      render();
    });
  }

  render();
}

function simWhatsappMuteStorage(ctx) {
  let stage = 'group'; // group | menu | mute_modal | storage_view | done
  let muted = false;

  function render() {
    const bannerKey =
      stage === 'group' || stage === 'menu'
        ? 'mute_step1'
        : stage === 'mute_modal'
          ? 'mute_step2'
          : stage === 'storage_view'
            ? 'mute_step3'
            : 'mute_done';
    const tone = stage === 'done' ? 'success' : 'info';

    ctx.viewport.innerHTML = `
      ${coachBanner(ctx, bannerKey, tone)}
      <div class="sim-app-header" style="background:#075E54; color:#FFFFFF;">
        <span>🌅 Good Morning Group ${muted ? '🔇' : '🔔 99+'}</span>
        <button type="button" data-act="open-dots" class="sim-tap-target" style="background:#128C7E; color:#FFF; padding:6px 14px;" aria-label="More options">⋮</button>
      </div>
      <div style="flex:1; background:#EFEAE2; padding:14px; display:flex; flex-direction:column; gap:10px;">
        <div class="sim-card" style="align-self:flex-start;">🌸 Good Morning! Have a blessed day!</div>
        <div class="sim-card" style="align-self:flex-start;">🎥 Forwarded video (85 MB)</div>
        ${
          stage === 'menu'
            ? `<div class="sim-card" style="align-self:flex-end; width:82%; display:flex; flex-direction:column; gap:8px; border:2px solid #1C1917;">
                <button type="button" data-act="open-mute" class="sim-tap-target sim-btn-primary">🔇 Mute notifications</button>
              </div>`
            : ''
        }
        ${
          stage === 'mute_modal'
            ? `<div class="sim-card" style="border:2px solid #1C1917; display:flex; flex-direction:column; gap:8px;">
                <div style="font-weight:700;">Mute notifications for...</div>
                <div style="padding:8px; background:#F5F5F4; border-radius:8px;">○ 8 hours &nbsp; ○ 1 week &nbsp; ● <strong>Always</strong></div>
                <button type="button" data-act="confirm-mute" class="sim-tap-target sim-btn-green">Always → OK</button>
              </div>`
            : ''
        }
        ${
          stage === 'storage_view'
            ? `<div class="sim-card" style="border:2px solid #1E40AF; display:flex; flex-direction:column; gap:10px;">
                <div style="font-weight:700;">✅ Group Muted!</div>
                <div>Phone space used by forwarded videos: <strong>420 MB</strong></div>
                <button type="button" data-act="clear-storage" class="sim-tap-target sim-btn-primary">🧹 Manage storage → Delete 420 MB</button>
              </div>`
            : ''
        }
        ${
          stage === 'done'
            ? `<div class="sim-card" style="background:#ECFDF5; border-color:#6EE7B7; color:#065F46; font-weight:700;">
                🔇 Group Muted & 420 MB Cleared Safely!
              </div>`
            : ''
        }
      </div>
    `;

    ctx.viewport.querySelector('[data-act="open-dots"]')?.addEventListener('click', () => {
      if (stage === 'group') {
        stage = 'menu';
        render();
      }
    });
    ctx.viewport.querySelector('[data-act="open-mute"]')?.addEventListener('click', () => {
      stage = 'mute_modal';
      render();
    });
    ctx.viewport.querySelector('[data-act="confirm-mute"]')?.addEventListener('click', () => {
      muted = true;
      stage = 'storage_view';
      render();
    });
    ctx.viewport.querySelector('[data-act="clear-storage"]')?.addEventListener('click', () => {
      stage = 'done';
      ctx.notifySuccess({ muted: true, clearedMB: 420 });
      render();
    });
  }

  render();
}

function simWhatsappStatus(ctx) {
  let stage = 'updates'; // updates | viewing | compose | posted
  let viewedFamily = false;

  function render() {
    const bannerKey =
      stage === 'updates' && !viewedFamily
        ? 'status_step1'
        : stage === 'updates' || stage === 'viewing'
          ? 'status_step2'
          : stage === 'compose'
            ? 'status_step3'
            : 'status_done';
    const tone = stage === 'posted' ? 'success' : 'info';

    let body = '';
    if (stage === 'viewing') {
      body = `
        <div style="flex:1; background:#1E293B; color:#FFF; padding:20px; display:flex; flex-direction:column; justify-content:space-between; text-align:center;">
          <div style="font-weight:700;">👩 Asha’s Status • 10 mins ago</div>
          <div style="font-size:3rem;">🎂🎉<div style="font-size:1.1rem; margin-top:8px;">Happy Birthday Aarav!</div></div>
          <button type="button" data-act="back-updates" class="sim-tap-target sim-btn-primary">← Back to Updates</button>
        </div>
      `;
    } else if (stage === 'compose') {
      body = `
        <div style="flex:1; background:#065F46; color:#FFF; padding:20px; display:flex; flex-direction:column; justify-content:space-between; text-align:center;">
          <div style="font-weight:700;">My status Preview</div>
          <div style="background:#ECFDF5; color:#065F46; padding:20px; border-radius:16px; font-size:1.25rem; font-weight:700;">
            ☀️ Good Morning Family! Have a healthy day!
          </div>
          <button type="button" data-act="send-status" class="sim-tap-target sim-btn-green" style="border:2px solid #A7F3D0;">➤ Send Status</button>
        </div>
      `;
    } else {
      body = `
        <div class="sim-app-header" style="background:#075E54; color:#FFFFFF;">
          <span>Updates</span>
          <span style="font-size:0.85rem;">WhatsApp</span>
        </div>
        <div style="flex:1; padding:14px; display:flex; flex-direction:column; gap:12px;">
          <button type="button" data-act="open-my-status" class="sim-card sim-tap-target" style="justify-content:flex-start; text-align:left; border-color:${stage === 'posted' ? '#10B981' : '#1E40AF'};">
            <span style="font-size:1.8rem;">${stage === 'posted' ? '☀️' : '➕'}</span>
            <div>
              <div style="font-weight:700;">My status</div>
              <div style="font-size:0.85rem; color:#57534E;">${stage === 'posted' ? 'Posted just now (24 hrs)' : 'Tap to add status update'}</div>
            </div>
          </button>
          <div style="font-size:0.88rem; font-weight:700; color:#57534E;">Recent updates</div>
          <button type="button" data-act="view-asha" class="sim-card sim-tap-target" style="justify-content:flex-start; text-align:left;">
            <span style="font-size:1.8rem;">🎂</span>
            <div>
              <div style="font-weight:700;">Asha (Daughter)</div>
              <div style="font-size:0.85rem; color:#57534E;">${viewedFamily ? 'Viewed ✓' : '10 minutes ago (Tap to watch)'}</div>
            </div>
          </button>
        </div>
      `;
    }

    ctx.viewport.innerHTML = `${coachBanner(ctx, bannerKey, tone)}${body}`;

    ctx.viewport.querySelector('[data-act="view-asha"]')?.addEventListener('click', () => {
      viewedFamily = true;
      stage = 'viewing';
      render();
    });
    ctx.viewport.querySelector('[data-act="back-updates"]')?.addEventListener('click', () => {
      stage = 'updates';
      render();
    });
    ctx.viewport.querySelector('[data-act="open-my-status"]')?.addEventListener('click', () => {
      stage = 'compose';
      render();
    });
    ctx.viewport.querySelector('[data-act="send-status"]')?.addEventListener('click', () => {
      stage = 'posted';
      ctx.notifySuccess({ statusPosted: true });
      render();
    });
  }

  render();
}

function simWhatsappPdf(ctx) {
  let stage = 'chat'; // chat | menu | docs | sent

  function render() {
    const bannerKey =
      stage === 'chat'
        ? 'pdf_step1'
        : stage === 'menu' || stage === 'docs'
          ? 'pdf_step2'
          : 'pdf_done';
    const tone = stage === 'sent' ? 'success' : 'info';

    let panel = '';
    if (stage === 'menu') {
      panel = `
        <div class="sim-card" style="display:flex; gap:10px;">
          <button type="button" data-act="open-docs" class="sim-tap-target sim-btn-primary" style="flex:1;">📄 Document</button>
          <button type="button" data-act="open-docs" class="sim-tap-target sim-btn-neutral" style="flex:1;">🖼️ Gallery</button>
        </div>
      `;
    } else if (stage === 'docs') {
      panel = `
        <div class="sim-card" style="display:flex; flex-direction:column; gap:10px; border:2px solid #1E40AF;">
          <div style="font-weight:700;">Select PDF file:</div>
          <button type="button" data-act="send-pdf" class="sim-tap-target sim-btn-soft" style="justify-content:space-between;">
            <span>📄 Blood_Test_Report.pdf</span>
            <span>➤ Send</span>
          </button>
        </div>
      `;
    }

    ctx.viewport.innerHTML = `
      ${coachBanner(ctx, bannerKey, tone)}
      <div class="sim-app-header" style="background:#075E54; color:#FFFFFF;">
        <span>🩺 Dr. Mehta Clinic</span>
        <span style="font-size:0.85rem;">WhatsApp</span>
      </div>
      <div style="flex:1; background:#EFEAE2; padding:14px; display:flex; flex-direction:column; gap:10px;">
        <div class="sim-card" style="align-self:flex-start;">
          Please send your latest blood test PDF before 4 PM.
        </div>
        ${
          stage === 'sent'
            ? `<div class="sim-card" style="align-self:flex-end; background:#DCF8C6; border-color:#86EFAC;">
                <strong>📄 Blood_Test_Report.pdf</strong>
                <div style="font-size:0.82rem; color:#065F46;">2 pages • PDF • Sent ✓✓</div>
              </div>`
            : ''
        }
        ${panel}
      </div>
      <div style="background:#F0F2F5; padding:10px; display:flex; gap:8px;">
        <div style="flex:1; background:#FFF; border:1.5px solid #D6D3D1; border-radius:999px; padding:10px 14px; color:#78716C;">Message...</div>
        <button type="button" data-act="open-attach" class="sim-tap-target sim-btn-primary" style="border-radius:999px;">📎 Attach</button>
      </div>
    `;

    ctx.viewport.querySelector('[data-act="open-attach"]')?.addEventListener('click', () => {
      stage = 'menu';
      render();
    });
    ctx.viewport.querySelector('[data-act="open-docs"]')?.addEventListener('click', () => {
      stage = 'docs';
      render();
    });
    ctx.viewport.querySelector('[data-act="send-pdf"]')?.addEventListener('click', () => {
      stage = 'sent';
      ctx.notifySuccess({ file: 'Blood_Test_Report.pdf' });
      render();
    });
  }

  render();
}

function simWhatsappFamilyGroup(ctx) {
  let stage = 'chats'; // chats | menu | pick_members | name_group | created
  const members = ['Asha (Daughter)', 'Rohan (Son)', 'Meera (Sister)'];
  const selected = new Set();
  let groupName = 'My Family';

  function render() {
    const bannerKey =
      stage === 'chats' || stage === 'menu'
        ? 'grp_step1'
        : stage === 'pick_members'
          ? 'grp_step2'
          : stage === 'name_group'
            ? 'grp_step3'
            : 'grp_done';
    const tone = stage === 'created' ? 'success' : 'info';

    let body = '';
    if (stage === 'pick_members') {
      body = `
        <div class="sim-app-header" style="background:#075E54; color:#FFFFFF;">
          <span>New group (${selected.size} selected)</span>
        </div>
        <div style="flex:1; padding:14px; display:flex; flex-direction:column; gap:10px;">
          ${members
            .map((m) => {
              const on = selected.has(m);
              return `<button type="button" data-member="${ctx.escapeHtml(m)}" class="sim-tap-target ${on ? 'sim-btn-soft' : 'sim-btn-neutral'}" style="justify-content:space-between;">
                <span>👤 ${ctx.escapeHtml(m)}</span>
                <span>${on ? '✅ Added' : 'Tap to add'}</span>
              </button>`;
            })
            .join('')}
          ${
            selected.size >= 2
              ? `<button type="button" data-act="next-step" class="sim-tap-target sim-btn-green" style="margin-top:auto;">Next →</button>`
              : ''
          }
        </div>
      `;
    } else if (stage === 'name_group') {
      body = `
        <div class="sim-app-header" style="background:#075E54; color:#FFFFFF;">
          <span>New group</span>
        </div>
        <div style="flex:1; padding:16px; display:flex; flex-direction:column; gap:14px;">
          <label style="font-weight:700;">Group name:</label>
          <input type="text" id="sim-group-name-input" value="${ctx.escapeHtml(groupName)}" style="padding:14px; font-size:1.1rem; border:2px solid #1E40AF; border-radius:12px;" />
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" data-preset="Sharma Family" class="sim-tap-target sim-btn-neutral">Sharma Family</button>
            <button type="button" data-preset="Our Sweet Home" class="sim-tap-target sim-btn-neutral">Our Sweet Home</button>
          </div>
          <button type="button" data-act="create-group" class="sim-tap-target sim-btn-green" style="margin-top:auto;">✓ Create Group</button>
        </div>
      `;
    } else if (stage === 'created') {
      body = `
        <div class="sim-app-header" style="background:#075E54; color:#FFFFFF;">
          <span>👨‍👩‍👧‍👦 ${ctx.escapeHtml(groupName)}</span>
        </div>
        <div style="flex:1; background:#EFEAE2; padding:16px; display:flex; flex-direction:column; gap:10px;">
          <div class="sim-card" style="background:#ECFDF5; border-color:#6EE7B7; text-align:center;">
            🎉 You created group "<strong>${ctx.escapeHtml(groupName)}</strong>" with ${selected.size} family members!
          </div>
        </div>
      `;
    } else {
      body = `
        <div class="sim-app-header" style="background:#075E54; color:#FFFFFF;">
          <span>WhatsApp • Chats</span>
          <button type="button" data-act="open-dots" class="sim-tap-target" style="background:#128C7E; color:#FFF; padding:6px 14px;">⋮</button>
        </div>
        <div style="flex:1; padding:14px; display:flex; flex-direction:column; gap:10px;">
          ${
            stage === 'menu'
              ? `<div class="sim-card" style="border:2px solid #1C1917;">
                  <button type="button" data-act="new-group" class="sim-tap-target sim-btn-primary" style="width:100%;">👥 New group</button>
                </div>`
              : ''
          }
          <div class="sim-card">👩 Asha (Daughter) — Talk soon!</div>
          <div class="sim-card">👨 Rohan (Son) — Reached office</div>
        </div>
      `;
    }

    ctx.viewport.innerHTML = `${coachBanner(ctx, bannerKey, tone)}${body}`;

    ctx.viewport.querySelector('[data-act="open-dots"]')?.addEventListener('click', () => {
      stage = 'menu';
      render();
    });
    ctx.viewport.querySelector('[data-act="new-group"]')?.addEventListener('click', () => {
      stage = 'pick_members';
      render();
    });
    ctx.viewport.querySelectorAll('[data-member]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const m = btn.getAttribute('data-member');
        if (selected.has(m)) selected.delete(m);
        else selected.add(m);
        render();
      });
    });
    ctx.viewport.querySelector('[data-act="next-step"]')?.addEventListener('click', () => {
      stage = 'name_group';
      render();
    });
    ctx.viewport.querySelectorAll('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        groupName = btn.getAttribute('data-preset');
        const input = ctx.viewport.querySelector('#sim-group-name-input');
        if (input) input.value = groupName;
      });
    });
    ctx.viewport.querySelector('[data-act="create-group"]')?.addEventListener('click', () => {
      const input = ctx.viewport.querySelector('#sim-group-name-input');
      groupName = (input?.value || 'My Family').trim() || 'My Family';
      stage = 'created';
      ctx.notifySuccess({ groupName, count: selected.size });
      render();
    });
  }

  render();
}

// ============================================================================
// CATEGORY 4: EVERYDAY INTERNET & ESSENTIAL SERVICES SIMULATORS (5)
// ============================================================================

function simMapsDirections(ctx) {
  let stage = 'home'; // home | place | route | navigating
  let mode = 'Auto / Car';

  function render() {
    const bannerKey =
      stage === 'home'
        ? 'maps_step1'
        : stage === 'place'
          ? 'maps_step2'
          : stage === 'route'
            ? 'maps_step3'
            : 'maps_done';
    const tone = stage === 'navigating' ? 'success' : 'info';

    let body = '';
    if (stage === 'navigating') {
      body = `
        <div style="flex:1; background:#065F46; color:#FFFFFF; padding:18px; display:flex; flex-direction:column; justify-content:space-between;">
          <div style="background:#047857; border:2px solid #A7F3D0; border-radius:16px; padding:16px; display:flex; align-items:center; gap:14px;">
            <span style="font-size:2.5rem;">⬆️</span>
            <div>
              <div style="font-size:1.3rem; font-weight:800;">Go straight 200 m</div>
              <div>Then turn left onto MG Road</div>
            </div>
          </div>
          <div style="background:#ECFDF5; color:#065F46; border-radius:14px; padding:16px; text-align:center; font-weight:700;">
            🏥 City Hospital • ${mode === 'Walk' ? '12 min walk' : '6 min drive'}
          </div>
        </div>
      `;
    } else {
      body = `
        <div style="padding:12px; background:#FFFFFF; border-bottom:1.5px solid #D6D3D1;">
          <button type="button" data-act="pick-hospital" class="sim-tap-target sim-btn-neutral" style="width:100%; justify-content:flex-start;">
            🔍 ${stage === 'home' ? 'Search here (Tap for City Hospital)' : 'City Hospital, Main Road'}
          </button>
        </div>
        <div style="flex:1; background:#E0F2FE; padding:16px; display:flex; flex-direction:column; justify-content:space-between;">
          <div style="background:#FFFFFF; border:2px dashed #38BDF8; border-radius:14px; padding:24px 14px; text-align:center; color:#0369A1; font-weight:700;">
            🗺️ ${stage === 'home' ? 'Map View — Gandhi Nagar' : '🔵 Blue Route: 1.4 km via Main Road'}
          </div>
          ${
            stage === 'place'
              ? `<div class="sim-card" style="display:flex; flex-direction:column; gap:10px;">
                  <div style="font-weight:700; font-size:1.1rem;">🏥 City Hospital (1.4 km)</div>
                  <button type="button" data-act="open-directions" class="sim-tap-target sim-btn-primary">🧭 Directions</button>
                </div>`
              : ''
          }
          ${
            stage === 'route'
              ? `<div class="sim-card" style="display:flex; flex-direction:column; gap:10px;">
                  <div style="display:flex; gap:8px;">
                    <button type="button" data-mode="Auto / Car" class="sim-tap-target ${mode === 'Auto / Car' ? 'sim-btn-soft' : 'sim-btn-neutral'}" style="flex:1;">🚗 Auto / Car (6m)</button>
                    <button type="button" data-mode="Walk" class="sim-tap-target ${mode === 'Walk' ? 'sim-btn-soft' : 'sim-btn-neutral'}" style="flex:1;">🚶 Walk (12m)</button>
                  </div>
                  <button type="button" data-act="start-nav" class="sim-tap-target sim-btn-green">▶ Start</button>
                </div>`
              : ''
          }
        </div>
      `;
    }

    ctx.viewport.innerHTML = `${coachBanner(ctx, bannerKey, tone)}${body}`;

    ctx.viewport.querySelector('[data-act="pick-hospital"]')?.addEventListener('click', () => {
      if (stage === 'home') {
        stage = 'place';
        render();
      }
    });
    ctx.viewport.querySelector('[data-act="open-directions"]')?.addEventListener('click', () => {
      stage = 'route';
      render();
    });
    ctx.viewport.querySelectorAll('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        mode = btn.getAttribute('data-mode');
        render();
      });
    });
    ctx.viewport.querySelector('[data-act="start-nav"]')?.addEventListener('click', () => {
      stage = 'navigating';
      ctx.notifySuccess({ destination: 'City Hospital', mode });
      render();
    });
  }

  render();
}

function simBookCabAuto(ctx) {
  let stage = 'home'; // home | choose | booked
  let vehicle = 'Auto';

  function render() {
    const bannerKey = stage === 'home' ? 'cab_step1' : stage === 'choose' ? 'cab_step2' : 'cab_done';
    const tone = stage === 'booked' ? 'success' : 'info';

    ctx.viewport.innerHTML = `
      ${coachBanner(ctx, bannerKey, tone)}
      <div class="sim-app-header" style="background:#1C1917; color:#FFFFFF;">
        <span>🛺 SafeRide</span>
        <span style="font-size:0.85rem;">Cash Accepted</span>
      </div>
      <div style="flex:1; padding:14px; display:flex; flex-direction:column; gap:12px;">
        <div class="sim-card">
          <div style="font-size:0.85rem; color:#57534E;">Pickup</div>
          <div style="font-weight:700;">🟢 Home (12, Shanti Nagar)</div>
        </div>
        ${
          stage === 'home'
            ? `<button type="button" data-act="set-dest" class="sim-tap-target sim-btn-primary">
                🔍 Where to? → Select Railway Station
              </button>`
            : `<div class="sim-card">
                <div style="font-size:0.85rem; color:#57534E;">Drop</div>
                <div style="font-weight:700;">🔴 City Railway Station</div>
              </div>`
        }
        ${
          stage === 'choose'
            ? `<div style="display:flex; flex-direction:column; gap:10px;">
                <button type="button" data-veh="Auto" class="sim-tap-target ${vehicle === 'Auto' ? 'sim-btn-soft' : 'sim-btn-neutral'}" style="justify-content:space-between;">
                  <span>🛺 Auto Rickshaw (3 min)</span><strong>₹110</strong>
                </button>
                <button type="button" data-veh="Cab" class="sim-tap-target ${vehicle === 'Cab' ? 'sim-btn-soft' : 'sim-btn-neutral'}" style="justify-content:space-between;">
                  <span>🚕 Mini Cab AC (4 min)</span><strong>₹165</strong>
                </button>
                <button type="button" data-act="book-now" class="sim-tap-target sim-btn-green">Book ${vehicle}</button>
              </div>`
            : ''
        }
        ${
          stage === 'booked'
            ? `<div class="sim-card" style="background:#ECFDF5; border-color:#6EE7B7; display:flex; flex-direction:column; gap:8px;">
                <div style="font-weight:800; color:#065F46; font-size:1.1rem;">✅ ${vehicle} Arriving in 3 mins!</div>
                <div>Driver: <strong>Suresh Kumar</strong></div>
                <div>Vehicle Number: <kbd class="sahayak-keycap">KA-05-AB-1234</kbd></div>
                <div>Share Ride PIN: <kbd class="sahayak-keycap">4 8 2 9</kbd></div>
                <div style="font-size:0.9rem; color:#065F46;">Payment: Cash at drop</div>
              </div>`
            : ''
        }
      </div>
    `;

    ctx.viewport.querySelector('[data-act="set-dest"]')?.addEventListener('click', () => {
      stage = 'choose';
      render();
    });
    ctx.viewport.querySelectorAll('[data-veh]').forEach((btn) => {
      btn.addEventListener('click', () => {
        vehicle = btn.getAttribute('data-veh');
        render();
      });
    });
    ctx.viewport.querySelector('[data-act="book-now"]')?.addEventListener('click', () => {
      stage = 'booked';
      ctx.notifySuccess({ vehicle, pin: '4829' });
      render();
    });
  }

  render();
}

function simOrderMedicinesGroceries(ctx) {
  let stage = 'shop'; // shop | cart | ordered
  const cart = [];

  function render() {
    const bannerKey = stage === 'shop' ? 'med_step1' : stage === 'cart' ? 'med_step2' : 'med_done';
    const tone = stage === 'ordered' ? 'success' : 'info';

    ctx.viewport.innerHTML = `
      ${coachBanner(ctx, bannerKey, tone)}
      <div class="sim-app-header" style="background:#0F766E; color:#FFFFFF;">
        <span>🛒 DailyMed & Grocery</span>
        <span>🧺 ${cart.length}</span>
      </div>
      <div style="flex:1; padding:14px; display:flex; flex-direction:column; gap:10px;">
        ${
          stage === 'shop'
            ? `
              <div class="sim-card" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div><strong>💊 BP Medicine (1 Strip)</strong><div style="font-size:0.9rem; color:#57534E;">₹85</div></div>
                <button type="button" data-add="BP Medicine (₹85)" class="sim-tap-target sim-btn-primary">Add</button>
              </div>
              <div class="sim-card" style="display:flex; justify-content:space-between; align-items:center; gap:8px;">
                <div><strong>🥛 Fresh Milk (1 Litre)</strong><div style="font-size:0.9rem; color:#57534E;">₹60</div></div>
                <button type="button" data-add="Fresh Milk (₹60)" class="sim-tap-target sim-btn-primary">Add</button>
              </div>
              ${
                cart.length > 0
                  ? `<button type="button" data-act="view-cart" class="sim-tap-target sim-btn-green" style="margin-top:auto;">🧺 View Cart (${cart.length} item${cart.length > 1 ? 's' : ''})</button>`
                  : ''
              }
            `
            : stage === 'cart'
              ? `
                <div class="sim-card">
                  <div style="font-weight:700;">Items: ${ctx.escapeHtml(cart.join(', '))}</div>
                  <div style="margin-top:6px; color:#57534E;">Deliver to: 12, Shanti Nagar</div>
                </div>
                <div class="sim-card" style="border:2px solid #047857; background:#ECFDF5;">
                  <strong>💵 Payment: Cash on Delivery</strong>
                  <div style="font-size:0.9rem; color:#065F46;">Pay when the bag reaches your door.</div>
                </div>
                <button type="button" data-act="place-order" class="sim-tap-target sim-btn-green" style="margin-top:auto;">✅ Place Order (Cash on Delivery)</button>
              `
              : `
                <div class="sim-card" style="background:#ECFDF5; border-color:#6EE7B7; text-align:center; padding:20px;">
                  <div style="font-size:2.2rem;">📦✅</div>
                  <div style="font-weight:800; color:#065F46; margin-top:8px;">Order Confirmed!</div>
                  <div style="margin-top:6px;">Arriving in 30 minutes • Pay Cash on Delivery</div>
                </div>
              `
        }
      </div>
    `;

    ctx.viewport.querySelectorAll('[data-add]').forEach((btn) => {
      btn.addEventListener('click', () => {
        cart.push(btn.getAttribute('data-add'));
        render();
      });
    });
    ctx.viewport.querySelector('[data-act="view-cart"]')?.addEventListener('click', () => {
      stage = 'cart';
      render();
    });
    ctx.viewport.querySelector('[data-act="place-order"]')?.addEventListener('click', () => {
      stage = 'ordered';
      ctx.notifySuccess({ items: cart.length, payment: 'Cash on Delivery' });
      render();
    });
  }

  render();
}

function simDigilockerIds(ctx) {
  let stage = 'home'; // home | issued | card
  let selectedDoc = 'Aadhaar Card';

  function render() {
    const bannerKey = stage === 'home' ? 'digi_step1' : stage === 'issued' ? 'digi_step2' : 'digi_done';
    const tone = stage === 'card' ? 'success' : 'info';

    ctx.viewport.innerHTML = `
      ${coachBanner(ctx, bannerKey, tone)}
      <div class="sim-app-header" style="background:#3730A3; color:#FFFFFF;">
        <span>🏛️ DigiLocker</span>
        <span style="font-size:0.85rem;">Govt of India</span>
      </div>
      <div style="flex:1; padding:14px; display:flex; flex-direction:column; gap:12px;">
        ${
          stage === 'home'
            ? `
              <div class="sim-card" style="background:#EEF2FF; border-color:#818CF8;">
                <div style="font-weight:700;">Namaste, Ramesh Sharma</div>
                <div style="font-size:0.9rem; color:#4338CA;">Your digital documents are stored safely.</div>
              </div>
              <button type="button" data-act="open-issued" class="sim-tap-target sim-btn-primary">📂 Issued Documents (2)</button>
            `
            : stage === 'issued'
              ? `
                <button type="button" data-doc="Aadhaar Card" class="sim-tap-target sim-btn-neutral" style="justify-content:space-between;">
                  <span>🪪 Aadhaar Card (UIDAI)</span><span>View →</span>
                </button>
                <button type="button" data-doc="ABHA Health ID" class="sim-tap-target sim-btn-neutral" style="justify-content:space-between;">
                  <span>🏥 ABHA Health ID</span><span>View →</span>
                </button>
              `
              : `
                <div class="sim-card" style="border:2px solid #047857; background:#FFFFFF;">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <strong>🪪 ${ctx.escapeHtml(selectedDoc)}</strong>
                    <span style="background:#DCFCE7; color:#166534; padding:4px 8px; border-radius:8px; font-size:0.82rem; font-weight:700;">✔ Verified</span>
                  </div>
                  <div style="margin-top:10px; padding:10px; background:#F5F5F4; border-radius:10px;">
                    <div>Name: <strong>Ramesh Sharma</strong></div>
                    <div>ID: <strong>XXXX-XXXX-4821</strong></div>
                    <div>DOB: <strong>14-08-1956</strong></div>
                  </div>
                </div>
                <button type="button" data-act="back-issued" class="sim-tap-target sim-btn-soft">← Back to Issued Documents</button>
              `
        }
      </div>
    `;

    ctx.viewport.querySelector('[data-act="open-issued"]')?.addEventListener('click', () => {
      stage = 'issued';
      render();
    });
    ctx.viewport.querySelectorAll('[data-doc]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedDoc = btn.getAttribute('data-doc');
        stage = 'card';
        ctx.notifySuccess({ document: selectedDoc });
        render();
      });
    });
    ctx.viewport.querySelector('[data-act="back-issued"]')?.addEventListener('click', () => {
      stage = 'issued';
      render();
    });
  }

  render();
}

function simReadTranslateWeb(ctx) {
  let translated = false;
  let bigText = false;

  const translatedSamples = {
    en: 'Daily 20-minute gentle walking helps keep knees flexible and strengthens your heart.',
    kn: 'ಪ್ರತಿದಿನ 20 ನಿಮಿಷ ನಿಧಾನವಾಗಿ ನಡೆಯುವುದು ಮೊಣಕಾಲುಗಳನ್ನು ಆರೋಗ್ಯವಾಗಿ ಮತ್ತು ಹೃದಯವನ್ನು ಬಲವಾಗಿ ಇಡುತ್ತದೆ.',
    hi: 'रोज़ 20 मिनट आराम से टहलना घुटनों को लचीला और दिल को मजबूत रखने में मदद करता है।',
    mr: 'दररोज 20 मिनिटे सावकाश चालल्याने गुडघे लवचिक राहतात आणि हृदय मजबूत होते.',
    bn: 'প্রতিদিন ২০ মিনিট ধীরে হাঁটলে হাঁটু ভালো থাকে এবং হৃদপিণ্ড সুস্থ থাকে।',
    ta: 'தினமும் 20 நிமிடம் மெதுவாக நடப்பது மூட்டுகளையும் இதயத்தையும் ஆரோக்கியமாக வைத்திருக்கும்.',
    gu: 'રોજ 20 મિનિટ ધીમેથી ચાલવાથી ઘૂંટણ સ્વસ્થ રહે છે અને હૃદય મજબૂત બને છે.'
  };

  function render() {
    const bannerKey = !translated ? 'web_step1' : !bigText ? 'web_step2' : 'web_done';
    const tone = translated && bigText ? 'success' : 'info';
    const lang = ctx.getLanguage();

    ctx.viewport.innerHTML = `
      ${coachBanner(ctx, bannerKey, tone)}
      <div class="sim-app-header" style="background:#E7E5E4; color:#1C1917;">
        <span style="font-size:0.9rem;">🌐 health-tips.in</span>
        <button type="button" data-act="translate" class="sim-tap-target sim-btn-primary" style="min-height:44px; padding:6px 12px;">⋮ Translate...</button>
      </div>
      <div style="flex:1; padding:16px; display:flex; flex-direction:column; gap:14px;">
        <div class="sim-card" style="line-height:1.85; font-size:${bigText ? '1.22rem' : '0.88rem'};">
          <div style="font-weight:800; margin-bottom:8px;">
            ${translated ? '🌿 Healthy Knees Guide' : 'Tips for Healthy Knees'}
          </div>
          <div>${ctx.escapeHtml(translated ? pickLang(translatedSamples, lang) : translatedSamples.en)}</div>
        </div>
        <div style="margin-top:auto; display:flex; gap:10px;">
          <button type="button" data-act="translate" class="sim-tap-target ${translated ? 'sim-btn-green' : 'sim-btn-primary'}" style="flex:1;">
            🌐 ${translated ? 'Translated ✓' : 'Translate...'}
          </button>
          <button type="button" data-act="zoom" class="sim-tap-target ${bigText ? 'sim-btn-green' : 'sim-btn-soft'}" style="flex:1;">
            Aa ${bigText ? 'Big Text ON' : 'Make Text Bigger'}
          </button>
        </div>
      </div>
    `;

    ctx.viewport.querySelectorAll('[data-act="translate"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        translated = true;
        if (translated && bigText) ctx.notifySuccess({ translated, bigText });
        render();
      });
    });
    ctx.viewport.querySelector('[data-act="zoom"]')?.addEventListener('click', () => {
      bigText = true;
      if (translated && bigText) ctx.notifySuccess({ translated, bigText });
      render();
    });
  }

  render();
}

// ============================================================================
// CATEGORY 5: SAFE UPI & SCAM PROTECTION SIMULATORS (5) + EMERGENCY 112
// ============================================================================

function simUpiQrPay(ctx) {
  let stage = 'home'; // home | amount | pin | paid
  let amount = '50';
  let pin = '';

  function render() {
    const bannerKey =
      stage === 'home'
        ? 'qr_step1'
        : stage === 'amount'
          ? 'qr_step2'
          : stage === 'pin'
            ? 'qr_step3'
            : 'qr_done';
    const tone = stage === 'paid' ? 'success' : 'info';

    let body = '';
    if (stage === 'home') {
      body = `
        <div class="sim-app-header" style="background:#1E40AF; color:#FFFFFF;">
          <span>₹ SafeUPI (Practice)</span>
          <span style="font-size:0.82rem;">Practice Mode</span>
        </div>
        <div style="flex:1; padding:18px; display:flex; flex-direction:column; gap:16px; justify-content:center;">
          <div class="sim-card" style="text-align:center; padding:18px;">
            <div style="font-size:2.6rem;">📷</div>
            <div style="font-weight:700; margin-top:6px;">Ramesh Kirana Store QR Stand</div>
          </div>
          <button type="button" data-act="scan-qr" class="sim-tap-target sim-btn-primary">📷 Scan any QR code</button>
        </div>
      `;
    } else if (stage === 'amount') {
      body = `
        <div class="sim-app-header" style="background:#1E40AF; color:#FFFFFF;">
          <span>Paying To</span>
        </div>
        <div style="flex:1; padding:16px; display:flex; flex-direction:column; gap:14px;">
          <div class="sim-card" style="background:#EFF6FF; border-color:#93C5FD;">
            <div style="font-weight:800; font-size:1.1rem;">🏪 Ramesh Kirana Store</div>
            <div style="font-size:0.88rem; color:#1E3A8A;">Verified Merchant • rameshkirana@okupi</div>
          </div>
          <div style="display:flex; gap:10px;">
            <button type="button" data-amt="50" class="sim-tap-target ${amount === '50' ? 'sim-btn-soft' : 'sim-btn-neutral'}" style="flex:1;">₹50</button>
            <button type="button" data-amt="100" class="sim-tap-target ${amount === '100' ? 'sim-btn-soft' : 'sim-btn-neutral'}" style="flex:1;">₹100</button>
          </div>
          <button type="button" data-act="proceed-pin" class="sim-tap-target sim-btn-green" style="margin-top:auto;">Proceed to Pay ₹${amount}</button>
        </div>
      `;
    } else if (stage === 'pin') {
      body = `
        <div class="sim-app-header" style="background:#1E3A8A; color:#FFFFFF;">
          <span>ENTER UPI PIN</span>
          <span>₹${amount}</span>
        </div>
        <div style="flex:1; padding:14px; display:flex; flex-direction:column; gap:12px;">
          <div class="sim-card" style="text-align:center;">
            <div style="font-size:0.88rem; color:#57534E;">Practice PIN Hint: <strong>1 2 3 4</strong></div>
            <div style="font-size:1.8rem; letter-spacing:10px; font-weight:800; margin-top:6px;">
              ${'●'.repeat(pin.length).padEnd(4, '○')}
            </div>
          </div>
          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px;">
            ${[1, 2, 3, 4, 5, 6, 7, 8, 9]
              .map((n) => `<button type="button" data-digit="${n}" class="sim-tap-target sim-btn-neutral">${n}</button>`)
              .join('')}
            <button type="button" data-act="pin-clear" class="sim-tap-target sim-btn-neutral">⌫</button>
            <button type="button" data-digit="0" class="sim-tap-target sim-btn-neutral">0</button>
            <button type="button" data-act="pin-submit" class="sim-tap-target sim-btn-green">✓</button>
          </div>
        </div>
      `;
    } else {
      body = `
        <div style="flex:1; background:#ECFDF5; padding:22px 16px; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; gap:12px;">
          <div style="font-size:3.5rem;">✅</div>
          <h3 style="margin:0; font-size:1.5rem; color:#065F46;">₹${amount} Paid Safely!</h3>
          <div style="color:#047857; font-weight:700;">To: Ramesh Kirana Store</div>
          <div class="sim-card" style="color:#065F46;">Practice Only — ₹0 real money was used.</div>
        </div>
      `;
    }

    ctx.viewport.innerHTML = `${coachBanner(ctx, bannerKey, tone)}${body}`;

    ctx.viewport.querySelector('[data-act="scan-qr"]')?.addEventListener('click', () => {
      stage = 'amount';
      render();
    });
    ctx.viewport.querySelectorAll('[data-amt]').forEach((btn) => {
      btn.addEventListener('click', () => {
        amount = btn.getAttribute('data-amt');
        render();
      });
    });
    ctx.viewport.querySelector('[data-act="proceed-pin"]')?.addEventListener('click', () => {
      pin = '';
      stage = 'pin';
      render();
    });
    ctx.viewport.querySelectorAll('[data-digit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (pin.length < 4) {
          pin += btn.getAttribute('data-digit');
          render();
        }
      });
    });
    ctx.viewport.querySelector('[data-act="pin-clear"]')?.addEventListener('click', () => {
      pin = pin.slice(0, -1);
      render();
    });
    ctx.viewport.querySelector('[data-act="pin-submit"]')?.addEventListener('click', () => {
      if (pin.length >= 4) {
        stage = 'paid';
        ctx.notifySuccess({ amount });
        render();
      }
    });
  }

  render();
}

function simUpiBalanceHistory(ctx) {
  let stage = 'home'; // home | pin | balance | history
  let pin = '';

  function render() {
    const bannerKey =
      stage === 'home'
        ? 'bal_step1'
        : stage === 'pin'
          ? 'bal_step2'
          : stage === 'balance'
            ? 'bal_step3'
            : 'bal_done';
    const tone = stage === 'history' ? 'success' : 'info';

    let body = '';
    if (stage === 'home') {
      body = `
        <div class="sim-app-header" style="background:#1E40AF; color:#FFFFFF;">
          <span>🏦 SafeUPI</span>
        </div>
        <div style="flex:1; padding:16px; display:flex; flex-direction:column; gap:12px;">
          <div class="sim-card">State Bank of India •••• 4321</div>
          <button type="button" data-act="open-balance" class="sim-tap-target sim-btn-primary">💰 Check Balance</button>
          <button type="button" data-act="open-history" class="sim-tap-target sim-btn-neutral">📜 Transaction History</button>
        </div>
      `;
    } else if (stage === 'pin') {
      body = `
        <div class="sim-app-header" style="background:#1E3A8A; color:#FFFFFF;">
          <span>State Bank •••• 4321</span>
        </div>
        <div style="flex:1; padding:14px; display:flex; flex-direction:column; gap:12px;">
          <div class="sim-card" style="text-align:center;">
            <div>Practice PIN: <strong>1 2 3 4</strong></div>
            <div style="font-size:1.8rem; letter-spacing:10px; font-weight:800; margin-top:6px;">
              ${'●'.repeat(pin.length).padEnd(4, '○')}
            </div>
          </div>
          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px;">
            ${[1, 2, 3, 4, 5, 6, 7, 8, 9]
              .map((n) => `<button type="button" data-digit="${n}" class="sim-tap-target sim-btn-neutral">${n}</button>`)
              .join('')}
            <button type="button" data-act="pin-clear" class="sim-tap-target sim-btn-neutral">⌫</button>
            <button type="button" data-digit="0" class="sim-tap-target sim-btn-neutral">0</button>
            <button type="button" data-act="pin-submit" class="sim-tap-target sim-btn-green">✓</button>
          </div>
        </div>
      `;
    } else if (stage === 'balance') {
      body = `
        <div class="sim-app-header" style="background:#065F46; color:#FFFFFF;">
          <span>Bank Balance</span>
        </div>
        <div style="flex:1; padding:18px; display:flex; flex-direction:column; gap:14px;">
          <div class="sim-card" style="background:#ECFDF5; border-color:#6EE7B7; text-align:center; padding:20px;">
            <div style="color:#065F46;">Practice Account Balance</div>
            <div style="font-size:2rem; font-weight:800; color:#065F46; margin-top:6px;">₹12,450.00</div>
          </div>
          <button type="button" data-act="open-history" class="sim-tap-target sim-btn-primary">📜 Transaction History</button>
        </div>
      `;
    } else {
      body = `
        <div class="sim-app-header" style="background:#1E40AF; color:#FFFFFF;">
          <span>Transaction History</span>
        </div>
        <div style="flex:1; padding:14px; display:flex; flex-direction:column; gap:10px;">
          <div class="sim-card" style="display:flex; justify-content:space-between;">
            <div><strong>Pension Credit</strong><div style="font-size:0.82rem; color:#57534E;">01 Dec • Received</div></div>
            <strong style="color:#047857;">+₹18,000</strong>
          </div>
          <div class="sim-card" style="display:flex; justify-content:space-between;">
            <div><strong>Apollo Pharmacy</strong><div style="font-size:0.82rem; color:#57534E;">03 Dec • Paid</div></div>
            <strong style="color:#1C1917;">-₹420</strong>
          </div>
          <div class="sim-card" style="display:flex; justify-content:space-between;">
            <div><strong>Ramesh Kirana Store</strong><div style="font-size:0.82rem; color:#57534E;">Today • Paid</div></div>
            <strong style="color:#1C1917;">-₹50</strong>
          </div>
        </div>
      `;
    }

    ctx.viewport.innerHTML = `${coachBanner(ctx, bannerKey, tone)}${body}`;

    ctx.viewport.querySelector('[data-act="open-balance"]')?.addEventListener('click', () => {
      pin = '';
      stage = 'pin';
      render();
    });
    ctx.viewport.querySelectorAll('[data-digit]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (pin.length < 4) {
          pin += btn.getAttribute('data-digit');
          render();
        }
      });
    });
    ctx.viewport.querySelector('[data-act="pin-clear"]')?.addEventListener('click', () => {
      pin = pin.slice(0, -1);
      render();
    });
    ctx.viewport.querySelector('[data-act="pin-submit"]')?.addEventListener('click', () => {
      if (pin.length >= 4) {
        stage = 'balance';
        render();
      }
    });
    ctx.viewport.querySelector('[data-act="open-history"]')?.addEventListener('click', () => {
      stage = 'history';
      ctx.notifySuccess({ checkedHistory: true });
      render();
    });
  }

  render();
}

function simOtpPinSafety(ctx) {
  const scenarios = [
    {
      icon: '📞',
      title: 'Caller asks: "Sir, your KYC will close. Tell me the 6-digit OTP on your SMS!"',
      safeLabel: '📵 End Call & Never Share OTP',
      riskyLabel: '🗣️ Read out the 6-digit OTP'
    },
    {
      icon: '🎁',
      title: 'Stranger says: "You won ₹5,000! Enter your UPI PIN in this request to RECEIVE money."',
      safeLabel: '🛡️ Decline (PIN is never for receiving)',
      riskyLabel: '🔓 Enter UPI PIN to receive'
    },
    {
      icon: '🛒',
      title: 'You are standing at your local pharmacy counter paying ₹150 by scanning their QR.',
      safeLabel: '✅ Check store name & enter UPI PIN privately',
      riskyLabel: '📣 Tell your PIN out loud to stranger'
    }
  ];

  let idx = 0;
  let showHint = false;
  let completedAll = false;

  function render() {
    const bannerKey = completedAll
      ? 'otp_done'
      : showHint
        ? 'otp_gentle_try_again'
        : 'otp_intro';
    const tone = completedAll ? 'success' : showHint ? 'hint' : 'info';

    if (completedAll) {
      ctx.viewport.innerHTML = `
        ${coachBanner(ctx, bannerKey, tone)}
        <div style="flex:1; background:#ECFDF5; padding:24px 16px; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; gap:14px;">
          <div style="font-size:3.5rem;">🏆🛡️</div>
          <h3 style="margin:0; color:#065F46;">3 / 3 Safe Decisions!</h3>
          <div class="sim-card" style="color:#065F46;">
            <strong>Golden Rule:</strong><br/>
            • Never share OTP on calls<br/>
            • Never enter UPI PIN to receive money
          </div>
        </div>
      `;
      return;
    }

    const sc = scenarios[idx];
    ctx.viewport.innerHTML = `
      ${coachBanner(ctx, bannerKey, tone)}
      <div class="sim-app-header" style="background:#1E293B; color:#FFFFFF;">
        <span>🛡️ Safety Check</span>
        <span>${idx + 1} / ${scenarios.length}</span>
      </div>
      <div style="flex:1; padding:16px; display:flex; flex-direction:column; gap:14px; justify-content:center;">
        <div class="sim-card" style="text-align:center; padding:18px; border:2px solid #94A3B8;">
          <div style="font-size:2.4rem;">${sc.icon}</div>
          <div style="font-weight:700; font-size:1.05rem; margin-top:10px; line-height:1.6;">${ctx.escapeHtml(sc.title)}</div>
        </div>
        <button type="button" data-choice="safe" class="sim-tap-target sim-btn-primary">${ctx.escapeHtml(sc.safeLabel)}</button>
        <button type="button" data-choice="risky" class="sim-tap-target sim-btn-neutral">${ctx.escapeHtml(sc.riskyLabel)}</button>
      </div>
    `;

    ctx.viewport.querySelector('[data-choice="risky"]')?.addEventListener('click', () => {
      showHint = true;
      render();
    });
    ctx.viewport.querySelector('[data-choice="safe"]')?.addEventListener('click', () => {
      showHint = false;
      if (idx + 1 < scenarios.length) {
        idx += 1;
      } else {
        completedAll = true;
        ctx.notifySuccess({ score: scenarios.length });
      }
      render();
    });
  }

  render();
}

function simSpotScamSms(ctx) {
  const messages = [
    {
      sender: '+91 98210 XXXXX',
      body: 'URGENT: Your Bank KYC expired! Click bit.ly/kyc-99 within 2 hours or account blocked.',
      isScam: true
    },
    {
      sender: 'VM-SBIBNK',
      body: 'Dear Customer, A/c XX4321 debited by Rs.420 at Apollo Pharmacy on 03-Dec. Not you? Call 1800-11-2211.',
      isScam: false
    },
    {
      sender: '+91 87001 XXXXX',
      body: 'India Post: Your parcel is stuck. Pay Rs.25 address fee at track-parcel-pay.xyz today.',
      isScam: true
    }
  ];

  let idx = 0;
  let showHint = false;
  let allDone = false;

  function render() {
    const bannerKey = allDone ? 'sms_done' : showHint ? 'sms_gentle_hint' : 'sms_intro';
    const tone = allDone ? 'success' : showHint ? 'hint' : 'info';

    if (allDone) {
      ctx.viewport.innerHTML = `
        ${coachBanner(ctx, bannerKey, tone)}
        <div style="flex:1; background:#ECFDF5; padding:24px 16px; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; gap:12px;">
          <div style="font-size:3.4rem;">🔍🛡️</div>
          <h3 style="margin:0; color:#065F46;">All 3 SMS Checked Safely!</h3>
          <div class="sim-card" style="color:#065F46;">You never tapped a trap link and deleted every fake message.</div>
        </div>
      `;
      return;
    }

    const msg = messages[idx];
    ctx.viewport.innerHTML = `
      ${coachBanner(ctx, bannerKey, tone)}
      <div class="sim-app-header" style="background:#0F172A; color:#FFFFFF;">
        <span>💬 SMS Inbox</span>
        <span>${idx + 1} / ${messages.length}</span>
      </div>
      <div style="flex:1; padding:16px; display:flex; flex-direction:column; gap:14px; justify-content:center;">
        <div class="sim-card" style="border:2px solid #94A3B8;">
          <div style="font-size:0.88rem; color:#57534E; font-weight:700;">From: ${ctx.escapeHtml(msg.sender)}</div>
          <div style="margin-top:8px; font-size:1.05rem; line-height:1.65;">${ctx.escapeHtml(msg.body)}</div>
        </div>
        <button type="button" data-mark="scam" class="sim-tap-target sim-btn-danger">🚫 Scam → Delete / Report spam</button>
        <button type="button" data-mark="safe" class="sim-tap-target sim-btn-green">✅ Real / Safe Information</button>
      </div>
    `;

    ctx.viewport.querySelectorAll('[data-mark]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pickedScam = btn.getAttribute('data-mark') === 'scam';
        if (pickedScam === msg.isScam) {
          showHint = false;
          if (idx + 1 < messages.length) idx += 1;
          else {
            allDone = true;
            ctx.notifySuccess({ checked: messages.length });
          }
        } else {
          showHint = true;
        }
        render();
      });
    });
  }

  render();
}

function simBlockSpamCallers(ctx) {
  let stage = 'recents'; // recents | options | confirm | blocked

  function render() {
    const bannerKey = stage === 'recents' ? 'spam_step1' : stage === 'blocked' ? 'spam_done' : 'spam_step2';
    const tone = stage === 'blocked' ? 'success' : 'info';

    ctx.viewport.innerHTML = `
      ${coachBanner(ctx, bannerKey, tone)}
      <div class="sim-app-header" style="background:#1E40AF; color:#FFFFFF;">
        <span>📞 Phone • Recents</span>
      </div>
      <div style="flex:1; padding:14px; display:flex; flex-direction:column; gap:12px;">
        <div class="sim-card">👩 Asha (Daughter) • Yesterday</div>
        ${
          stage === 'blocked'
            ? `<div class="sim-card" style="background:#ECFDF5; border-color:#6EE7B7; color:#065F46; font-weight:700;">
                🚫 +91 98XXX 44210 Blocked & Reported as Spam!
              </div>`
            : `<button type="button" data-act="tap-spam" class="sim-card sim-tap-target" style="justify-content:space-between; border:2px solid #DC2626; background:#FEF2F2; color:#991B1B;">
                <span>⚠️ +91 98XXX 44210<br/><small>Suspected spam</small></span>
                <span>Tap →</span>
              </button>`
        }
        ${
          stage === 'options'
            ? `<div class="sim-card" style="border:2px solid #1C1917; display:flex; flex-direction:column; gap:8px;">
                <button type="button" data-act="block-spam" class="sim-tap-target sim-btn-danger">🚫 Block / report spam</button>
              </div>`
            : ''
        }
        ${
          stage === 'confirm'
            ? `<div class="sim-card" style="border:2px solid #1C1917; display:flex; flex-direction:column; gap:10px;">
                <div style="font-weight:700;">Block +91 98XXX 44210?</div>
                <div style="font-size:0.9rem;">☑ Report call as spam</div>
                <button type="button" data-act="confirm-block" class="sim-tap-target sim-btn-danger">Block</button>
              </div>`
            : ''
        }
      </div>
    `;

    ctx.viewport.querySelector('[data-act="tap-spam"]')?.addEventListener('click', () => {
      if (stage === 'recents') {
        stage = 'options';
        render();
      }
    });
    ctx.viewport.querySelector('[data-act="block-spam"]')?.addEventListener('click', () => {
      stage = 'confirm';
      render();
    });
    ctx.viewport.querySelector('[data-act="confirm-block"]')?.addEventListener('click', () => {
      stage = 'blocked';
      ctx.notifySuccess({ blocked: '+91 98XXX 44210' });
      render();
    });
  }

  render();
}

function simEmergency112(ctx) {
  let stage = 'locked'; // locked | dialer | calling

  function render() {
    const bannerKey = stage === 'locked' ? 'sos_step1' : stage === 'dialer' ? 'sos_step2' : 'sos_done';
    const tone = stage === 'calling' ? 'success' : 'info';

    let body = '';
    if (stage === 'locked') {
      body = `
        <div style="flex:1; background:linear-gradient(180deg, #1E293B 0%, #0F172A 100%); color:#FFFFFF; padding:24px 16px; display:flex; flex-direction:column; align-items:center; justify-content:space-between; text-align:center;">
          <div>
            <div style="font-size:1.1rem; opacity:0.85;">🔒 Screen Locked</div>
            <div style="font-size:2.8rem; font-weight:800; margin-top:8px;">9:41</div>
            <div style="opacity:0.85;">PIN Required to Unlock</div>
          </div>
          <button type="button" data-act="open-sos" class="sim-tap-target sim-btn-danger" style="width:100%; border-radius:999px; border:2px solid #FCA5A5;">
            🆘 Emergency
          </button>
        </div>
      `;
    } else if (stage === 'dialer') {
      body = `
        <div class="sim-app-header" style="background:#991B1B; color:#FFFFFF;">
          <span>🆘 Emergency & ICE Info</span>
        </div>
        <div style="flex:1; padding:14px; display:flex; flex-direction:column; gap:12px;">
          <div class="sim-card" style="background:#FEF2F2; border-color:#FCA5A5;">
            <div style="font-weight:800; color:#991B1B;">ℹ️ ICE (In Case of Emergency)</div>
            <div style="margin-top:6px;">Blood Group: <strong>O+</strong> • Allergies: <strong>None</strong></div>
            <div>ICE Contact: <strong>Asha (Daughter)</strong></div>
          </div>
          <button type="button" data-act="dial-112" class="sim-tap-target sim-btn-danger" style="margin-top:auto; font-size:1.25rem; padding:18px; border-radius:18px;">
            📞 Call 112 (Emergency Helpline)
          </button>
        </div>
      `;
    } else {
      body = `
        <div style="flex:1; background:#FEF2F2; padding:24px 16px; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; gap:14px;">
          <div style="font-size:3.2rem;">🚑🚓🚒</div>
          <h3 style="margin:0; color:#991B1B;">112 Practice Dialer Active</h3>
          <div class="sim-card" style="color:#065F46; background:#ECFDF5; border-color:#6EE7B7;">
            Practice Mode Only — No real emergency call was placed.
          </div>
        </div>
      `;
    }

    ctx.viewport.innerHTML = `${coachBanner(ctx, bannerKey, tone)}${body}`;

    ctx.viewport.querySelector('[data-act="open-sos"]')?.addEventListener('click', () => {
      stage = 'dialer';
      render();
    });
    ctx.viewport.querySelector('[data-act="dial-112"]')?.addEventListener('click', () => {
      stage = 'calling';
      ctx.notifySuccess({ dialed: '112' });
      render();
    });
  }

  render();
}

// ============================================================================
// REGISTRY EXPORT
// ============================================================================
export const COMM_UPI_SIMULATORS = {
  // Category 3: WhatsApp & Family Communication (8)
  'whatsapp-calls': simWhatsappCalls,
  'whatsapp-voice-notes': simWhatsappVoiceNotes,
  'whatsapp-photos-location': simWhatsappPhotosLocation,
  'whatsapp-delete-message': simWhatsappDeleteMessage,
  'whatsapp-mute-storage': simWhatsappMuteStorage,
  'whatsapp-status': simWhatsappStatus,
  'whatsapp-pdf': simWhatsappPdf,
  'whatsapp-family-group': simWhatsappFamilyGroup,

  // Category 4: Everyday Internet & Essential Services (5)
  'maps-directions': simMapsDirections,
  'book-cab-auto': simBookCabAuto,
  'order-medicines-groceries': simOrderMedicinesGroceries,
  'digilocker-ids': simDigilockerIds,
  'read-translate-web': simReadTranslateWeb,

  // Category 5: Safe UPI & Scam Protection (5)
  'upi-qr-pay': simUpiQrPay,
  'upi-balance-history': simUpiBalanceHistory,
  'otp-pin-safety': simOtpPinSafety,
  'spot-scam-sms': simSpotScamSms,
  'block-spam-callers': simBlockSpamCallers,

  // Lock-Screen Emergency 112 / ICE Dialer (with friendly aliases)
  'emergency-112': simEmergency112,
  'sos-112': simEmergency112,
  'emergency-sos': simEmergency112
};

export function getCommUpiSimulatorIds() {
  return Object.keys(COMM_UPI_SIMULATORS);
}

if (typeof globalThis !== 'undefined') {
  globalThis.SAHAYAK_COMM_UPI_SIMULATORS = COMM_UPI_SIMULATORS;
}

export default COMM_UPI_SIMULATORS;
