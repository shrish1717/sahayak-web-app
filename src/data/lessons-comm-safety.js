/**
 * Sahayak — Member 4: Curriculum Data for Categories 3, 4 & 5 (18 Practical Lessons)
 *
 * Categories covered:
 *   - Category 3: WhatsApp & Family Communication (8 lessons)
 *   - Category 4: Everyday Internet & Essential Services (5 lessons)
 *   - Category 5: Safe UPI & Scam Protection (5 lessons)
 *
 * Follows the Anchored Bilingual Instruction method:
 *   - All explanations, headings, tips, and takeaways are written in 7 languages:
 *     English (en), Kannada (kn), Hindi (hi), Marathi (mr), Bengali (bn), Tamil (ta), Gujarati (gu).
 *   - Exact English UI button/screen labels on Indian smartphones remain in English
 *     inside [[Keycap]] markers so i18n-engine.js renders them as high-contrast keycap badges.
 *   - Every lesson has 3 to 4 short, single-action steps stating both what to tap
 *     and what happens next, in warm, reassuring, jargon-free language.
 */

export const SUPPORTED_LANGUAGES = ['en', 'kn', 'hi', 'mr', 'bn', 'ta', 'gu'];

export const COMM_SAFETY_CATEGORIES = [
  {
    id: 'whatsapp-comm',
    legacyIds: ['cat-3', 'category-3', 'comm', 'whatsapp'],
    categoryNumber: 3,
    icon: '💬',
    lessonCount: 8,
    title: {
      en: 'WhatsApp & Family Communication',
      kn: 'WhatsApp ಮತ್ತು ಕುಟುಂಬದ ಮಾತುಕತೆ',
      hi: 'WhatsApp और परिवार से बातचीत',
      mr: 'WhatsApp आणि कुटुंबाशी संवाद',
      bn: 'WhatsApp ও পরিবারের সাথে যোগাযোগ',
      ta: 'WhatsApp மற்றும் குடும்ப உரையாடல்',
      gu: 'WhatsApp અને પરિવાર સાથે વાતચીત'
    },
    description: {
      en: 'Video calls, voice notes, photos, deleting mistakes, Status, PDFs, and family groups.',
      kn: 'ವೀಡಿಯೊ ಕರೆಗಳು, ಧ್ವನಿ ಸಂದೇಶಗಳು, ಫೋಟೋಗಳು, ತಪ್ಪು ಸಂದೇಶ ಅಳಿಸುವಿಕೆ, Status, PDF ಮತ್ತು ಕುಟುಂಬದ ಗುಂಪುಗಳು.',
      hi: 'वीडियो कॉल, वॉइस नोट्स, फोटो भेजना, गलती से गया मैसेज हटाना, Status, PDF और फैमिली ग्रुप।',
      mr: 'व्हिडिओ कॉल, व्हॉइस नोट्स, फोटो पाठवणे, चुकलेला मेसेज डिलीट करणे, Status, PDF आणि फॅमिली ग्रुप.',
      bn: 'ভিডিও কল, ভয়েস নোট, ছবি পাঠানো, ভুল মেসেজ মুছে ফেলা, Status, PDF এবং ফ্যামিলি গ্রুপ।',
      ta: 'வீடியோ அழைப்புகள், குரல் குறிப்புகள், புகைப்படங்கள், தவறான செய்தியை நீக்குதல், Status, PDF மற்றும் குடும்பக் குழுக்கள்.',
      gu: 'વીડિયો કૉલ, વૉઇસ નોટ્સ, ફોટા મોકલવા, ભૂલથી ગયેલો મેસેજ ડિલીટ કરવો, Status, PDF અને ફેમિલી ગ્રુપ.'
    }
  },
  {
    id: 'daily-services',
    legacyIds: ['cat-4', 'category-4', 'services', 'internet-services'],
    categoryNumber: 4,
    icon: '🧭',
    lessonCount: 5,
    title: {
      en: 'Everyday Internet & Essential Services',
      kn: 'ದೈನಂದಿನ ಇಂಟರ್ನೆಟ್ ಮತ್ತು ಅಗತ್ಯ ಸೇವೆಗಳು',
      hi: 'रोज़मर्रा की इंटरनेट और ज़रूरी सेवाएँ',
      mr: 'दैनंदिन इंटरनेट आणि अत्यावश्यक सेवा',
      bn: 'দৈনন্দিন ইন্টারনেট ও জরুরি পরিষেবা',
      ta: 'தினசரி இணையம் மற்றும் அத்தியாவசிய சேவைகள்',
      gu: 'રોજિંદી ઇન્ટરનેટ અને જરૂરી સેવાઓ'
    },
    description: {
      en: 'Google Maps directions, booking cabs or autos, medicines, DigiLocker IDs, and reading pages.',
      kn: 'Google Maps ದಾರಿ, ಕ್ಯಾಬ್ ಅಥವಾ ಆಟೋ ಬುಕಿಂಗ್, ಔಷಧಿ ಮತ್ತು ದಿನಸಿ, DigiLocker ದಾಖಲೆಗಳು ಮತ್ತು ವೆಬ್ ಅನುವಾದ.',
      hi: 'Google Maps रास्ता, कैब/ऑटो बुक करना, दवाई-राशन मँगाना, DigiLocker आईडी और वेब पेज पढ़ना।',
      mr: 'Google Maps रस्ता, कॅब/रिक्षा बुक करणे, औषधे-किराणा मागवणे, DigiLocker कागदपत्रे आणि वेब भाषांतर.',
      bn: 'Google Maps রাস্তা দেখা, ক্যাব/অটো বুকিং, ওষুধ-মুদিখানা অর্ডার, DigiLocker আইডি এবং ওয়েব পেজ অনুবাদ।',
      ta: 'Google Maps வழி, கார்/ஆட்டோ முன்பதிவு, மருந்து/மளிகை ஆர்டர், DigiLocker அடையாள அட்டைகள் மற்றும் மொழிபெயர்ப்பு.',
      gu: 'Google Maps રસ્તો, કેબ/રિક્ષા બુકિંગ, દવા/કરિયાણું મંગાવવું, DigiLocker આઈડી અને વેબ અનુવાદ.'
    }
  },
  {
    id: 'upi-safety',
    legacyIds: ['cat-5', 'category-5', 'upi', 'scam-safety'],
    categoryNumber: 5,
    icon: '🛡️',
    lessonCount: 5,
    title: {
      en: 'Safe UPI & Scam Protection',
      kn: 'ಸುರಕ್ಷಿತ UPI ಮತ್ತು ವಂಚನೆ ತಡೆಗಟ್ಟುವಿಕೆ',
      hi: 'सुरक्षित UPI और धोखाधड़ी से बचाव',
      mr: 'सुरक्षित UPI आणि फसवणुकीपासून संरक्षण',
      bn: 'নিরাপদ UPI ও প্রতারণা থেকে সুরক্ষা',
      ta: 'பாதுகாப்பான UPI மற்றும் மோசடி தடுப்பு',
      gu: 'સુરક્ષિત UPI અને છેતરપિંડીથી બચાવ'
    },
    description: {
      en: 'Safe QR payments, checking bank balance, OTP & PIN rules, spotting fake SMS, and blocking spam.',
      kn: 'ಸುರಕ್ಷಿತ QR ಪಾವತಿ, ಬ್ಯಾಂಕ್ ಬ್ಯಾಲೆನ್ಸ್ ಪರೀಕ್ಷೆ, OTP/PIN ನಿಯಮಗಳು, ನಕಲಿ SMS ಗುರುತಿಸುವಿಕೆ ಮತ್ತು ಸ್ಪ್ಯಾಮ್ ಬ್ಲಾಕ್.',
      hi: 'सुरक्षित QR भुगतान, बैंक बैलेंस देखना, OTP व PIN के नियम, नकली SMS पहचानना और स्पैम कॉल ब्लॉक करना।',
      mr: 'सुरक्षित QR पेमेंट, बँक बॅलन्स तपासणे, OTP आणि PIN चे नियम, खोटे SMS ओळखणे आणि स्पैम कॉल ब्लॉक करणे.',
      bn: 'নিরাপদ QR পেমেন্ট, ব্যাংক ব্যালেন্স দেখা, OTP ও PIN নিয়ম, ভুয়া SMS চেনা এবং স্প্যাম কল ব্লক করা।',
      ta: 'பாதுகாப்பான QR கட்டணம், வங்கி இருப்பு பார்த்தல், OTP/PIN விதிகள், போலி SMS கண்டறிதல் மற்றும் ஸ்பேம் தடுப்பு.',
      gu: 'સુરક્ષિત QR ચુકવણી, બેંક બેલેન્સ તપાસવું, OTP/PIN ના નિયમો, નકલી SMS ઓળખવા અને સ્પામ કૉલ બ્લોક કરવા.'
    }
  }
];

export const COMM_SAFETY_LESSONS = [
  // =========================================================================
  // CATEGORY 3: WHATSAPP & FAMILY COMMUNICATION (8 LESSONS)
  // =========================================================================
  {
    id: 'whatsapp-calls',
    categoryId: 'whatsapp-comm',
    categoryNumber: 3,
    lessonOrder: 1,
    simulatorId: 'whatsapp-calls',
    icon: '📹',
    estimatedMinutes: 3,
    keywords: [
      'whatsapp', 'video call', 'audio call', 'voice call', 'call family', 'face call',
      'talk', 'daughter', 'son', 'phone call', 'video', 'ring', 'speaker', 'end call'
    ],
    title: {
      en: 'Making Audio & Video Calls on WhatsApp',
      kn: 'WhatsApp ನಲ್ಲಿ ಆಡಿಯೋ ಮತ್ತು ವೀಡಿಯೊ ಕರೆ ಮಾಡುವುದು',
      hi: 'WhatsApp पर ऑडियो और वीडियो कॉल करना',
      mr: 'WhatsApp वर ऑडिओ आणि व्हिडिओ कॉल करणे',
      bn: 'WhatsApp-এ অডিও ও ভিডিও কল করা',
      ta: 'WhatsApp-ல் ஆடியோ மற்றும் வீடியோ அழைப்பு செய்தல்',
      gu: 'WhatsApp પર ઑડિયો અને વીડિયો કૉલ કરવો'
    },
    summary: {
      en: 'See and talk to your loved ones over Wi-Fi or mobile data with one calm tap—no extra call charges.',
      kn: 'Wi-Fi ಅಥವಾ ಮೊಬೈಲ್ ಡೇಟಾ ಬಳಸಿ ಯಾವುದೇ ಹೆಚ್ಚುವರಿ ಕರೆ ಶುಲ್ಕವಿಲ್ಲದೆ ನಿಮ್ಮ ಪ್ರೀತಿಪಾತ್ರರನ್ನು ನೋಡಿ ಮಾತನಾಡಿ.',
      hi: 'Wi-Fi या मोबाइल डेटा से बिना किसी अतिरिक्त शुल्क के अपने अपनों को देखकर आराम से बात करें।',
      mr: 'Wi-Fi किंवा मोबाइल डेटावरून कोणतेही जादा शुल्क न लागता आपल्या प्रियजनांशी पाहून आणि बोलून संवाद साधा.',
      bn: 'Wi-Fi বা মোবাইল ডেটা ব্যবহার করে কোনো বাড়তি খরচ ছাড়াই আপনার প্রিয়জনদের দেখে কথা বলুন।',
      ta: 'கூடுதல் கட்டணம் இல்லாமல் Wi-Fi அல்லது மொபைல் டேட்டா மூலம் உங்கள் அன்புக்குரியவர்களைப் பார்த்துப் பேசுங்கள்.',
      gu: 'કોઈ વધારાના ચાર્જ વગર Wi-Fi કે મોબાઈલ ડેટાથી તમારા પરિવારજનોને જોઈને પ્રેમથી વાત કરો.'
    },
    steps: [
      {
        stepNumber: 1,
        badge: 'Chats',
        title: {
          en: 'Open your family member’s chat',
          kn: 'ನಿಮ್ಮ ಕುಟುಂಬದವರ ಚಾಟ್ ತೆರೆಯಿರಿ',
          hi: 'अपने परिवार के सदस्य की चैट खोलें',
          mr: 'तुमच्या कुटुंबातील सदस्याची चॅट उघडा',
          bn: 'আপনার পরিবারের সদস্যের চ্যাট খুলুন',
          ta: 'உங்கள் குடும்ப உறுப்பினரின் உரையாடலைத் திறக்கவும்',
          gu: 'તમારા પરિવારના સભ્યની ચૅટ ખોલો'
        },
        text: {
          en: 'Open [[WhatsApp]] and tap the person’s name inside [[Chats]]. Their message screen will open gently.',
          kn: '[[WhatsApp]] ತೆರೆದು [[Chats]] ಪಟ್ಟಿಯಲ್ಲಿ ಅವರ ಹೆಸರಿನ ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ. ಅವರ ಸಂದೇಶ ಪರದೆ ತೆರೆಯುತ್ತದೆ.',
          hi: '[[WhatsApp]] खोलें और [[Chats]] में जाकर उस व्यक्ति के नाम पर टैप करें। उनकी चैट स्क्रीन खुल जाएगी।',
          mr: '[[WhatsApp]] उघडा आणि [[Chats]] मधून त्या व्यक्तीच्या नावावर टॅप करा. त्यांची चॅट स्क्रीन उघडेल.',
          bn: '[[WhatsApp]] খুলে [[Chats]] তালিকা থেকে সেই মানুষটির নামে ট্যাপ করুন। তাঁর চ্যাট স্ক্রিন খুলে যাবে।',
          ta: '[[WhatsApp]] திறந்து [[Chats]] பகுதியில் உங்கள் உறவினர் பெயரைத் தட்டவும். அவர்களின் உரையாடல் திரை திறக்கும்.',
          gu: '[[WhatsApp]] ખોલો અને [[Chats]] માં તે વ્યક્તિના નામ પર ટૅપ કરો. તેમની ચૅટ સ્ક્રીન ખુલી જશે.'
        }
      },
      {
        stepNumber: 2,
        badge: 'Video Call',
        title: {
          en: 'Tap the Video or Phone icon at the top',
          kn: 'ಮೇಲಿರುವ Video ಅಥವಾ Phone ಐಕಾನ್ ಟ್ಯಾಪ್ ಮಾಡಿ',
          hi: 'ऊपर दिए Video या Phone आइकन पर टैप करें',
          mr: 'वरच्या बाजूच्या Video किंवा Phone चिन्हावर टॅप करा',
          bn: 'উপরে থাকা Video বা Phone আইকনে ট্যাপ করুন',
          ta: 'மேலே உள்ள Video அல்லது Phone ஐகானைத் தட்டவும்',
          gu: 'ઉપર આવેલા Video અથવા Phone આઇકન પર ટૅપ કરો'
        },
        text: {
          en: 'At the top-right corner, tap [[Video Call]] (camera icon) to see them, or [[Voice Call]] (phone icon) to only talk. It starts ringing right away.',
          kn: 'ಮೇಲೆ ಬಲಭಾಗದಲ್ಲಿ ಅವರನ್ನು ನೋಡಲು [[Video Call]] (ಕ್ಯಾಮೆರಾ) ಅಥವಾ ಮಾತನಾಡಲು [[Voice Call]] (ಫೋನ್) ಒತ್ತಿ. ತಕ್ಷಣ ರಿಂಗ್ ಆಗಲು ಶುರುವಾಗುತ್ತದೆ.',
          hi: 'ऊपर दाईं ओर देखकर बात करने के लिए [[Video Call]] (कैमरा) या सिर्फ आवाज़ के लिए [[Voice Call]] (फोन) दबाएँ। तुरंत घंटी बजने लगेगी।',
          mr: 'वर उजवीकडे पाहून बोलण्यासाठी [[Video Call]] (कॅमेरा) किंवा फक्त बोलण्यासाठी [[Voice Call]] (फोन) दाबा. लगेच रिंग वाजू लागेल.',
          bn: 'উপরে ডানদিকে দেখে কথা বলতে [[Video Call]] (ক্যামেরা) অথবা শুধু কথা বলতে [[Voice Call]] (ফোন) ট্যাপ করুন। সাথে সাথে রিং বাজবে।',
          ta: 'மேலே வலதுபுறம் பார்த்துப் பேச [[Video Call]] (கேமரா) அல்லது பேச மட்டும் [[Voice Call]] (தொலைபேசி) தட்டவும். உடனே ரிங் அடிக்கும்.',
          gu: 'ઉપર જમણી બાજુ જોઈને વાત કરવા [[Video Call]] (કૅમેરા) અથવા માત્ર અવાજ માટે [[Voice Call]] (ફોન) દબાવો. તરત રિંગ વાગવા લાગશે.'
        }
      },
      {
        stepNumber: 3,
        badge: 'Speaker',
        title: {
          en: 'Hold the phone comfortably and adjust sound',
          kn: 'ಫೋನ್ ಆರಾಮವಾಗಿ ಹಿಡಿದು ಧ್ವನಿ ಸರಿಪಡಿಸಿ',
          hi: 'फोन आराम से पकड़ें और आवाज़ सेट करें',
          mr: 'फोन आरामात धरा आणि आवाज सेट करा',
          bn: 'ফোনটি আরামদায়কভাবে ধরুন এবং শব্দ ঠিক করুন',
          ta: 'போனை வசதியாகப் பிடித்து ஒலியைச் சரி செய்யவும்',
          gu: 'ફોન આરામથી પકડો અને અવાજ સેટ કરો'
        },
        text: {
          en: 'When they answer, you will see and hear them. Tap [[Speaker]] if the voice sounds soft, or [[Mute]] if you need quiet for a moment.',
          kn: 'ಅವರು ಕರೆ ಸ್ವೀಕರಿಸಿದಾಗ ನಿಮಗೆ ಕಾಣಿಸುತ್ತಾರೆ. ಧ್ವನಿ ಕಡಿಮೆ ಎನಿಸಿದರೆ [[Speaker]] ಒತ್ತಿ, ಅಥವಾ ಸ್ವಲ್ಪ ಹೊತ್ತು ಮೌನ ಬೇಕಾದರೆ [[Mute]] ಒತ್ತಿ.',
          hi: 'उनके फोन उठाते ही वे स्क्रीन पर दिखेंगे। आवाज़ कम लगे तो [[Speaker]] दबाएँ, या कुछ देर चुप रहने के लिए [[Mute]] दबाएँ।',
          mr: 'त्यांनी कॉल उचलताच ते स्क्रीनवर दिसतील. आवाज कमी वाटल्यास [[Speaker]] दाबा, किंवा काही क्षण शांततेसाठी [[Mute]] दाबा.',
          bn: 'তাঁরা কল ধরলেই স্ক্রিনে দেখতে পাবেন। আওয়াজ কম মনে হলে [[Speaker]] ট্যাপ করুন, বা কিছুক্ষণ চুপ থাকতে [[Mute]] চাপুন।',
          ta: 'அவர்கள் அழைப்பை ஏற்றதும் திரையில் தெரிவார்கள். குரல் மெதுவாக இருந்தால் [[Speaker]] தட்டவும், சற்று அமைதியாக இருக்க [[Mute]] தட்டவும்.',
          gu: 'તેઓ કૉલ ઉપાડશે એટલે સ્ક્રીન પર દેખાશે. અવાજ ધીમો લાગે તો [[Speaker]] દબાવો, અથવા થોડી વાર શાંતિ માટે [[Mute]] દબાવો.'
        }
      },
      {
        stepNumber: 4,
        badge: 'End Call',
        title: {
          en: 'Tap the red button when finished',
          kn: 'ಮಾತು ಮುಗಿದ ಮೇಲೆ ಕೆಂಪು ಬಟನ್ ಒತ್ತಿ',
          hi: 'बात पूरी होने पर लाल बटन दबाएँ',
          mr: 'बोलणे झाल्यावर लाल बटण दाबा',
          bn: 'কথা শেষ হলে লাল বোতামটি চাপুন',
          ta: 'பேசி முடித்ததும் சிவப்பு பொத்தானை அழுத்தவும்',
          gu: 'વાત પૂરી થાય ત્યારે લાલ બટન દબાવો'
        },
        text: {
          en: 'When you finish talking, tap the big red [[End Call]] button at the bottom. The call closes safely and returns to your chat.',
          kn: 'ಮಾತು ಮುಗಿದ ನಂತರ ಕೆಳಗಿರುವ ದೊಡ್ಡ ಕೆಂಪು [[End Call]] ಬಟನ್ ಒತ್ತಿ. ಕರೆ ಸುರಕ್ಷಿತವಾಗಿ ಮುಗಿದು ಚಾಟ್ ಪರದೆಗೆ ಮರಳುತ್ತದೆ.',
          hi: 'बात खत्म होने पर नीचे बड़ा लाल [[End Call]] बटन दबाएँ। कॉल सुरक्षित रूप से बंद हो जाएगी और चैट वापस आ जाएगी।',
          mr: 'बोलणे पूर्ण झाल्यावर खालील मोठे लाल [[End Call]] बटण दाबा. कॉल सुरक्षितपणे बंद होईल आणि चॅट पुन्हा दिसेल.',
          bn: 'কথা বলা শেষ হলে নিচের বড় লাল [[End Call]] বোতামে ট্যাপ করুন। কল নিরাপদে কেটে চ্যাটে ফিরে আসবে।',
          ta: 'பேசி முடித்ததும் கீழே உள்ள பெரிய சிவப்பு [[End Call]] பொத்தானைத் தட்டவும். அழைப்பு பாதுகாப்பாக முடிந்து உரையாடலுக்குத் திரும்பும்.',
          gu: 'વાત પૂરી થાય એટલે નીચેનું મોટું લાલ [[End Call]] બટન દબાવો. કૉલ સુરક્ષિત રીતે બંધ થશે અને ચૅટ પાછી આવશે.'
        }
      }
    ],
    safetyTip: {
      en: 'Only accept [[Video Call]] requests from people saved in your contacts. If an unknown number calls on video, simply tap [[Decline]].',
      kn: 'ನಿಮ್ಮ ಕಾಂಟ್ಯಾಕ್ಟ್‌ನಲ್ಲಿರುವವರಿಂದ ಮಾತ್ರ [[Video Call]] ಸ್ವೀಕರಿಸಿ. ಅಪರಿಚಿತ ಸಂಖ್ಯೆಯಿಂದ ವೀಡಿಯೊ ಕರೆ ಬಂದರೆ [[Decline]] ಒತ್ತಿ.',
      hi: 'सिर्फ अपने परिचितों की ही [[Video Call]] उठाएँ। किसी अनजान नंबर से वीडियो कॉल आए तो आराम से [[Decline]] दबा दें।',
      mr: 'फक्त तुमच्या ओळखीच्या लोकांचेच [[Video Call]] उचला. अनोळखी नंबरवरून व्हिडिओ कॉल आल्यास [[Decline]] दाबून कट करा.',
      bn: 'শুধুমাত্র আপনার পরিচিতদের [[Video Call]] ধরুন। অজানা নম্বর থেকে ভিডিও কল এলে নিশ্চিন্তে [[Decline]] চাপুন।',
      ta: 'உங்களுக்குத் தெரிந்தவர்களின் [[Video Call]] அழைப்புகளை மட்டுமே ஏற்கவும். தெரியாத எண்ணில் இருந்து வந்தால் [[Decline]] தட்டவும்.',
      gu: 'ફક્ત તમારા પરિચિત લોકોના જ [[Video Call]] ઉપાડો. કોઈ અજાણ્યા નંબર પરથી વીડિયો કૉલ આવે તો [[Decline]] દબાવી દો.'
    },
    printableTakeaway: {
      en: 'Open chat → Tap [[Video Call]] or [[Voice Call]] at top → Tap red [[End Call]] to finish.',
      kn: 'ಚಾಟ್ ತೆರೆಯಿರಿ → ಮೇಲೆ [[Video Call]] ಅಥವಾ [[Voice Call]] ಒತ್ತಿ → ಮುಗಿಸಲು ಕೆಂಪು [[End Call]] ಒತ್ತಿ.',
      hi: 'चैट खोलें → ऊपर [[Video Call]] या [[Voice Call]] दबाएँ → बंद करने के लिए लाल [[End Call]] दबाएँ।',
      mr: 'चॅट उघडा → वर [[Video Call]] किंवा [[Voice Call]] दाबा → संपवण्यासाठी लाल [[End Call]] दाबा.',
      bn: 'চ্যাট খুলুন → উপরে [[Video Call]] বা [[Voice Call]] ট্যাপ করুন → শেষ করতে লাল [[End Call]] চাপুন।',
      ta: 'உரையாடலைத் திறக்கவும் → மேலே [[Video Call]] அல்லது [[Voice Call]] தட்டவும் → முடிக்க சிவப்பு [[End Call]] தட்டவும்.',
      gu: 'ચૅટ ખોલો → ઉપર [[Video Call]] કે [[Voice Call]] દબાવો → પૂરું કરવા લાલ [[End Call]] દબાવો.'
    }
  },

  {
    id: 'whatsapp-voice-notes',
    categoryId: 'whatsapp-comm',
    categoryNumber: 3,
    lessonOrder: 2,
    simulatorId: 'whatsapp-voice-notes',
    icon: '🎤',
    estimatedMinutes: 3,
    keywords: [
      'voice note', 'voice message', 'audio message', 'mic', 'microphone', 'record',
      'speak', 'no typing', 'whatsapp voice', 'send audio'
    ],
    title: {
      en: 'Sending Voice Notes Without Typing',
      kn: 'ಟೈಪ್ ಮಾಡದೆ ಧ್ವನಿ ಸಂದೇಶ (Voice Note) ಕಳುಹಿಸುವುದು',
      hi: 'बिना टाइप किए वॉइस नोट (आवाज़ का संदेश) भेजना',
      mr: 'टाईप न करता व्हॉइस नोट (आवाजाचा मेसेज) पाठवणे',
      bn: 'টাইপ না করে ভয়েস নোট (কথার মেসেজ) পাঠানো',
      ta: 'தட்டச்சு செய்யாமல் குரல் செய்தி (Voice Note) அனுப்புதல்',
      gu: 'ટાઈપ કર્યા વગર વૉઇસ નોટ (અવાજનો સંદેશ) મોકલવી'
    },
    summary: {
      en: 'When typing feels slow or tiresome, simply speak your message in your own voice and send it in seconds.',
      kn: 'ಟೈಪ್ ಮಾಡುವುದು ಕಷ್ಟ ಎನಿಸಿದಾಗ, ನಿಮ್ಮದೇ ಧ್ವನಿಯಲ್ಲಿ ಮಾತನಾಡಿ ಸುಲಭವಾಗಿ ಸಂದೇಶ ಕಳುಹಿಸಿ.',
      hi: 'जब टाइप करना मुश्किल लगे, तो अपनी ही आवाज़ में बोलकर कुछ सेकंड में संदेश भेजें।',
      mr: 'टाईप करणे अवघड वाटल्यास, तुमच्या स्वतःच्या आवाजात बोलून काही सेकंदात मेसेज पाठवा.',
      bn: 'টাইপ করতে কষ্ট হলে আপনার নিজের গলায় কথা বলে কয়েক সেকেন্ডেই মেসেজ পাঠিয়ে দিন।',
      ta: 'தட்டச்சு செய்ய சிரமமாக இருந்தால், உங்கள் குரலிலேயே பேசி நொடிகளில் செய்தி அனுப்புங்கள்.',
      gu: 'ટાઈપ કરવું અઘરું લાગે ત્યારે તમારા જ અવાજમાં બોલીને થોડી જ સેકન્ડમાં સંદેશ મોકલો.'
    },
    steps: [
      {
        stepNumber: 1,
        badge: 'Microphone',
        title: {
          en: 'Find the green Microphone button',
          kn: 'ಹಸಿರು ಬಣ್ಣದ Microphone ಬಟನ್ ನೋಡಿ',
          hi: 'हरे रंग का Microphone बटन देखें',
          mr: 'हिरव्या रंगाचे Microphone बटण पहा',
          bn: 'সবুজ রঙের Microphone বোতামটি খুঁজুন',
          ta: 'பச்சை நிற Microphone பொத்தானைக் கண்டறியவும்',
          gu: 'લીલા રંગનું Microphone બટન જુઓ'
        },
        text: {
          en: 'Open a chat and look at the bottom-right corner next to the typing box. You will see a round green [[Microphone]] icon.',
          kn: 'ಚಾಟ್ ತೆರೆದು ಕೆಳಗೆ ಬಲಭಾಗದಲ್ಲಿ ಟೈಪ್ ಮಾಡುವ ಜಾಗದ ಪಕ್ಕ ನೋಡಿ. ಅಲ್ಲಿ ದುಂಡಾದ ಹಸಿರು [[Microphone]] ಚಿಹ್ನೆ ಕಾಣಿಸುತ್ತದೆ.',
          hi: 'चैट खोलें और नीचे दाईं ओर लिखने वाले बॉक्स के पास देखें। वहाँ गोल हरा [[Microphone]] आइकन दिखेगा।',
          mr: 'चॅट उघडा आणि खाली उजवीकडे लिहिण्याच्या जागेजवळ पहा. तिथे गोल हिरवे [[Microphone]] चिन्ह दिसेल.',
          bn: 'চ্যাট খুলে নিচে ডানদিকে লেখার ঘরের পাশে দেখুন। সেখানে গোল সবুজ [[Microphone]] আইকন দেখতে পাবেন।',
          ta: 'உரையாடலைத் திறந்து கீழே வலதுபுறம் தட்டச்சு செய்யும் இடத்திற்கு அருகில் பாருங்கள். வட்டமான பச்சை [[Microphone]] சின்னம் இருக்கும்.',
          gu: 'ચૅટ ખોલો અને નીચે જમણી બાજુએ લખવાના બૉક્સ પાસે જુઓ. ત્યાં ગોળ લીલો [[Microphone]] આઇકન દેખાશે.'
        }
      },
      {
        stepNumber: 2,
        badge: 'Record',
        title: {
          en: 'Hold and speak slowly',
          kn: 'ಒತ್ತಿ ಹಿಡಿದು ನಿಧಾನವಾಗಿ ಮಾತನಾಡಿ',
          hi: 'दबाकर रखें और धीरे-धीरे बोलें',
          mr: 'दाबून ठेवा आणि सावकाश बोला',
          bn: 'চেপে ধরে ধীরে ধীরে কথা বলুন',
          ta: 'அழுத்திப் பிடித்து மெதுவாகப் பேசுங்கள்',
          gu: 'દબાવી રાખો અને ધીમેથી બોલો'
        },
        text: {
          en: 'Press and hold [[Microphone]] (or slide up to lock hands-free). A small timer starts counting—speak clearly near your phone.',
          kn: '[[Microphone]] ಒತ್ತಿ ಹಿಡಿಯಿರಿ (ಅಥವಾ ಕೈಯಲ್ಲಿ ಹಿಡಿಯದೆ ಮಾತನಾಡಲು ಮೇಲಕ್ಕೆ ಸರಿಸಿ). ಸಮಯದ ಸಂಖ್ಯೆ ಓಡಲು ಶುರುವಾದಾಗ ಸ್ಪಷ್ಟವಾಗಿ ಮಾತನಾಡಿ.',
          hi: '[[Microphone]] को दबाकर रखें (या बिना पकड़े बोलने के लिए ऊपर स्लाइड करें)। टाइमर चलने लगेगा—फोन के पास साफ आवाज़ में बोलें।',
          mr: '[[Microphone]] दाबून ठेवा (किंवा हात मोकळा ठेवण्यासाठी वर सरकवा). टायमर सुरू होईल—फोनजवळ स्पष्ट बोला.',
          bn: '[[Microphone]] চেপে ধরে রাখুন (অথবা হাত ছাড়া বলতে উপরে স্লাইড করুন)। টাইমার চলতে শুরু করলে ফোনের কাছে স্পষ্ট করে বলুন।',
          ta: '[[Microphone]]-ஐ அழுத்திப் பிடிக்கவும் (அல்லது கை வலிக்காமல் இருக்க மேலே தள்ளவும்). நேரம் ஓடத் தொடங்கும்—தெளிவாகப் பேசுங்கள்.',
          gu: '[[Microphone]] દબાવી રાખો (અથવા હાથ વગર બોલવા ઉપર સ્લાઈડ કરો). ટાઈમર શરૂ થશે—ફોન પાસે સ્પષ્ટ બોલો.'
        }
      },
      {
        stepNumber: 3,
        badge: 'Send',
        title: {
          en: 'Release or tap Send to deliver it',
          kn: 'ಕಳುಹಿಸಲು ಬೆರಳು ಬಿಡಿ ಅಥವಾ Send ಒತ್ತಿ',
          hi: 'भेजने के लिए उँगली छोड़ें या Send दबाएँ',
          mr: 'पाठवण्यासाठी बोट सोडा किंवा Send दाबा',
          bn: 'পাঠাতে আঙুল ছাড়ুন বা Send ট্যাপ করুন',
          ta: 'அனுப்ப விரலை எடுக்கவும் அல்லது Send தட்டவும்',
          gu: 'મોકલવા માટે આંગળી છોડો અથવા Send દબાવો'
        },
        text: {
          en: 'Lift your finger (or tap [[Send]] if locked) when you finish speaking. Your voice note appears in the chat with a [[Play]] button so you can listen too.',
          kn: 'ಮಾತು ಮುಗಿದ ಮೇಲೆ ಬೆರಳು ಬಿಡಿ (ಲಾಕ್ ಮಾಡಿದ್ದರೆ [[Send]] ಒತ್ತಿ). ನಿಮ್ಮ ಧ್ವನಿ ಸಂದೇಶ [[Play]] ಬಟನ್ ಜೊತೆ ಚಾಟ್‌ನಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.',
          hi: 'बोलने के बाद उँगली छोड़ दें (लॉक किया हो तो [[Send]] दबाएँ)। आपका वॉइस नोट चैट में [[Play]] बटन के साथ आ जाएगा।',
          mr: 'बोलून झाल्यावर बोट सोडा (लॉक केले असल्यास [[Send]] दाबा). तुमचा मेसेज चॅटमध्ये [[Play]] बटणासह दिसेल.',
          bn: 'বলা শেষ হলে আঙুল ছেড়ে দিন (লক করা থাকলে [[Send]] চাপুন)। আপনার ভয়েস নোট [[Play]] বোতামসহ চ্যাটে চলে আসবে।',
          ta: 'பேசி முடித்ததும் விரலை எடுக்கவும் (லாக் செய்திருந்தால் [[Send]] தட்டவும்). உங்கள் குரல் செய்தி [[Play]] பொத்தானுடன் திரையில் தோன்றும்.',
          gu: 'બોલવાનું પૂરું થાય એટલે આંગળી છોડી દો (લૉક કર્યું હોય તો [[Send]] દબાવો). તમારી વૉઇસ નોટ [[Play]] બટન સાથે ચૅટમાં આવી જશે.'
        }
      }
    ],
    safetyTip: {
      en: 'Changed your mind while recording? Simply slide left toward the [[Trash]] icon to cancel without sending.',
      kn: 'ರೆಕಾರ್ಡ್ ಮಾಡುವಾಗ ಬೇಡ ಎನಿಸಿದರೆ, ಎಡಕ್ಕೆ [[Trash]] ಐಕಾನ್ ಕಡೆಗೆ ಸರಿಸಿ—ಸಂದೇಶ ಕಳುಹಿಸದೆ ರದ್ದಾಗುತ್ತದೆ.',
      hi: 'रिकॉर्ड करते समय मन बदल जाए तो बाईं ओर [[Trash]] आइकन की तरफ सरका दें—मैसेज बिना भेजे रद्द हो जाएगा।',
      mr: 'रेकॉर्ड करताना विचार बदलल्यास डावीकडे [[Trash]] चिन्हाकडे सरकवा—मेसेज न पाठवता रद्द होईल.',
      bn: 'রেকর্ড করার সময় মন বদলালে বামদিকে [[Trash]] আইকনের দিকে সরিয়ে দিন—মেসেজ না পাঠিয়েই বাতিল হবে।',
      ta: 'பதிவு செய்யும்போது வேண்டாம் எனத் தோன்றினால், இடதுபுறம் [[Trash]] சின்னத்திற்குத் தள்ளினால் அனுப்பாமல் ரத்தாகிவிடும்.',
      gu: 'રેકોર્ડ કરતી વખતે વિચાર બદલાય તો ડાબી બાજુ [[Trash]] આઇકન તરફ ખસેડો—સંદેશ મોકલ્યા વગર રદ થઈ જશે.'
    },
    printableTakeaway: {
      en: 'Open chat → Hold green [[Microphone]] → Speak → Release or tap [[Send]].',
      kn: 'ಚಾಟ್ ತೆರೆಯಿರಿ → ಹಸಿರು [[Microphone]] ಒತ್ತಿ ಹಿಡಿಯಿರಿ → ಮಾತನಾಡಿ → ಬೆರಳು ಬಿಡಿ ಅಥವಾ [[Send]] ಒತ್ತಿ.',
      hi: 'चैट खोलें → हरा [[Microphone]] दबाकर रखें → बोलें → छोड़ें या [[Send]] दबाएँ।',
      mr: 'चॅट उघडा → हिरवे [[Microphone]] दाबून धरा → बोला → सोडा किंवा [[Send]] दाबा.',
      bn: 'চ্যাট খুলুন → সবুজ [[Microphone]] চেপে ধরুন → বলুন → ছাড়ুন বা [[Send]] চাপুন।',
      ta: 'உரையாடலைத் திறக்கவும் → பச்சை [[Microphone]]-ஐ அழுத்திப் பிடிக்கவும் → பேசுங்கள் → எடுக்கவும் அல்லது [[Send]] தட்டவும்.',
      gu: 'ચૅટ ખોલો → લીલું [[Microphone]] દબાવી રાખો → બોલો → છોડો અથવા [[Send]] દબાવો.'
    }
  },

  {
    id: 'whatsapp-photos-location',
    categoryId: 'whatsapp-comm',
    categoryNumber: 3,
    lessonOrder: 3,
    simulatorId: 'whatsapp-photos-location',
    icon: '📍',
    estimatedMinutes: 4,
    keywords: [
      'photo', 'picture', 'gallery', 'location', 'live location', 'share location',
      'paperclip', 'attach', 'send photo', 'where am i', 'map whatsapp'
    ],
    title: {
      en: 'Sharing Photos & Live Location on WhatsApp',
      kn: 'WhatsApp ನಲ್ಲಿ ಫೋಟೋಗಳು ಮತ್ತು ಲೈವ್ ಲೊಕೇಶನ್ ಹಂಚಿಕೊಳ್ಳುವುದು',
      hi: 'WhatsApp पर फोटो और लाइव लोकेशन भेजना',
      mr: 'WhatsApp वर फोटो आणि लाइव्ह लोकेशन शेअर करणे',
      bn: 'WhatsApp-এ ছবি ও লাইভ লোকেশন শেয়ার করা',
      ta: 'WhatsApp-ல் புகைப்படம் மற்றும் நேரலை இருப்பிடம் (Location) பகிர்தல்',
      gu: 'WhatsApp પર ફોટા અને લાઇવ લોકેશન શેર કરવું'
    },
    summary: {
      en: 'Send happy family photos from your Gallery or share where you are safely so family can pick you up easily.',
      kn: 'ನಿಮ್ಮ ಗ್ಯಾಲರಿಯಿಂದ ಕುಟುಂಬದ ಫೋಟೋಗಳನ್ನು ಕಳುಹಿಸಿ ಅಥವಾ ಕುಟುಂಬದವರು ನಿಮ್ಮನ್ನು ಸುಲಭವಾಗಿ ಹುಡುಕಲು ನಿಮ್ಮ ಸ್ಥಳವನ್ನು ಹಂಚಿಕೊಳ್ಳಿ.',
      hi: 'अपनी गैलरी से परिवार की तस्वीरें भेजें या परिवार को सही जगह बताने के लिए सुरक्षित तरीके से अपनी लोकेशन भेजें।',
      mr: 'तुमच्या गॅलरीतील फोटो पाठवा किंवा कुटुंबीयांना तुमचा पत्ता सहज सापडावा म्हणून तुमचे लोकेशन शेअर करा.',
      bn: 'আপনার গ্যালারি থেকে প্রিয়জনের ছবি পাঠান অথবা পরিবারের লোকজন যাতে আপনাকে সহজে খুঁজে পায় তাই লোকেশন শেয়ার করুন।',
      ta: 'உங்கள் கேலரியில் உள்ள புகைப்படங்களை அனுப்புங்கள் அல்லது குடும்பத்தினர் உங்களை எளிதில் கண்டறிய உங்கள் இடத்தைப் பகிருங்கள்.',
      gu: 'તમારી ગૅલેરીમાંથી ફોટા મોકલો અથવા પરિવાર તમને સહેલાઈથી શોધી શકે તે માટે તમારું લોકેશન શેર કરો.'
    },
    steps: [
      {
        stepNumber: 1,
        badge: 'Attach',
        title: {
          en: 'Tap the Paperclip icon in the chat bar',
          kn: 'ಚಾಟ್ ಪಟ್ಟಿಯಲ್ಲಿರುವ ಪೇಪರ್‌ಕ್ಲಿಪ್ (Attach) ಐಕಾನ್ ಒತ್ತಿ',
          hi: 'चैट बॉक्स में पेपरक्लिप (Attach) आइकन दबाएँ',
          mr: 'चॅट बॉक्समधील पेपरक्लिप (Attach) चिन्हावर टॅप करा',
          bn: 'চ্যাট বক্সের পেপারক্লিপ (Attach) আইকনে ট্যাপ করুন',
          ta: 'உரையாடல் பெட்டியில் உள்ள பேப்பர்கிளிப் (Attach) சின்னத்தைத் தட்டவும்',
          gu: 'ચૅટ બૉક્સમાં પેપરક્લિપ (Attach) આઇકન દબાવો'
        },
        text: {
          en: 'Open your family member’s chat and tap the [[Attach]] (paperclip) icon next to the camera. A menu of sharing options opens calmly.',
          kn: 'ನಿಮ್ಮ ಕುಟುಂಬದವರ ಚಾಟ್ ತೆರೆದು ಕ್ಯಾಮೆರಾ ಪಕ್ಕದ [[Attach]] (ಪೇಪರ್‌ಕ್ಲಿಪ್) ಒತ್ತಿ. ಹಂಚಿಕೊಳ್ಳುವ ಆಯ್ಕೆಗಳ ಮೆನು ತೆರೆಯುತ್ತದೆ.',
          hi: 'चैट खोलकर कैमरे के पास बने [[Attach]] (पेपरक्लिप) आइकन पर टैप करें। इससे फोटो और लोकेशन भेजने का मेनू खुल जाएगा।',
          mr: 'चॅट उघडून कॅमेऱ्याजवळील [[Attach]] (पेपरक्लिप) चिन्हावर टॅप करा. शेअर करण्याचे पर्याय दिसतील.',
          bn: 'চ্যাট খুলে ক্যামেরার পাশে [[Attach]] (পেপারক্লিপ) আইকনে ট্যাপ করুন। ছবি ও লোকেশন পাঠানোর মেনু খুলে যাবে।',
          ta: 'உரையாடலைத் திறந்து கேமரா அருகே உள்ள [[Attach]] (பேப்பர்கிளிப்) சின்னத்தைத் தட்டவும். பகிரும் விருப்பங்கள் திறக்கும்.',
          gu: 'ચૅટ ખોલીને કૅમેરા પાસે આવેલા [[Attach]] (પેપરક્લિપ) આઇકન પર ટૅપ કરો. શેર કરવાના વિકલ્પો ખુલી જશે.'
        }
      },
      {
        stepNumber: 2,
        badge: 'Gallery',
        title: {
          en: 'Choose Gallery to send a photo',
          kn: 'ಫೋಟೋ ಕಳುಹಿಸಲು Gallery ಆಯ್ಕೆಮಾಡಿ',
          hi: 'फोटो भेजने के लिए Gallery चुनें',
          mr: 'फोटो पाठवण्यासाठी Gallery निवडा',
          bn: 'ছবি পাঠাতে Gallery বেছে নিন',
          ta: 'புகைப்படம் அனுப்ப Gallery-ஐத் தேர்ந்தெடுக்கவும்',
          gu: 'ફોટો મોકલવા Gallery પસંદ કરો'
        },
        text: {
          en: 'To share a picture, tap [[Gallery]], tap the photo you like, and press the green [[Send]] button. The photo appears right inside the chat.',
          kn: 'ಫೋಟೋ ಕಳುಹಿಸಲು [[Gallery]] ಒತ್ತಿ, ನಿಮಗೆ ಬೇಕಾದ ಫೋಟೋ ಆರಿಸಿ, ನಂತರ ಹಸಿರು [[Send]] ಬಟನ್ ಒತ್ತಿ. ಫೋಟೋ ತಕ್ಷಣ ಚಾಟ್‌ನಲ್ಲಿ ಹೋಗುತ್ತದೆ.',
          hi: 'तस्वीर भेजने के लिए [[Gallery]] पर टैप करें, अपनी पसंद की फोटो चुनें और हरा [[Send]] बटन दबाएँ। फोटो तुरंत चैट में चली जाएगी।',
          mr: 'फोटो पाठवण्यासाठी [[Gallery]] वर टॅप करा, आवडलेला फोटो निवडा आणि हिरवे [[Send]] बटण दाबा. फोटो चॅटमध्ये जाईल.',
          bn: 'ছবি পাঠাতে [[Gallery]] ট্যাপ করুন, পছন্দের ছবি বেছে সবুজ [[Send]] বোতাম চাপুন। ছবিটি সাথে সাথে চ্যাটে চলে যাবে।',
          ta: 'புகைப்படம் அனுப்ப [[Gallery]] தட்டி, விருப்பமான படத்தைத் தேர்வுசெய்து பச்சை [[Send]] பொத்தானை அழுத்தவும்.',
          gu: 'ફોટો મોકલવા [[Gallery]] ટૅપ કરો, પસંદગીનો ફોટો ચૂંટો અને લીલું [[Send]] બટન દબાવો. ફોટો ચૅટમાં પહોંચી જશે.'
        }
      },
      {
        stepNumber: 3,
        badge: 'Location',
        title: {
          en: 'Or choose Location to share where you are',
          kn: 'ಅಥವಾ ನೀವಿರುವ ಜಾಗ ತಿಳಿಸಲು Location ಆಯ್ಕೆಮಾಡಿ',
          hi: 'या अपनी जगह बताने के लिए Location चुनें',
          mr: 'किंवा तुम्ही कुठे आहात हे सांगण्यासाठी Location निवडा',
          bn: 'অথবা আপনি কোথায় আছেন জানাতে Location বেছে নিন',
          ta: 'அல்லது நீங்கள் இருக்கும் இடத்தைப் பகிர Location-ஐத் தேர்ந்தெடுக்கவும்',
          gu: 'અથવા તમે ક્યાં છો તે જણાવવા Location પસંદ કરો'
        },
        text: {
          en: 'Tap [[Location]] from the menu, then tap [[Share live location]] and choose [[15 minutes]] or [[1 hour]] followed by [[Send]]. Your family can see your path safely.',
          kn: 'ಮೆನುವಿನಲ್ಲಿ [[Location]] ಒತ್ತಿ, ನಂತರ [[Share live location]] ಆರಿಸಿ [[15 minutes]] ಅಥವಾ [[1 hour]] ಆಯ್ಕೆಮಾಡಿ [[Send]] ಒತ್ತಿ.',
          hi: 'मेनू में [[Location]] दबाएँ, फिर [[Share live location]] चुनें और [[15 minutes]] या [[1 hour]] चुनकर [[Send]] दबा दें।',
          mr: 'मेनूमधून [[Location]] दाबा, नंतर [[Share live location]] निवडून [[15 minutes]] किंवा [[1 hour]] निवडा आणि [[Send]] दाबा.',
          bn: 'মেনু থেকে [[Location]] ট্যাপ করুন, তারপর [[Share live location]] বেছে [[15 minutes]] বা [[1 hour]] দিয়ে [[Send]] চাপুন।',
          ta: 'மெனுவில் [[Location]] தட்டி, [[Share live location]] என்பதைத் தேர்ந்தெடுத்து [[15 minutes]] அல்லது [[1 hour]] கொடுத்து [[Send]] அழுத்தவும்.',
          gu: 'મેનુમાંથી [[Location]] દબાવો, પછી [[Share live location]] પસંદ કરી [[15 minutes]] કે [[1 hour]] ચૂંટી [[Send]] દબાવો.'
        }
      }
    ],
    safetyTip: {
      en: 'Share [[Share live location]] only with trusted family members, and you can tap [[Stop sharing]] anytime once you reach home.',
      kn: '[[Share live location]] ಅನ್ನು ನಂಬಿಕಸ್ತ ಕುಟುಂಬದವರಿಗೆ ಮಾತ್ರ ಕಳುಹಿಸಿ. ಮನೆ ತಲುಪಿದ ಮೇಲೆ ಯಾವಾಗ ಬೇಕಾದರೂ [[Stop sharing]] ಒತ್ತಬಹುದು.',
      hi: '[[Share live location]] सिर्फ भरोसेमंद परिवार वालों के साथ ही साझा करें। घर पहुँचने पर कभी भी [[Stop sharing]] दबा सकते हैं।',
      mr: '[[Share live location]] फक्त विश्वासू कुटुंबीयांनाच पाठवा. घरी पोहोचल्यावर कधीही [[Stop sharing]] दाबून ते बंद करता येते.',
      bn: '[[Share live location]] শুধু বিশ্বাসী পরিবারের মানুষদেরই পাঠান। বাড়ি পৌঁছে যেকোনো সময় [[Stop sharing]] চাপতে পারবেন।',
      ta: '[[Share live location]]-ஐ நம்பகமான குடும்பத்தினருடன் மட்டுமே பகிருங்கள். வீடு சேர்ந்ததும் [[Stop sharing]] தட்டலாம்.',
      gu: '[[Share live location]] ફક્ત વિશ્વાસુ પરિવારજનોને જ મોકલો. ઘરે પહોંચ્યા પછી ગમે ત્યારે [[Stop sharing]] દબાવી શકો છો.'
    },
    printableTakeaway: {
      en: 'Tap [[Attach]] (paperclip) → [[Gallery]] for photos or [[Location]] → [[Share live location]] → [[Send]].',
      kn: '[[Attach]] (ಪೇಪರ್‌ಕ್ಲಿಪ್) ಒತ್ತಿ → ಫೋಟೋಗೆ [[Gallery]] ಅಥವಾ ಸ್ಥಳಕ್ಕೆ [[Location]] → [[Share live location]] → [[Send]].',
      hi: '[[Attach]] (पेपरक्लिप) दबाएँ → फोटो के लिए [[Gallery]] या जगह के लिए [[Location]] → [[Share live location]] → [[Send]].',
      mr: '[[Attach]] (पेपरक्लिप) दाबा → फोटोसाठी [[Gallery]] किंवा पत्त्यासाठी [[Location]] → [[Share live location]] → [[Send]].',
      bn: '[[Attach]] (পেপারক্লিপ) ট্যাপ করুন → ছবির জন্য [[Gallery]] বা অবস্থানের জন্য [[Location]] → [[Share live location]] → [[Send]].',
      ta: '[[Attach]] (பேப்பர்கிளிப்) தட்டவும் → படத்திற்கு [[Gallery]] அல்லது இடத்திற்கு [[Location]] → [[Share live location]] → [[Send]].',
      gu: '[[Attach]] (પેપરક્લિપ) દબાવો → ફોટા માટે [[Gallery]] કે જગ્યા માટે [[Location]] → [[Share live location]] → [[Send]].'
    }
  },

  {
    id: 'whatsapp-delete-message',
    categoryId: 'whatsapp-comm',
    categoryNumber: 3,
    lessonOrder: 4,
    simulatorId: 'whatsapp-delete-message',
    icon: '🗑️',
    estimatedMinutes: 3,
    keywords: [
      'delete message', 'wrong message', 'delete for everyone', 'unsend', 'mistake',
      'sent by mistake', 'remove message', 'undo whatsapp', 'trash'
    ],
    title: {
      en: 'Deleting a Message Sent by Mistake',
      kn: 'ತಪ್ಪಾಗಿ ಕಳುಹಿಸಿದ ಸಂದೇಶವನ್ನು ಅಳಿಸುವುದು (Delete for Everyone)',
      hi: 'गलती से भेजा गया मैसेज हटाना (Delete for Everyone)',
      mr: 'चुकून पाठवलेला मेसेज डिलीट करणे (Delete for Everyone)',
      bn: 'ভুল করে পাঠানো মেসেজ মুছে ফেলা (Delete for Everyone)',
      ta: 'தவறுதலாக அனுப்பிய செய்தியை நீக்குதல் (Delete for Everyone)',
      gu: 'ભૂલથી મોકલાયેલો મેસેજ ડિલીટ કરવો (Delete for Everyone)'
    },
    summary: {
      en: 'Do not worry if you sent a message or photo to the wrong chat—you can cleanly remove it from everyone’s screen.',
      kn: 'ತಪ್ಪಾಗಿ ಬೇರೆ ಚಾಟ್‌ಗೆ ಸಂದೇಶ ಅಥವಾ ಫೋಟೋ ಕಳುಹಿಸಿದರೆ ಚಿಂತಿಸಬೇಡಿ—ಎಲ್ಲರ ಪರದೆಯಿಂದಲೂ ಅದನ್ನು ಸುಲಭವಾಗಿ ಅಳಿಸಬಹುದು.',
      hi: 'अगर गलती से किसी गलत चैट में मैसेज या फोटो चला जाए तो घबराएँ नहीं—आप उसे सबके फोन से हटा सकते हैं।',
      mr: 'जर चुकून चुकीच्या चॅटमध्ये मेसेज किंवा फोटो गेला तर काळजी करू नका—तुम्ही तो सर्वांच्या फोनमधून काढू शकता.',
      bn: 'ভুল করে অন্য চ্যাটে মেসেজ বা ছবি চলে গেলে চিন্তা করবেন না—সবার স্ক্রিন থেকেই সেটি মুছে ফেলা যায়।',
      ta: 'தவறான உரையாடலுக்கு செய்தி அல்லது படம் அனுப்பிவிட்டால் கவலைப்படாதீர்கள்—அனைவரின் திரையிலிருந்தும் நீக்கலாம்.',
      gu: 'ભૂલથી ખોટી ચૅટમાં મેસેજ કે ફોટો જતો રહ્યો હોય તો ચિંતા ન કરો—તમે તેને બધાના ફોનમાંથી હટાવી શકો છો.'
    },
    steps: [
      {
        stepNumber: 1,
        badge: 'Select',
        title: {
          en: 'Press and hold the wrong message',
          kn: 'ತಪ್ಪಾದ ಸಂದೇಶದ ಮೇಲೆ ಒತ್ತಿ ಹಿಡಿಯಿರಿ',
          hi: 'गलत मैसेज को दबाकर रखें',
          mr: 'चुकलेला मेसेज बोटाने दाबून धरा',
          bn: 'ভুল মেসেজটি আঙুল দিয়ে চেপে ধরুন',
          ta: 'தவறான செய்தியை விரலால் அழுத்திப் பிடிக்கவும்',
          gu: 'ખોટા મેસેજ પર આંગળી દબાવી રાખો'
        },
        text: {
          en: 'Touch and hold the message you want to remove until it turns blue-tinted and a toolbar appears at the top.',
          kn: 'ನೀವು ಅಳಿಸಬೇಕಾದ ಸಂದೇಶದ ಮೇಲೆ 1-2 ಸೆಕೆಂಡ್ ಒತ್ತಿ ಹಿಡಿಯಿರಿ. ಅದು ಹೈಲೈಟ್ ಆಗಿ ಮೇಲೆ ಟೂಲ್‌ಬಾರ್ ಕಾಣಿಸುತ್ತದೆ.',
          hi: 'जिस मैसेज को हटाना है उसे 1-2 सेकंड दबाकर रखें। वह हल्का नीला हो जाएगा और ऊपर बटन दिखने लगेंगे।',
          mr: 'जो मेसेज काढायचा आहे त्यावर 1-2 सेकंद दाबून धरा. तो निवडला जाईल आणि वर बटणे दिसतील.',
          bn: 'যে মেসেজটি মুছতে চান সেটির ওপর ১-২ সেকেন্ড চেপে ধরুন। সেটি হাইলাইট হবে এবং উপরে চিহ্ন দেখা যাবে।',
          ta: 'நீக்க வேண்டிய செய்தியை 1-2 வினாடிகள் அழுத்திப் பிடிக்கவும். அது தேர்வு செய்யப்பட்டு மேலே குறியீடுகள் தோன்றும்.',
          gu: 'જે મેસેજ હટાવવો હોય તેના પર 1-2 સેકન્ડ દબાવી રાખો. તે પસંદ થઈ જશે અને ઉપર આઇકન દેખાશે.'
        }
      },
      {
        stepNumber: 2,
        badge: 'Delete',
        title: {
          en: 'Tap the Trash / Delete icon at the top',
          kn: 'ಮೇಲಿರುವ Trash (ಡಸ್ಟ್‌ಬಿನ್) ಐಕಾನ್ ಒತ್ತಿ',
          hi: 'ऊपर बने Trash (कचरे के डिब्बे) आइकन पर टैप करें',
          mr: 'वर असलेल्या Trash (कचरापेटी) चिन्हावर टॅप करा',
          bn: 'উপরে থাকা Trash (ডাস্টবিন) আইকনে ট্যাপ করুন',
          ta: 'மேலே உள்ள Trash (குப்பைத் தொட்டி) சின்னத்தைத் தட்டவும்',
          gu: 'ઉપર આવેલા Trash (કચરાપેટી) આઇકન પર ટૅપ કરો'
        },
        text: {
          en: 'Tap the [[Delete]] (trash bin) symbol in the top bar. A small box asks how you want to delete it.',
          kn: 'ಮೇಲಿನ ಪಟ್ಟಿಯಲ್ಲಿರುವ [[Delete]] (ಡಸ್ಟ್‌ಬಿನ್) ಗುರುತನ್ನು ಒತ್ತಿ. ಹೇಗೆ ಅಳಿಸಬೇಕು ಎಂದು ಒಂದು ಚಿಕ್ಕ ಬಾಕ್ಸ್ ಕೇಳುತ್ತದೆ.',
          hi: 'ऊपर की पट्टी में [[Delete]] (डस्टबिन) के निशान पर टैप करें। एक छोटा बॉक्स पूछेगा कि आप इसे कैसे हटाना चाहते हैं।',
          mr: 'वरच्या पट्टीतील [[Delete]] (कचरापेटी) चिन्हावर टॅप करा. मेसेज कसा डिलीट करायचा याचे पर्याय दिसतील.',
          bn: 'উপরের বার থেকে [[Delete]] (ডাস্টবিন) চিহ্নে ট্যাপ করুন। কীভাবে মুছতে চান তা জানতে একটি ছোট বক্স আসবে।',
          ta: 'மேல் பட்டையில் உள்ள [[Delete]] (குப்பைத் தொட்டி) சின்னத்தைத் தட்டவும். எப்படி நீக்க வேண்டும் எனக் கேட்கும்.',
          gu: 'ઉપરની પટ્ટીમાં [[Delete]] (કચરાપેટી) ચિહ્ન પર ટૅપ કરો. કેવી રીતે ડિલીટ કરવું તે પૂછતો બૉક્સ ખુલશે.'
        }
      },
      {
        stepNumber: 3,
        badge: 'Delete for Everyone',
        title: {
          en: 'Choose Delete for Everyone',
          kn: 'Delete for Everyone ಆಯ್ಕೆಮಾಡಿ',
          hi: 'Delete for Everyone चुनें',
          mr: 'Delete for Everyone निवडा',
          bn: 'Delete for Everyone বেছে নিন',
          ta: 'Delete for Everyone என்பதைத் தேர்ந்தெடுக்கவும்',
          gu: 'Delete for Everyone પસંદ કરો'
        },
        text: {
          en: 'Always tap [[Delete for Everyone]] (not [[Delete for Me]]). The message disappears from their phone too, showing "You deleted this message".',
          kn: 'ಯಾವಾಗಲೂ [[Delete for Everyone]] ಒತ್ತಿ ([[Delete for Me]] ಅಲ್ಲ). ಆಗ ಅವರ ಫೋನಿನಿಂದಲೂ ಆ ಸಂದೇಶ ಅಳಿಸಿಹೋಗುತ್ತದೆ.',
          hi: 'हमेशा [[Delete for Everyone]] चुनें ([[Delete for Me]] नहीं)। इससे सामने वाले के फोन से भी वह मैसेज हट जाता है।',
          mr: 'नेहमी [[Delete for Everyone]] निवडा ([[Delete for Me]] नाही). यामुळे समोरच्या व्यक्तीच्या फोनमधूनही मेसेज निघून जातो.',
          bn: 'সবসময় [[Delete for Everyone]] ট্যাপ করুন ([[Delete for Me]] নয়)। এতে অন্যজনের ফোন থেকেও মেসেজটি মুছে যাবে।',
          ta: 'எப்போதும் [[Delete for Everyone]] தட்டவும் ([[Delete for Me]] அல்ல). அப்போதுதான் மற்றவர்களின் போனிலிருந்தும் செய்தி நீங்கும்.',
          gu: 'હંમેશા [[Delete for Everyone]] પસંદ કરો ([[Delete for Me]] નહીં). આનાથી સામેવાળાના ફોનમાંથી પણ મેસેજ હટી જશે.'
        }
      }
    ],
    safetyTip: {
      en: '[[Delete for Me]] only hides the message on YOUR screen while others can still read it—so always pick [[Delete for Everyone]]!',
      kn: '[[Delete for Me]] ಒತ್ತಿದರೆ ನಿಮ್ಮ ಪರದೆಯಲ್ಲಿ ಮಾತ್ರ ಅಳಿಸುತ್ತದೆ, ಬೇರೆಯವರಿಗೆ ಕಾಣುತ್ತಲೇ ಇರುತ್ತದೆ—ಆದ್ದರಿಂದ [[Delete for Everyone]] ಆರಿಸಿ!',
      hi: '[[Delete for Me]] से मैसेज सिर्फ आपके फोन से हटता है, दूसरों को दिखता रहता है—इसलिए हमेशा [[Delete for Everyone]] चुनें!',
      mr: '[[Delete for Me]] निवडल्यास मेसेज फक्त तुमच्या फोनवरून जातो, इतरांना दिसतोच—म्हणून नेहमी [[Delete for Everyone]] निवडा!',
      bn: '[[Delete for Me]] চাপলে মেসেজ শুধু আপনার স্ক্রিন থেকে সরে, অন্যরা দেখতে পায়—তাই সবসময় [[Delete for Everyone]] দিন!',
      ta: '[[Delete for Me]] உங்கள் திரையில் மட்டுமே நீக்கும், மற்றவர்களுக்குத் தெரியும்—எனவே [[Delete for Everyone]] பயன்படுத்துங்கள்!',
      gu: '[[Delete for Me]] થી મેસેજ ફક્ત તમારા ફોનમાંથી હટે છે, બીજાને દેખાય છે—તેથી હંમેશા [[Delete for Everyone]] પસંદ કરો!'
    },
    printableTakeaway: {
      en: 'Hold message → Tap [[Delete]] (trash icon) → Tap [[Delete for Everyone]].',
      kn: 'ಸಂದೇಶ ಒತ್ತಿ ಹಿಡಿಯಿರಿ → [[Delete]] ಒತ್ತಿ → [[Delete for Everyone]] ಆಯ್ಕೆಮಾಡಿ.',
      hi: 'मैसेज दबाकर रखें → [[Delete]] (डस्टबिन) दबाएँ → [[Delete for Everyone]] चुनें।',
      mr: 'मेसेज दाबून धरा → [[Delete]] दाबा → [[Delete for Everyone]] निवडा.',
      bn: 'মেসেজ চেপে ধরুন → [[Delete]] ট্যাপ করুন → [[Delete for Everyone]] বাছুন।',
      ta: 'செய்தியை அழுத்திப் பிடிக்கவும் → [[Delete]] தட்டவும் → [[Delete for Everyone]] தேர்ந்தெடுக்கவும்.',
      gu: 'મેસેજ દબાવી રાખો → [[Delete]] દબાવો → [[Delete for Everyone]] પસંદ કરો.'
    }
  },

  {
    id: 'whatsapp-mute-storage',
    categoryId: 'whatsapp-comm',
    categoryNumber: 3,
    lessonOrder: 5,
    simulatorId: 'whatsapp-mute-storage',
    icon: '🔕',
    estimatedMinutes: 4,
    keywords: [
      'mute group', 'noisy group', 'notifications', 'storage full', 'clear storage',
      'manage storage', 'good morning forwards', 'silence', 'free space'
    ],
    title: {
      en: 'Muting Noisy Groups & Clearing Storage',
      kn: 'ಗದ್ದಲದ ಗುಂಪುಗಳನ್ನು Mute ಮಾಡುವುದು ಮತ್ತು ಸ್ಟೋರೇಜ್ ಖಾಲಿ ಮಾಡುವುದು',
      hi: 'शोर मचाने वाले ग्रुप म्यूट करना और स्टोरेज खाली करना',
      mr: 'त्रासदायक ग्रुप म्यूट करणे आणि स्टोरेज रिकामे करणे',
      bn: 'বিরক্তিকর গ্রুপ মিউট করা ও স্টোরেজ খালি করা',
      ta: 'அதிக செய்தி வரும் குழுக்களை Mute செய்தல் & இடத்தைக் காலி செய்தல்',
      gu: 'વધારે મેસેજ આવતા ગ્રુપને મ્યૂટ કરવા અને સ્ટોરેજ ખાલી કરવું'
    },
    summary: {
      en: 'Silence constant message chimes without leaving the group, and safely clear old forwarded videos filling up your phone.',
      kn: 'ಗುಂಪಿನಿಂದ ಹೊರಬರದೆ ನಿರಂತರ ನೋಟಿಫಿಕೇಶನ್ ಶಬ್ದ ನಿಲ್ಲಿಸಿ, ಮತ್ತು ಫೋನ್ ತುಂಬಿಸುವ ಹಳೆಯ ವೀಡಿಯೊಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಅಳಿಸಿ.',
      hi: 'बिना ग्रुप छोड़े बार-बार आने वाली घंटी बंद करें और फोन भरने वाले पुराने फॉरवर्ड वीडियो सुरक्षित रूप से हटाएँ।',
      mr: 'ग्रुप न सोडता सतत येणारा आवाज बंद करा आणि फोन भरणारे जुने फॉरवर्ड व्हिडिओ सुरक्षितपणे काढून टाका.',
      bn: 'গ্রুপ না ছেড়েই অনবরত আসা আওয়াজ বন্ধ করুন এবং ফোন ভরে যাওয়া পুরনো ভিডিও নিরাপদে মুছে ফেলুন।',
      ta: 'குழுவை விட்டு வெளியேறாமல் ஓயாத சத்தத்தை நிறுத்துங்கள், மேலும் போனை நிரப்பும் பழைய வீடியோக்களை நீக்குங்கள்.',
      gu: 'ગ્રુપ છોડ્યા વગર વારંવાર આવતો અવાજ બંધ કરો અને ફોન ભરી દેતા જૂના વિડિયો સુરક્ષિત રીતે હટાવો.'
    },
    steps: [
      {
        stepNumber: 1,
        badge: 'Mute notifications',
        title: {
          en: 'Open the noisy group and tap the three dots',
          kn: 'ಆ ಗುಂಪನ್ನು ತೆರೆದು ಮೂರು ಚುಕ್ಕೆಗಳನ್ನು ಒತ್ತಿ',
          hi: 'उस ग्रुप को खोलें और तीन बिंदुओं (⋮) पर टैप करें',
          mr: 'तो ग्रुप उघडा आणि तीन टिंबांवर (⋮) टॅप करा',
          bn: 'সেই গ্রুপটি খুলে তিন বিন্দু (⋮) আইকনে ট্যাপ করুন',
          ta: 'அந்தக் குழுவைத் திறந்து மூன்று புள்ளிகளை (⋮) தட்டவும்',
          gu: 'તે ગ્રુપ ખોલીને ત્રણ ટપકાં (⋮) પર ટૅપ કરો'
        },
        text: {
          en: 'Open the group chat, tap [[⋮]] at the top-right, and choose [[Mute notifications]]. No one in the group is notified when you mute it.',
          kn: 'ಗುಂಪಿನ ಚಾಟ್ ತೆರೆದು ಮೇಲೆ ಬಲಭಾಗದಲ್ಲಿ [[⋮]] ಒತ್ತಿ [[Mute notifications]] ಆಯ್ಕೆಮಾಡಿ. ನೀವು ಮ್ಯೂಟ್ ಮಾಡಿದ್ದು ಗುಂಪಿನಲ್ಲಿ ಯಾರಿಗೂ ತಿಳಿಯುವುದಿಲ್ಲ.',
          hi: 'ग्रुप चैट खोलकर ऊपर दाईं ओर [[⋮]] दबाएँ और [[Mute notifications]] चुनें। ग्रुप में किसी को पता नहीं चलेगा कि आपने म्यूट किया है।',
          mr: 'ग्रुप चॅट उघडून वर उजवीकडे [[⋮]] दाबा आणि [[Mute notifications]] निवडा. तुम्ही म्यूट केल्याचे कोणालाही कळणार नाही.',
          bn: 'গ্রুপ চ্যাট খুলে উপরে ডানদিকে [[⋮]] চাপুন এবং [[Mute notifications]] বেছে নিন। গ্রুপের কেউ বুঝতে পারবে না।',
          ta: 'குழுவைத் திறந்து மேலே வலதுபுறம் [[⋮]] தட்டி [[Mute notifications]] தேர்ந்தெடுக்கவும். யாருக்கும் தெரியாது.',
          gu: 'ગ્રુપ ચૅટ ખોલીને ઉપર જમણી બાજુ [[⋮]] દબાવી [[Mute notifications]] પસંદ કરો. ગ્રુપમાં કોઈને ખબર નહીં પડે.'
        }
      },
      {
        stepNumber: 2,
        badge: 'Always',
        title: {
          en: 'Select Always and tap OK',
          kn: 'Always ಆರಿಸಿ OK ಒತ್ತಿ',
          hi: 'Always चुनें और OK दबाएँ',
          mr: 'Always निवडून OK दाबा',
          bn: 'Always বেছে OK চাপুন',
          ta: 'Always தேர்ந்தெடுத்து OK அழுத்தவும்',
          gu: 'Always પસંદ કરી OK દબાવો'
        },
        text: {
          en: 'Tap [[Always]] (or [[8 hours]] / [[1 week]]) and tap [[OK]]. Messages still arrive quietly when you want to read them.',
          kn: '[[Always]] ಆರಿಸಿ [[OK]] ಒತ್ತಿ. ನೀವು ಓದಲು ಬಯಸಿದಾಗ ಸಂದೇಶಗಳು ಅಲ್ಲೇ ಶಾಂತವಾಗಿರುತ್ತವೆ, ಆದರೆ ಶಬ್ದ ಮಾಡುವುದಿಲ್ಲ.',
          hi: '[[Always]] चुनें और [[OK]] दबा दें। अब घंटी नहीं बजेगी, लेकिन आप जब चाहें आराम से मैसेज पढ़ सकते हैं।',
          mr: '[[Always]] निवडा आणि [[OK]] दाबा. मेसेज शांतपणे येऊन राहतील, पण फोनचा आवाज होणार नाही.',
          bn: '[[Always]] বেছে [[OK]] চাপুন। মেসেজ চুপচাপ জমা থাকবে, কিন্তু ঘন ঘন আওয়াজ করে বিরক্ত করবে না।',
          ta: '[[Always]] தேர்ந்தெடுத்து [[OK]] தட்டவும். நீங்கள் பார்க்க விரும்பும்போது செய்திகள் அமைதியாக இருக்கும்.',
          gu: '[[Always]] પસંદ કરીને [[OK]] દબાવો. મેસેજ શાંતિથી આવશે, પણ ફોન વારંવાર વાગશે નહીં.'
        }
      },
      {
        stepNumber: 3,
        badge: 'Manage storage',
        title: {
          en: 'Free up space in Storage and data',
          kn: 'Storage and data ನಲ್ಲಿ ಜಾಗ ಖಾಲಿ ಮಾಡಿ',
          hi: 'Storage and data में जाकर जगह खाली करें',
          mr: 'Storage and data मधून जागा मोकळी करा',
          bn: 'Storage and data থেকে ফোনের জায়গা খালি করুন',
          ta: 'Storage and data பகுதியில் இடத்தைக் காலி செய்யவும்',
          gu: 'Storage and data માંથી જગ્યા ખાલી કરો'
        },
        text: {
          en: 'On the main WhatsApp screen, tap [[⋮]] → [[Settings]] → [[Storage and data]] → [[Manage storage]]. Here you can select old large videos and tap [[Delete]].',
          kn: 'ಮುಖ್ಯ WhatsApp ಪರದೆಯಲ್ಲಿ [[⋮]] → [[Settings]] → [[Storage and data]] → [[Manage storage]] ಒತ್ತಿ. ಹಳೆಯ ದೊಡ್ಡ ವೀಡಿಯೊಗಳನ್ನು ಆರಿಸಿ [[Delete]] ಮಾಡಿ.',
          hi: 'मुख्य WhatsApp स्क्रीन पर [[⋮]] → [[Settings]] → [[Storage and data]] → [[Manage storage]] दबाएँ। यहाँ पुराने बड़े वीडियो चुनकर [[Delete]] करें।',
          mr: 'मुख्य WhatsApp स्क्रीनवर [[⋮]] → [[Settings]] → [[Storage and data]] → [[Manage storage]] उघडा. जुने मोठे व्हिडिओ निवडून [[Delete]] करा.',
          bn: 'মূল WhatsApp স্ক্রিনে [[⋮]] → [[Settings]] → [[Storage and data]] → [[Manage storage]] খুলুন। পুরনো বড় ভিডিও বেছে [[Delete]] করুন।',
          ta: 'முதன்மை WhatsApp திரையில் [[⋮]] → [[Settings]] → [[Storage and data]] → [[Manage storage]] தட்டவும். பழைய பெரிய வீடியோக்களைத் தேர்ந்து [[Delete]] செய்யவும்.',
          gu: 'મુખ્ય WhatsApp સ્ક્રીન પર [[⋮]] → [[Settings]] → [[Storage and data]] → [[Manage storage]] ખોલો. જૂના મોટા વિડિયો પસંદ કરી [[Delete]] કરો.'
        }
      }
    ],
    safetyTip: {
      en: 'Only delete videos from noisy forward groups inside [[Manage storage]] so your cherished family photos stay safe.',
      kn: '[[Manage storage]] ನಲ್ಲಿ ಕೇವಲ ಫಾರ್ವರ್ಡ್ ಗುಂಪಿನ ವೀಡಿಯೊಗಳನ್ನು ಮಾತ್ರ ಅಳಿಸಿ—ನಿಮ್ಮ ಕುಟುಂಬದ ಫೋಟೋಗಳು ಸುರಕ್ಷಿತವಾಗಿರುತ್ತವೆ.',
      hi: '[[Manage storage]] में केवल फॉरवर्ड वाले ग्रुप के वीडियो हटाएँ, ताकि आपके परिवार की यादगार तस्वीरें सुरक्षित रहें।',
      mr: '[[Manage storage]] मध्ये फक्त फॉरवर्ड ग्रुपचे व्हिडिओ काढून टाका, म्हणजे कुटुंबाचे फोटो सुरक्षित राहतील.',
      bn: '[[Manage storage]] থেকে শুধু ফরওয়ার্ড গ্রুপের ভিডিও মুছুন, তাহলে পরিবারের প্রিয় ছবিগুলো সুরক্ষিত থাকবে।',
      ta: '[[Manage storage]]-ல் பார்வர்டு குழு வீடியோக்களை மட்டும் நீக்குங்கள்; உங்கள் குடும்பப் புகைப்படங்கள் பாதுகாப்பாக இருக்கும்.',
      gu: '[[Manage storage]] માંથી ફક્ત ફોરવર્ડ ગ્રુપના વિડિયો જ હટાવો, જેથી પરિવારના ખાસ ફોટા સુરક્ષિત રહે.'
    },
    printableTakeaway: {
      en: 'Mute: Group [[⋮]] → [[Mute notifications]] → [[Always]]. Space: [[Settings]] → [[Storage and data]] → [[Manage storage]].',
      kn: 'ಮ್ಯೂಟ್: ಗುಂಪು [[⋮]] → [[Mute notifications]] → [[Always]]. ಜಾಗ: [[Settings]] → [[Storage and data]] → [[Manage storage]].',
      hi: 'म्यूट: ग्रुप [[⋮]] → [[Mute notifications]] → [[Always]]। जगह: [[Settings]] → [[Storage and data]] → [[Manage storage]].',
      mr: 'म्यूट: ग्रुप [[⋮]] → [[Mute notifications]] → [[Always]]. जागा: [[Settings]] → [[Storage and data]] → [[Manage storage]].',
      bn: 'মিউট: গ্রুপ [[⋮]] → [[Mute notifications]] → [[Always]]। জায়গা: [[Settings]] → [[Storage and data]] → [[Manage storage]].',
      ta: 'Mute: குழு [[⋮]] → [[Mute notifications]] → [[Always]]. இடம்: [[Settings]] → [[Storage and data]] → [[Manage storage]].',
      gu: 'મ્યૂટ: ગ્રુપ [[⋮]] → [[Mute notifications]] → [[Always]]. જગ્યા: [[Settings]] → [[Storage and data]] → [[Manage storage]].'
    }
  },

  {
    id: 'whatsapp-status',
    categoryId: 'whatsapp-comm',
    categoryNumber: 3,
    lessonOrder: 6,
    simulatorId: 'whatsapp-status',
    icon: '🌟',
    estimatedMinutes: 3,
    keywords: [
      'status', 'updates', 'my status', 'watch status', 'post status', 'story',
      '24 hours', 'whatsapp status', 'share wishes'
    ],
    title: {
      en: 'Watching & Posting WhatsApp Status',
      kn: 'WhatsApp Status ನೋಡುವುದು ಮತ್ತು ಹಾಕುವುದು',
      hi: 'WhatsApp Status देखना और लगाना',
      mr: 'WhatsApp Status पाहणे आणि ठेवणे',
      bn: 'WhatsApp Status দেখা ও দেওয়া',
      ta: 'WhatsApp Status பார்த்தல் மற்றும் பதிவிடுதல்',
      gu: 'WhatsApp Status જોવું અને મૂકવું'
    },
    summary: {
      en: 'View daily family photos in Updates and post a cheerful message or picture that disappears automatically after 24 hours.',
      kn: 'Updates ವಿಭಾಗದಲ್ಲಿ ಕುಟುಂಬದವರ ಫೋಟೋಗಳನ್ನು ನೋಡಿ ಮತ್ತು 24 ಗಂಟೆಗಳ ನಂತರ ತಾನಾಗಿಯೇ ಮಾಯವಾಗುವ ಸ್ಟೇಟಸ್ ಹಾಕಿ.',
      hi: 'Updates में अपनों की तस्वीरें देखें और 24 घंटे में अपने आप हटने वाला प्यारा संदेश या फोटो स्टेटस लगाएँ।',
      mr: 'Updates मध्ये कुटुंबीयांचे फोटो पहा आणि 24 तासांत आपोआप निघून जाणारा छानसा स्टेटस ठेवा.',
      bn: 'Updates ট্যাবে পরিবারের ছবি দেখুন এবং ২৪ ঘণ্টা পর নিজেই মুছে যাওয়া একটি সুন্দর স্ট্যাটাস দিন।',
      ta: 'Updates பகுதியில் குடும்பப் படங்களைப் பார்த்து, 24 மணி நேரத்தில் தானாக மறையும் வாழ்த்து அல்லது படத்தை Status-ஆக வையுங்கள்.',
      gu: 'Updates વિભાગમાં પરિવારના ફોટા જુઓ અને 24 કલાકમાં આપમેળે હટી જતું સુંદર સ્ટેટસ મૂકો.'
    },
    steps: [
      {
        stepNumber: 1,
        badge: 'Updates',
        title: {
          en: 'Tap the Updates (or Status) tab',
          kn: 'Updates (ಅಥವಾ Status) ಟ್ಯಾಬ್ ಒತ್ತಿ',
          hi: 'Updates (या Status) टैब पर टैप करें',
          mr: 'Updates (किंवा Status) टॅबवर टॅप करा',
          bn: 'Updates (বা Status) ট্যাবে ট্যাপ করুন',
          ta: 'Updates (அல்லது Status) பகுதியைத் தட்டவும்',
          gu: 'Updates (અથવા Status) ટૅબ પર ટૅપ કરો'
        },
        text: {
          en: 'In [[WhatsApp]], tap [[Updates]] at the bottom (or [[Status]] on older phones). You will see circles showing family updates.',
          kn: '[[WhatsApp]] ಕೆಳಭಾಗದಲ್ಲಿ [[Updates]] ಒತ್ತಿ (ಹಳೆಯ ಫೋನ್‌ಗಳಲ್ಲಿ [[Status]]). ಅಲ್ಲಿ ಕುಟುಂಬದವರ ಸ್ಟೇಟಸ್ ವೃತ್ತಗಳು ಕಾಣಿಸುತ್ತವೆ.',
          hi: '[[WhatsApp]] में नीचे [[Updates]] पर टैप करें (पुराने फोन में [[Status]])। यहाँ परिवार के लोगों के गोल स्टेटस आइकन दिखेंगे।',
          mr: '[[WhatsApp]] मध्ये खाली [[Updates]] वर टॅप करा (जुन्या फोनमध्ये [[Status]]). तिथे कुटुंबीयांचे स्टेटस दिसतील.',
          bn: '[[WhatsApp]]-এ নিচে [[Updates]] ট্যাপ করুন (পুরনো ফোনে [[Status]])। এখানে পরিবারের সবার স্ট্যাটাস দেখা যাবে।',
          ta: '[[WhatsApp]] கீழே [[Updates]] (பழைய போனில் [[Status]]) தட்டவும். அங்கே குடும்பத்தினரின் Status வட்டங்கள் தெரியும்.',
          gu: '[[WhatsApp]] માં નીચે [[Updates]] (જૂના ફોનમાં [[Status]]) ટૅપ કરો. અહીં પરિવારના લોકોના સ્ટેટસ દેખાશે.'
        }
      },
      {
        stepNumber: 2,
        badge: 'My status',
        title: {
          en: 'Tap a family circle to watch, or My status to post',
          kn: 'ನೋಡಲು ಅವರ ವೃತ್ತ ಒತ್ತಿ, ಅಥವಾ ಹಾಕಲು My status ಒತ್ತಿ',
          hi: 'देखने के लिए नाम पर टैप करें, या लगाने के लिए My status दबाएँ',
          mr: 'पाहण्यासाठी नावावर टॅप करा, किंवा ठेवण्यासाठी My status दाबा',
          bn: 'দেখতে কারও নামে ট্যাপ করুন, বা দিতে My status চাপুন',
          ta: 'பார்க்க உறவினர் வட்டத்தைத் தட்டவும், பதிவிட My status தட்டவும்',
          gu: 'જોવા માટે નામ પર ટૅપ કરો, અથવા મૂકવા માટે My status દબાવો'
        },
        text: {
          en: 'Tap any family member’s circle to view their photos. To share your own, tap [[My status]] with the little plus sign.',
          kn: 'ಕುಟುಂಬದವರ ಫೋಟೋ ನೋಡಲು ಅವರ ವೃತ್ತದ ಮೇಲೆ ಒತ್ತಿ. ನಿಮ್ಮ ಸ್ಟೇಟಸ್ ಹಾಕಲು ಪ್ಲಸ್ ಗುರುತಿರುವ [[My status]] ಒತ್ತಿ.',
          hi: 'किसी की फोटो देखने के लिए उनके नाम पर टैप करें। अपना स्टेटस लगाने के लिए प्लस वाले [[My status]] पर टैप करें।',
          mr: 'इतरांचे फोटो पाहण्यासाठी त्यांच्या नावावर टॅप करा. स्वतःचा स्टेटस ठेवण्यासाठी [[My status]] वर टॅप करा.',
          bn: 'অন্যদের ছবি দেখতে তাঁদের বৃত্তে ট্যাপ করুন। নিজের স্ট্যাটাস দিতে প্লাস চিহ্ন থাকা [[My status]]-এ ট্যাপ করুন।',
          ta: 'மற்றவர்களின் படங்களைப் பார்க்க அவர்களின் வட்டத்தைத் தட்டவும். உங்கள் பகிர்விற்கு [[My status]] தட்டவும்.',
          gu: 'કોઈનો ફોટો જોવા તેમના નામ પર ટૅપ કરો. તમારું સ્ટેટસ મૂકવા [[My status]] પર ટૅપ કરો.'
        }
      },
      {
        stepNumber: 3,
        badge: 'Send',
        title: {
          en: 'Pick a photo or message and tap Send',
          kn: 'ಫೋಟೋ ಅಥವಾ ಸಂದೇಶ ಆರಿಸಿ Send ಒತ್ತಿ',
          hi: 'फोटो या संदेश चुनें और Send दबाएँ',
          mr: 'फोटो किंवा संदेश निवडा आणि Send दाबा',
          bn: 'ছবি বা লেখা বেছে Send চাপুন',
          ta: 'படம் அல்லது வாழ்த்தைத் தேர்ந்து Send அழுத்தவும்',
          gu: 'ફોટો કે સંદેશ પસંદ કરી Send દબાવો'
        },
        text: {
          en: 'Choose a photo (or tap the pencil icon to type a wish) and tap the green [[Send]] arrow. Your status stays visible for 24 hours.',
          kn: 'ಒಂದು ಫೋಟೋ ಆರಿಸಿ (ಅಥವಾ ಪೆನ್ಸಿಲ್ ಗುರುತಿನಿಂದ ಶುಭಾಶಯ ಬರೆಯಿರಿ) ಹಸಿರು [[Send]] ಬಟನ್ ಒತ್ತಿ. ಇದು 24 ಗಂಟೆಗಳ ಕಾಲ ಕಾಣಿಸುತ್ತದೆ.',
          hi: 'कोई फोटो चुनें (या पेंसिल से शुभकामना लिखें) और हरा [[Send]] बटन दबा दें। आपका स्टेटस 24 घंटे तक दिखेगा।',
          mr: 'एक फोटो निवडा (किंवा पेन्सिलने संदेश लिहा) आणि हिरवे [[Send]] बटण दाबा. तुमचा स्टेटस 24 तास दिसेल.',
          bn: 'একটি ছবি বাছুন (বা পেন্সিল আইকনে শুভেচ্ছা লিখুন) এবং সবুজ [[Send]] তীরে ট্যাপ করুন। এটি ২৪ ঘণ্টা দেখা যাবে।',
          ta: 'ஒரு படத்தைத் தேர்ந்தெடுத்து (அல்லது எழுதி) பச்சை [[Send]] அம்பை அழுத்தவும். இது 24 மணி நேரம் தெரியும்.',
          gu: 'એક ફોટો પસંદ કરો (અથવા પેન્સિલથી શુભેચ્છા લખો) અને લીલો [[Send]] તીર દબાવો. તે 24 કલાક દેખાશે.'
        }
      }
    ],
    safetyTip: {
      en: 'Only people whose numbers you saved in your phone can see your [[Status]]—strangers cannot see it.',
      kn: 'ನಿಮ್ಮ ಫೋನ್‌ನಲ್ಲಿ ಸೇವ್ ಮಾಡಿದವರಿಗೆ ಮಾತ್ರ ನಿಮ್ಮ [[Status]] ಕಾಣಿಸುತ್ತದೆ—ಅಪರಿಚಿತರಿಗೆ ಕಾಣಿಸುವುದಿಲ್ಲ.',
      hi: 'आपका [[Status]] सिर्फ उन्हीं लोगों को दिखता है जिनका नंबर आपके फोन में सेव है—अजनबियों को नहीं।',
      mr: 'तुमचा [[Status]] फक्त ज्यांचे नंबर तुमच्या फोनमध्ये सेव्ह आहेत त्यांनाच दिसतो—अनोळखी लोकांना नाही.',
      bn: 'আপনার [[Status]] শুধু তাঁদেরই দেখা যায় যাঁদের নম্বর আপনার ফোনে সেভ আছে—অচেনা লোকেরা দেখতে পায় না।',
      ta: 'உங்கள் போனில் சேமித்த எண்களுக்கு மட்டுமே உங்கள் [[Status]] தெரியும்—அறிமுகமில்லாதவர்களுக்குத் தெரியாது.',
      gu: 'તમારું [[Status]] ફક્ત એવા લોકોને જ દેખાય છે જેમનો નંબર તમારા ફોનમાં સેવ છે—અજાણ્યાઓને નહીં.'
    },
    printableTakeaway: {
      en: 'Tap [[Updates]] → Tap circles to view, or tap [[My status]] → Pick photo → Tap [[Send]].',
      kn: '[[Updates]] ಒತ್ತಿ → ನೋಡಲು ವೃತ್ತ ಒತ್ತಿ, ಅಥವಾ [[My status]] → ಫೋಟೋ ಆರಿಸಿ → [[Send]] ಒತ್ತಿ.',
      hi: '[[Updates]] दबाएँ → देखने के लिए नाम चुनें, या [[My status]] → फोटो चुनें → [[Send]] दबाएँ।',
      mr: '[[Updates]] दाबा → पाहण्यासाठी नाव दाबा, किंवा [[My status]] → फोटो निवडा → [[Send]] दाबा.',
      bn: '[[Updates]] ট্যাপ করুন → দেখতে নামে চাপুন, অথবা [[My status]] → ছবি বাছুন → [[Send]] চাপুন।',
      ta: '[[Updates]] தட்டவும் → பார்க்க வட்டத்தைத் தட்டவும், அல்லது [[My status]] → படம் → [[Send]] தட்டவும்.',
      gu: '[[Updates]] દબાવો → જોવા નામ પર ટૅપ કરો, અથવા [[My status]] → ફોટો પસંદ કરો → [[Send]] દબાવો.'
    }
  },

  {
    id: 'whatsapp-pdf',
    categoryId: 'whatsapp-comm',
    categoryNumber: 3,
    lessonOrder: 7,
    simulatorId: 'whatsapp-pdf',
    icon: '📄',
    estimatedMinutes: 3,
    keywords: [
      'pdf', 'document', 'medical report', 'lab report', 'bill', 'send file',
      'doctor', 'attachment', 'browse other docs'
    ],
    title: {
      en: 'Sending PDF Documents (Reports & Bills)',
      kn: 'PDF ದಾಖಲೆಗಳನ್ನು ಕಳುಹಿಸುವುದು (ವೈದ್ಯಕೀಯ ವರದಿ ಮತ್ತು ಬಿಲ್)',
      hi: 'PDF दस्तावेज़ (रिपोर्ट और बिल) भेजना',
      mr: 'PDF कागदपत्रे (रिपोर्ट आणि बिले) पाठवणे',
      bn: 'PDF নথি (রিপোর্ট ও বিল) পাঠানো',
      ta: 'PDF ஆவணங்கள் (மருத்துவ அறிக்கை & பில்) அனுப்புதல்',
      gu: 'PDF દસ્તાવેજો (મેડિકલ રિપોર્ટ અને બિલ) મોકલવા'
    },
    summary: {
      en: 'Send clear lab reports, prescriptions, or electricity bills to your doctor or family without taking blurry photos.',
      kn: 'ಮಸುಕಾದ ಫೋಟೋ ತೆಗೆಯುವ ಬದಲು ಸ್ಪಷ್ಟವಾದ ಲ್ಯಾಬ್ ವರದಿ ಅಥವಾ ಬಿಲ್‌ಗಳನ್ನು ವೈದ್ಯರಿಗೆ ಅಥವಾ ಕುಟುಂಬಕ್ಕೆ ಕಳುಹಿಸಿ.',
      hi: 'धुंधली फोटो खींचने के बजाय अपनी साफ लैब रिपोर्ट, पर्चा या बिल डॉक्टर या परिवार को आसानी से भेजें।',
      mr: 'धुरकट फोटो काढण्याऐवजी स्पष्ट लॅब रिपोर्ट किंवा बिले डॉक्टर किंवा कुटुंबीयांना सहज पाठवा.',
      bn: 'ঝাপসা ছবি না তুলে আপনার স্পষ্ট ল্যাব রিপোর্ট বা বিল ডাক্তার বা পরিবারের কাছে সহজেই পাঠান।',
      ta: 'மங்கலான புகைப்படம் எடுக்காமல், தெளிவான மருத்துவ அறிக்கை அல்லது பில்களை மருத்துவர் அல்லது குடும்பத்தினருக்கு அனுப்புங்கள்.',
      gu: 'ઝાંખા ફોટા પાડવાને બદલે સ્પષ્ટ લૅબ રિપોર્ટ કે બિલ ડૉક્ટર અથવા પરિવારને સહેલાઈથી મોકલો.'
    },
    steps: [
      {
        stepNumber: 1,
        badge: 'Attach',
        title: {
          en: 'Open the chat and tap the Paperclip icon',
          kn: 'ಚಾಟ್ ತೆರೆದು ಪೇಪರ್‌ಕ್ಲಿಪ್ (Attach) ಐಕಾನ್ ಒತ್ತಿ',
          hi: 'चैट खोलें और पेपरक्लिप (Attach) आइकन दबाएँ',
          mr: 'चॅट उघडा आणि पेपरक्लिप (Attach) चिन्ह दाबा',
          bn: 'চ্যাট খুলে পেপারক্লিপ (Attach) আইকনে ট্যাপ করুন',
          ta: 'உரையாடலைத் திறந்து பேப்பர்கிளிப் (Attach) சின்னத்தைத் தட்டவும்',
          gu: 'ચૅટ ખોલીને પેપરક્લિપ (Attach) આઇકન દબાવો'
        },
        text: {
          en: 'Open your doctor’s or child’s chat and tap [[Attach]] (the paperclip icon) at the bottom. A tidy grid of icons pops up.',
          kn: 'ನಿಮ್ಮ ವೈದ್ಯರ ಅಥವಾ ಮಕ್ಕಳ ಚಾಟ್ ತೆರೆದು ಕೆಳಗಿರುವ [[Attach]] (ಪೇಪರ್‌ಕ್ಲಿಪ್) ಒತ್ತಿ. ಆಯ್ಕೆಗಳ ಪಟ್ಟಿ ತೆರೆಯುತ್ತದೆ.',
          hi: 'डॉक्टर या बच्चों की चैट खोलें और नीचे बने [[Attach]] (पेपरक्लिप) आइकन पर टैप करें। विकल्पों की सूची खुल जाएगी।',
          mr: 'डॉक्टर किंवा मुलांची चॅट उघडून खालील [[Attach]] (पेपरक्लिप) चिन्हावर टॅप करा. पर्यायांची यादी उघडेल.',
          bn: 'ডাক্তার বা সন্তানের চ্যাট খুলে নিচে [[Attach]] (পেপারক্লিপ) আইকনে ট্যাপ করুন। অপশনগুলো খুলে যাবে।',
          ta: 'மருத்துவர் அல்லது பிள்ளைகளின் உரையாடலைத் திறந்து கீழே [[Attach]] (பேப்பர்கிளிப்) தட்டவும்.',
          gu: 'ડૉક્ટર કે બાળકોની ચૅટ ખોલી નીચે [[Attach]] (પેપરક્લિપ) પર ટૅપ કરો. વિકલ્પોનું મેનુ ખુલી જશે.'
        }
      },
      {
        stepNumber: 2,
        badge: 'Document',
        title: {
          en: 'Tap Document and pick your PDF file',
          kn: 'Document ಒತ್ತಿ ನಿಮ್ಮ PDF ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ',
          hi: 'Document दबाएँ और अपनी PDF फाइल चुनें',
          mr: 'Document दाबा आणि तुमची PDF फाईल निवडा',
          bn: 'Document ট্যাপ করে আপনার PDF ফাইল বেছে নিন',
          ta: 'Document தட்டி உங்கள் PDF கோப்பைத் தேர்ந்தெடுக்கவும்',
          gu: 'Document દબાવી તમારી PDF ફાઈલ પસંદ કરો'
        },
        text: {
          en: 'Tap [[Document]], then tap the PDF file you want (like Blood_Test_Report.pdf). A preview asks for confirmation.',
          kn: '[[Document]] ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ, ನಂತರ ನಿಮಗೆ ಬೇಕಾದ PDF ಫೈಲ್ (ಉದಾ: Blood_Test_Report.pdf) ಆರಿಸಿ.',
          hi: '[[Document]] पर टैप करें और अपनी PDF फाइल (जैसे Blood_Test_Report.pdf) चुनें। भेजने से पहले नाम दिखेगा।',
          mr: '[[Document]] वर टॅप करा आणि हवी असलेली PDF फाईल (उदा. Blood_Test_Report.pdf) निवडा.',
          bn: '[[Document]] ট্যাপ করে আপনার দরকারি PDF ফাইল (যেমন Blood_Test_Report.pdf) বেছে নিন।',
          ta: '[[Document]] தட்டி, உங்களுக்குத் தேவையான PDF கோப்பை (எ.கா. Blood_Test_Report.pdf) தேர்வு செய்யவும்.',
          gu: '[[Document]] પર ટૅપ કરો અને તમારી PDF ફાઈલ (જેમ કે Blood_Test_Report.pdf) પસંદ કરો.'
        }
      },
      {
        stepNumber: 3,
        badge: 'Send',
        title: {
          en: 'Tap Send to deliver the clean file',
          kn: 'ಸ್ಪಷ್ಟ ಫೈಲ್ ಕಳುಹಿಸಲು Send ಒತ್ತಿ',
          hi: 'साफ फाइल भेजने के लिए Send दबाएँ',
          mr: 'फाईल पाठवण्यासाठी Send दाबा',
          bn: 'ফাইলটি পাঠাতে Send চাপুন',
          ta: 'கோப்பை அனுப்ப Send அழுத்தவும்',
          gu: 'ફાઈલ મોકલવા Send દબાવો'
        },
        text: {
          en: 'Tap [[Send]]. The PDF document card appears safely in the chat, ready for them to open and read clearly.',
          kn: '[[Send]] ಒತ್ತಿ. ನಿಮ್ಮ PDF ದಾಖಲೆ ಚಾಟ್‌ನಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಕಳುಹಿಸಲ್ಪಡುತ್ತದೆ ಮತ್ತು ಅವರು ಸ್ಪಷ್ಟವಾಗಿ ಓದಬಹುದು.',
          hi: '[[Send]] दबाएँ। PDF फाइल कार्ड चैट में सुरक्षित पहुँच जाएगी, जिसे वे साफ-साफ पढ़ सकते हैं।',
          mr: '[[Send]] दाबा. तुमची PDF फाईल चॅटमध्ये सुरक्षितपणे जाईल आणि त्यांना स्पष्ट वाचता येईल.',
          bn: '[[Send]] ট্যাপ করুন। PDF নথিটি চ্যাটে নিরাপদে পৌঁছে যাবে, যা তারা পরিষ্কার পড়তে পারবে।',
          ta: '[[Send]] தட்டவும். PDF ஆவணம் பாதுகாப்பாக உரையாடலில் சென்று சேரும்.',
          gu: '[[Send]] દબાવો. તમારી PDF ફાઈલ ચૅટમાં સુરક્ષિત રીતે પહોંચી જશે અને તેઓ સ્પષ્ટ વાંચી શકશે.'
        }
      }
    ],
    safetyTip: {
      en: 'Check the file name carefully before tapping [[Send]] so you send the right report to the right person.',
      kn: '[[Send]] ಒತ್ತುವ ಮೊದಲು ಫೈಲ್ ಹೆಸರನ್ನು ಒಮ್ಮೆ ನೋಡಿ—ಸರಿಯಾದ ವರದಿಯೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
      hi: '[[Send]] दबाने से पहले फाइल का नाम ज़रूर पढ़ लें, ताकि सही व्यक्ति को सही रिपोर्ट जाए।',
      mr: '[[Send]] दाबण्यापूर्वी फाईलचे नाव तपासा, म्हणजे योग्य व्यक्तीला योग्य रिपोर्ट जाईल.',
      bn: '[[Send]] চাপার আগে ফাইলের নামটি দেখে নিন, যাতে সঠিক মানুষের কাছে সঠিক রিপোর্ট যায়।',
      ta: '[[Send]] அழுத்தும் முன் கோப்பின் பெயரைச் சரிபாருங்கள், அப்போதுதான் சரியான அறிக்கை செல்லும்.',
      gu: '[[Send]] દબાવતા પહેલા ફાઈલનું નામ તપાસી લો, જેથી સાચી વ્યક્તિને સાચો રિપોર્ટ જાય.'
    },
    printableTakeaway: {
      en: 'Open chat → Tap [[Attach]] → [[Document]] → Pick PDF → Tap [[Send]].',
      kn: 'ಚಾಟ್ ತೆರೆಯಿರಿ → [[Attach]] ಒತ್ತಿ → [[Document]] → PDF ಆರಿಸಿ → [[Send]] ಒತ್ತಿ.',
      hi: 'चैट खोलें → [[Attach]] दबाएँ → [[Document]] → PDF चुनें → [[Send]] दबाएँ।',
      mr: 'चॅट उघडा → [[Attach]] दाबा → [[Document]] → PDF निवडा → [[Send]] दाबा.',
      bn: 'চ্যাট খুলুন → [[Attach]] ট্যাপ করুন → [[Document]] → PDF বাছুন → [[Send]] চাপুন।',
      ta: 'உரையாடல் → [[Attach]] தட்டவும் → [[Document]] → PDF தேர்வு → [[Send]] தட்டவும்.',
      gu: 'ચૅટ ખોલો → [[Attach]] દબાવો → [[Document]] → PDF ચૂંટો → [[Send]] દબાવો.'
    }
  },

  {
    id: 'whatsapp-family-group',
    categoryId: 'whatsapp-comm',
    categoryNumber: 3,
    lessonOrder: 8,
    simulatorId: 'whatsapp-family-group',
    icon: '👨‍👩‍👧‍👦',
    estimatedMinutes: 4,
    keywords: [
      'family group', 'new group', 'create group', 'add members', 'group chat',
      'whatsapp group', 'relatives'
    ],
    title: {
      en: 'Creating a Family Group on WhatsApp',
      kn: 'WhatsApp ನಲ್ಲಿ ಕುಟುಂಬದ ಗುಂಪು (Family Group) ರಚಿಸುವುದು',
      hi: 'WhatsApp पर परिवार का ग्रुप (Family Group) बनाना',
      mr: 'WhatsApp वर फॅमिली ग्रुप तयार करणे',
      bn: 'WhatsApp-এ ফ্যামিলি গ্রুপ তৈরি করা',
      ta: 'WhatsApp-ல் குடும்பக் குழு (Family Group) உருவாக்குதல்',
      gu: 'WhatsApp પર ફેમિલી ગ્રુપ બનાવવું'
    },
    summary: {
      en: 'Bring your children, grandchildren, and relatives into one cheerful private chat room so everyone stays connected.',
      kn: 'ನಿಮ್ಮ ಮಕ್ಕಳು, ಮೊಮ್ಮಕ್ಕಳು ಮತ್ತು ಬಂಧುಗಳನ್ನು ಒಂದೇ ಖಾಸಗಿ ಗುಂಪಿನಲ್ಲಿ ಸೇರಿಸಿ ಸುಲಭವಾಗಿ ಸಂಪರ್ಕದಲ್ಲಿರಿ.',
      hi: 'अपने बच्चों, पोते-पोतियों और रिश्तेदारों को एक ही सुरक्षित ग्रुप में जोड़ें ताकि सब एक साथ बात कर सकें।',
      mr: 'तुमची मुले, नातवंडे आणि नातेवाईक यांना एकाच खाजगी ग्रुपमध्ये जोडा जेणेकरून सर्वजण संपर्कात राहतील.',
      bn: 'আপনার সন্তান, নাতি-নাতনি ও আত্মীয়দের একটি নিরাপদ গ্রুপে যুক্ত করুন যাতে সবাই একসাথে কথা বলতে পারেন।',
      ta: 'உங்கள் பிள்ளைகள், பேரக்குழந்தைகள் மற்றும் உறவினர்களை ஒரே தனிப்பட்ட குழுவில் இணைத்து மகிழுங்கள்.',
      gu: 'તમારા બાળકો, પૌત્રો અને સંબંધીઓને એક જ ખાનગી ગ્રુપમાં જોડો જેથી બધા સાથે વાત કરી શકે.'
    },
    steps: [
      {
        stepNumber: 1,
        badge: 'New group',
        title: {
          en: 'Tap the three dots and select New group',
          kn: 'ಮೂರು ಚುಕ್ಕೆಗಳನ್ನು ಒತ್ತಿ New group ಆಯ್ಕೆಮಾಡಿ',
          hi: 'तीन बिंदुओं (⋮) पर टैप करें और New group चुनें',
          mr: 'तीन टिंबांवर (⋮) टॅप करा आणि New group निवडा',
          bn: 'তিন বিন্দু (⋮)-তে ট্যাপ করে New group বেছে নিন',
          ta: 'மூன்று புள்ளிகளை (⋮) தட்டி New group-ஐத் தேர்ந்தெடுக்கவும்',
          gu: 'ત્રણ ટપકાં (⋮) પર ટૅપ કરી New group પસંદ કરો'
        },
        text: {
          en: 'On the main [[Chats]] screen, tap [[⋮]] in the top-right corner and choose [[New group]]. Your contacts list opens.',
          kn: 'ಮುಖ್ಯ [[Chats]] ಪರದೆಯಲ್ಲಿ ಮೇಲೆ ಬಲಭಾಗದ [[⋮]] ಒತ್ತಿ [[New group]] ಆರಿಸಿ. ನಿಮ್ಮ ಕಾಂಟ್ಯಾಕ್ಟ್ ಪಟ್ಟಿ ತೆರೆಯುತ್ತದೆ.',
          hi: 'मुख्य [[Chats]] स्क्रीन पर ऊपर दाईं ओर [[⋮]] दबाएँ और [[New group]] चुनें। आपकी कॉन्टैक्ट लिस्ट खुल जाएगी।',
          mr: 'मुख्य [[Chats]] स्क्रीनवर वर उजवीकडे [[⋮]] दाबा आणि [[New group]] निवडा. तुमची संपर्क यादी उघडेल.',
          bn: 'মূল [[Chats]] স্ক্রিনে উপরে ডানদিকে [[⋮]] ট্যাপ করে [[New group]] বাছুন। আপনার কন্ট্যাক্ট তালিকা খুলবে।',
          ta: 'முதன்மை [[Chats]] திரையில் மேலே வலதுபுறம் [[⋮]] தட்டி [[New group]] தேர்ந்தெடுக்கவும். தொடர்புப் பட்டியல் திறக்கும்.',
          gu: 'મુખ્ય [[Chats]] સ્ક્રીન પર ઉપર જમણી બાજુ [[⋮]] દબાવી [[New group]] પસંદ કરો. તમારા સંપર્કોની યાદી ખુલશે.'
        }
      },
      {
        stepNumber: 2,
        badge: 'Next',
        title: {
          en: 'Tap your family members and press Next',
          kn: 'ಕುಟುಂಬದವರನ್ನು ಆರಿಸಿ Next ಬಾಣ ಒತ್ತಿ',
          hi: 'परिवार के सदस्यों को चुनें और आगे का तीर दबाएँ',
          mr: 'कुटुंबीयांची नावे निवडा आणि पुढील बाण दाबा',
          bn: 'পরিবারের সদস্যদের বেছে নিয়ে পরের তীর চিহ্নে ট্যাপ করুন',
          ta: 'குடும்பத்தினரைத் தேர்ந்து அடுத்து (→) பொத்தானை அழுத்தவும்',
          gu: 'પરિવારના સભ્યોને પસંદ કરી આગળનું તીર (→) દબાવો'
        },
        text: {
          en: 'Tap each relative’s name you want to add (a green tick appears next to them), then tap the green arrow [[→]] at the bottom-right.',
          kn: 'ನೀವು ಸೇರಿಸಬೇಕಾದ ಬಂಧುಗಳ ಹೆಸರುಗಳನ್ನು ಒತ್ತಿ (ಹಸಿರು ಟಿಕ್ ಬರುತ್ತದೆ), ನಂತರ ಕೆಳಗೆ ಬಲಭಾಗದ ಹಸಿರು [[→]] ಒತ್ತಿ.',
          hi: 'जिन रिश्तेदारों को जोड़ना है उनके नाम पर टैप करें (हरा टिक लग जाएगा), फिर नीचे दाईं ओर हरा [[→]] तीर दबाएँ।',
          mr: 'ज्या नातेवाईकांना जोडायचे आहे त्यांच्या नावावर टॅप करा (हिरवी बरोबर खूण दिसेल), मग खाली हिरवा [[→]] बाण दाबा.',
          bn: 'যাঁদের যোগ করতে চান তাঁদের নামে ট্যাপ করুন (সবুজ টিক পড়বে), তারপর নিচে ডানদিকে সবুজ [[→]] তীর চাপুন।',
          ta: 'சேர்க்க வேண்டிய உறவினர்களின் பெயர்களைத் தட்டி (பச்சை டிக் வரும்), கீழே வலதுபுறம் உள்ள பச்சை [[→]] அம்பை அழுத்தவும்.',
          gu: 'જેમને ઉમેરવા હોય તેમના નામ પર ટૅપ કરો (લીલું ટિક આવશે), પછી નીચે જમણી બાજુ લીલું [[→]] તીર દબાવો.'
        }
      },
      {
        stepNumber: 3,
        badge: 'Create',
        title: {
          en: 'Give your group a name and tap the Checkmark',
          kn: 'ಗುಂಪಿಗೆ ಹೆಸರು ನೀಡಿ ಸರಿ ಗುರುತು (✓) ಒತ್ತಿ',
          hi: 'ग्रुप का नाम लिखें और सही का निशान (✓) दबाएँ',
          mr: 'ग्रुपला नाव द्या आणि बरोबरची खूण (✓) दाबा',
          bn: 'গ্রুপের একটি নাম দিন এবং টিক চিহ্ন (✓) চাপুন',
          ta: 'குழுவிற்குப் பெயரிட்டு டிக் குறியை (✓) தட்டவும்',
          gu: 'ગ્રુપનું નામ લખો અને ખરાનું નિશાન (✓) દબાવો'
        },
        text: {
          en: 'Type a warm name like "My Family" inside [[Group name]], then tap the green [[✓]] button. Your new family group is ready!',
          kn: '[[Group name]] ಜಾಗದಲ್ಲಿ "ನಮ್ಮ ಕುಟುಂಬ" ಅಥವಾ "My Family" ಎಂದು ಬರೆದು ಹಸಿರು [[✓]] ಬಟನ್ ಒತ್ತಿ. ನಿಮ್ಮ ಕುಟುಂಬದ ಗುಂಪು ಸಿದ್ಧ!',
          hi: '[[Group name]] में "हमारा परिवार" या "My Family" लिखें और हरा [[✓]] बटन दबा दें। आपका नया फैमिली ग्रुप तैयार है!',
          mr: '[[Group name]] मध्ये "आपले कुटुंब" किंवा "My Family" लिहा आणि हिरवे [[✓]] बटण दाबा. तुमचा फॅमिली ग्रुप तयार आहे!',
          bn: '[[Group name]]-এ "আমার পরিবার" বা "My Family" লিখে সবুজ [[✓]] বোতাম চাপুন। আপনার নতুন ফ্যামিলি গ্রুপ তৈরি!',
          ta: '[[Group name]] இடத்தில் "My Family" எனப் பெயரிட்டு பச்சை [[✓]] பொத்தானை அழுத்தவும். உங்கள் குடும்பக் குழு தயார்!',
          gu: '[[Group name]] માં "અમારો પરિવાર" કે "My Family" લખી લીલું [[✓]] બટન દબાવો. તમારું નવું ફેમિલી ગ્રુપ તૈયાર છે!'
        }
      }
    ],
    safetyTip: {
      en: 'Only add family members and close friends you know personally so the group stays private and comfortable.',
      kn: 'ನಿಮಗೆ ವೈಯಕ್ತಿಕವಾಗಿ ಪರಿಚಯವಿರುವ ಕುಟುಂಬದವರು ಮತ್ತು ಆತ್ಮೀಯರನ್ನು ಮಾತ್ರ ಗುಂಪಿಗೆ ಸೇರಿಸಿ.',
      hi: 'ग्रुप में केवल उन्हीं परिवारजनों और करीबी मित्रों को जोड़ें जिन्हें आप व्यक्तिगत रूप से जानते हैं।',
      mr: 'ग्रुपमध्ये फक्त तुमच्या ओळखीच्या कुटुंबीयांना आणि जवळच्या मित्रांनाच जोडा.',
      bn: 'গ্রুপটি নিরাপদ রাখতে শুধু আপনার চেনা পরিবার ও কাছের বন্ধুদেরই যোগ করুন।',
      ta: 'குழு பாதுகாப்பாக இருக்க, உங்களுக்குத் தெரிந்த குடும்பத்தினர் மற்றும் நண்பர்களை மட்டுமே சேர்க்கவும்.',
      gu: 'ગ્રુપ ખાનગી અને સુરક્ષિત રહે તે માટે ફક્ત તમારા પરિચિત પરિવારજનો અને નજીકના મિત્રોને જ ઉમેરો.'
    },
    printableTakeaway: {
      en: '[[Chats]] → [[⋮]] → [[New group]] → Pick members → [[→]] → Type [[Group name]] → [[✓]].',
      kn: '[[Chats]] → [[⋮]] → [[New group]] → ಸದಸ್ಯರನ್ನು ಆರಿಸಿ → [[→]] → [[Group name]] ಬರೆಯಿರಿ → [[✓]].',
      hi: '[[Chats]] → [[⋮]] → [[New group]] → सदस्य चुनें → [[→]] → [[Group name]] लिखें → [[✓]].',
      mr: '[[Chats]] → [[⋮]] → [[New group]] → सदस्य निवडा → [[→]] → [[Group name]] लिहा → [[✓]].',
      bn: '[[Chats]] → [[⋮]] → [[New group]] → সদস্য বাছুন → [[→]] → [[Group name]] লিখুন → [[✓]].',
      ta: '[[Chats]] → [[⋮]] → [[New group]] → உறுப்பினர் தேர்வு → [[→]] → [[Group name]] → [[✓]].',
      gu: '[[Chats]] → [[⋮]] → [[New group]] → સભ્યો પસંદ કરો → [[→]] → [[Group name]] લખો → [[✓]].'
    }
  },

  // =========================================================================
  // CATEGORY 4: EVERYDAY INTERNET & ESSENTIAL SERVICES (5 LESSONS)
  // =========================================================================
  {
    id: 'maps-directions',
    categoryId: 'daily-services',
    categoryNumber: 4,
    lessonOrder: 9,
    simulatorId: 'maps-directions',
    icon: '🗺️',
    estimatedMinutes: 4,
    keywords: [
      'google maps', 'directions', 'route', 'navigation', 'hospital', 'temple',
      'way', 'how to reach', 'map', 'walking', 'driving', 'start'
    ],
    title: {
      en: 'Finding Directions with Google Maps',
      kn: 'Google Maps ಬಳಸಿ ದಾರಿ ಕಂಡುಕೊಳ್ಳುವುದು',
      hi: 'Google Maps से सही रास्ता ढूँढना',
      mr: 'Google Maps वापरून रस्ता शोधणे',
      bn: 'Google Maps দিয়ে রাস্তা খুঁজে পাওয়া',
      ta: 'Google Maps மூலம் வழி கண்டறிதல்',
      gu: 'Google Maps વડે રસ્તો શોધવો'
    },
    summary: {
      en: 'Find clear turn-by-turn directions to a hospital, bank, or relative’s home so you never feel lost outside.',
      kn: 'ಆಸ್ಪತ್ರೆ, ಬ್ಯಾಂಕ್ ಅಥವಾ ಬಂಧುಗಳ ಮನೆಗೆ ಸ್ಪಷ್ಟವಾದ ದಾರಿ ನೋಡಿ—ಹೊರಗೆ ಹೋದಾಗ ದಾರಿ ತಪ್ಪುವ ಭಯವಿಲ್ಲ.',
      hi: 'अस्पताल, बैंक या रिश्तेदारों के घर का साफ रास्ता देखें ताकि बाहर जाने पर रास्ता भटकने का डर न रहे।',
      mr: 'हॉस्पिटल, बँक किंवा नातेवाईकांच्या घराचा स्पष्ट रस्ता पहा, म्हणजे बाहेर गेल्यावर रस्ता चुकण्याची भीती वाटणार नाही.',
      bn: 'হাসপাতাল, ব্যাংক বা আত্মীয়ের বাড়ির স্পষ্ট রাস্তা দেখে নিন যাতে বাইরে গিয়ে পথ হারানোর ভয় না থাকে।',
      ta: 'மருத்துவமனை, வங்கி அல்லது உறவினர் வீட்டிற்கான தெளிவான வழியைப் பார்த்து, தயக்கமின்றிப் பயணியுங்கள்.',
      gu: 'હૉસ્પિટલ, બેંક કે સંબંધીના ઘરનો સ્પષ્ટ રસ્તો જુઓ, જેથી બહાર જતી વખતે રસ્તો ભૂલવાનો ડર ન રહે.'
    },
    steps: [
      {
        stepNumber: 1,
        badge: 'Search here',
        title: {
          en: 'Open Maps and tap Search here',
          kn: 'Maps ತೆರೆದು Search here ಬಾಕ್ಸ್ ಒತ್ತಿ',
          hi: 'Maps खोलें और Search here पर टैप करें',
          mr: 'Maps उघडा आणि Search here वर टॅप करा',
          bn: 'Maps খুলে Search here-এ ট্যাপ করুন',
          ta: 'Maps திறந்து Search here பெட்டியைத் தட்டவும்',
          gu: 'Maps ખોલીને Search here પર ટૅપ કરો'
        },
        text: {
          en: 'Open [[Maps]] and tap the white [[Search here]] bar at the top. Type the place name (or tap the small microphone to speak it).',
          kn: '[[Maps]] ತೆರೆದು ಮೇಲಿರುವ ಬಿಳಿ [[Search here]] ಪಟ್ಟಿ ಒತ್ತಿ. ಸ್ಥಳದ ಹೆಸರು ಟೈಪ್ ಮಾಡಿ (ಅಥವಾ ಮೈಕ್ ಒತ್ತಿ ಹೇಳಿ).',
          hi: '[[Maps]] खोलें और ऊपर सफेद [[Search here]] बॉक्स पर टैप करें। जगह का नाम लिखें (या माइक दबाकर बोलें)।',
          mr: '[[Maps]] उघडा आणि वरच्या [[Search here]] पट्टीवर टॅप करा. ठिकाणाचे नाव लिहा (किंवा माइकने बोला).',
          bn: '[[Maps]] খুলে উপরের সাদা [[Search here]] বক্সে ট্যাপ করুন। জায়গার নাম লিখুন (বা মাইক চেপে বলুন)।',
          ta: '[[Maps]] திறந்து மேலே உள்ள [[Search here]] பட்டையில் இடத்தின் பெயரைத் தட்டச்சு செய்யவும் (அல்லது பேசவும்).',
          gu: '[[Maps]] ખોલો અને ઉપર સફેદ [[Search here]] બૉક્સ પર ટૅપ કરો. જગ્યાનું નામ લખો (અથવા માઈકથી બોલો).'
        }
      },
      {
        stepNumber: 2,
        badge: 'Directions',
        title: {
          en: 'Tap the blue Directions button',
          kn: 'ನೀಲಿ ಬಣ್ಣದ Directions ಬಟನ್ ಒತ್ತಿ',
          hi: 'नीले रंग का Directions बटन दबाएँ',
          mr: 'निळे Directions बटण दाबा',
          bn: 'নীল রঙের Directions বোতামে ট্যাপ করুন',
          ta: 'நீல நிற Directions பொத்தானைத் தட்டவும்',
          gu: 'વાદળી રંગનું Directions બટન દબાવો'
        },
        text: {
          en: 'Once the place card appears at the bottom, tap the blue [[Directions]] button. A blue line shows the safest route and travel time.',
          kn: 'ಕೆಳಗೆ ಸ್ಥಳದ ಮಾಹಿತಿ ಕಾಣಿಸಿದಾಗ, ನೀಲಿ [[Directions]] ಬಟನ್ ಒತ್ತಿ. ನೀಲಿ ರೇಖೆ ನಿಮಗೆ ಸರಿಯಾದ ದಾರಿ ಮತ್ತು ಸಮಯ ತೋರಿಸುತ್ತದೆ.',
          hi: 'नीचे जगह की जानकारी दिखने पर नीला [[Directions]] बटन दबाएँ। नीली लाइन आपको रास्ता और लगने वाला समय दिखाएगी।',
          mr: 'खाली ठिकाणाची माहिती दिसल्यावर निळे [[Directions]] बटण दाबा. निळी रेषा तुम्हाला रस्ता आणि वेळ दाखवेल.',
          bn: 'নিচে জায়গার নাম দেখালে নীল [[Directions]] বোতাম চাপুন। নীল রেখাটি আপনাকে সহজ রাস্তা ও সময় দেখাবে।',
          ta: 'கீழே இடத்தின் விவரம் வந்ததும் நீல [[Directions]] பொத்தானைத் தட்டவும். நீலக் கோடு வழி மற்றும் நேரத்தைக் காட்டும்.',
          gu: 'નીચે જગ્યાનું કાર્ડ દેખાય એટલે વાદળી [[Directions]] બટન દબાવો. વાદળી લીટી તમને રસ્તો અને સમય બતાવશે.'
        }
      },
      {
        stepNumber: 3,
        badge: 'Start',
        title: {
          en: 'Pick Car or Walk, then tap Start',
          kn: 'Car ಅಥವಾ Walk ಆರಿಸಿ Start ಒತ್ತಿ',
          hi: 'Car या Walk चुनें और Start दबाएँ',
          mr: 'Car किंवा Walk निवडा आणि Start दाबा',
          bn: 'Car বা Walk বেছে Start চাপুন',
          ta: 'Car அல்லது Walk தேர்ந்து Start அழுத்தவும்',
          gu: 'Car કે Walk પસંદ કરી Start દબાવો'
        },
        text: {
          en: 'Tap the [[Car]] or [[Walk]] icon at the top, then tap [[Start]]. A calm voice guides you turn by turn until you arrive.',
          kn: 'ಮೇಲೆ [[Car]] ಅಥವಾ [[Walk]] ಐಕಾನ್ ಆರಿಸಿ, ನಂತರ [[Start]] ಒತ್ತಿ. ನೀವು ತಲುಪುವವರೆಗೆ ಶಾಂತ ಧ್ವನಿಯು ತಿರುವುಗಳನ್ನು ಹೇಳುತ್ತದೆ.',
          hi: 'ऊपर [[Car]] या [[Walk]] चुनें, फिर [[Start]] दबाएँ। पहुँचने तक फोन की आवाज़ आपको हर मोड़ बताती रहेगी।',
          mr: 'वर [[Car]] किंवा [[Walk]] चिन्ह निवडा आणि [[Start]] दाबा. पोहोचेपर्यंत शांत आवाज तुम्हाला प्रत्येक वळण सांगेल.',
          bn: 'উপরে [[Car]] বা [[Walk]] আইকন বেছে [[Start]] চাপুন। গন্তব্যে পৌঁছানো পর্যন্ত শান্ত কণ্ঠ আপনাকে পথ দেখাবে।',
          ta: 'மேலே [[Car]] அல்லது [[Walk]] தேர்ந்து [[Start]] தட்டவும். சேரும் வரை குரல் வழிகாட்டி உதவும்.',
          gu: 'ઉપર [[Car]] કે [[Walk]] આઇકન પસંદ કરી [[Start]] દબાવો. પહોંચો ત્યાં સુધી શાંત અવાજ તમને દરેક વળાંક જણાવશે.'
        }
      }
    ],
    safetyTip: {
      en: 'Wait until you are standing safely on the footpath before looking at the map—never look at the phone while crossing a road.',
      kn: 'ರಸ್ತೆ ದಾಟುವಾಗ ಫೋನ್ ನೋಡಬೇಡಿ; ಸುರಕ್ಷಿತವಾಗಿ ಫುಟ್‌ಪಾತ್ ಮೇಲೆ ನಿಂತು ಮಾತ್ರ ನಕ್ಷೆ ನೋಡಿ.',
      hi: 'सड़क पार करते समय फोन न देखें; हमेशा फुटपाथ पर सुरक्षित खड़े होकर ही मैप देखें।',
      mr: 'रस्ता ओलांडताना फोन पाहू नका; नेहमी फुटपाथवर सुरक्षित उभे राहूनच नकाशा पहा.',
      bn: 'রাস্তা পার হওয়ার সময় ফোন দেখবেন না; ফুটপাতে নিরাপদে দাঁড়িয়ে তবেই ম্যাপ দেখুন।',
      ta: 'சாலையைக் கடக்கும்போது போனைப் பார்க்காதீர்கள்; நடைபாதையில் பாதுகாப்பாக நின்று வழியைப் பாருங்கள்.',
      gu: 'રસ્તો ઓળંગતી વખતે ફોન ન જુઓ; હંમેશા ફૂટપાથ પર સુરક્ષિત ઊભા રહીને જ નકશો જુઓ.'
    },
    printableTakeaway: {
      en: 'Open [[Maps]] → [[Search here]] → Tap [[Directions]] → Pick [[Walk]] / [[Car]] → Tap [[Start]].',
      kn: '[[Maps]] ತೆರೆಯಿರಿ → [[Search here]] → [[Directions]] ಒತ್ತಿ → [[Walk]] / [[Car]] → [[Start]] ಒತ್ತಿ.',
      hi: '[[Maps]] खोलें → [[Search here]] → [[Directions]] दबाएँ → [[Walk]] / [[Car]] चुनें → [[Start]] दबाएँ।',
      mr: '[[Maps]] उघडा → [[Search here]] → [[Directions]] दाबा → [[Walk]] / [[Car]] निवडा → [[Start]] दाबा.',
      bn: '[[Maps]] খুলুন → [[Search here]] → [[Directions]] চাপুন → [[Walk]] / [[Car]] → [[Start]] চাপুন।',
      ta: '[[Maps]] → [[Search here]] → [[Directions]] → [[Walk]] / [[Car]] → [[Start]] தட்டவும்.',
      gu: '[[Maps]] ખોલો → [[Search here]] → [[Directions]] દબાવો → [[Walk]] / [[Car]] → [[Start]] દબાવો.'
    }
  },

  {
    id: 'book-cab-auto',
    categoryId: 'daily-services',
    categoryNumber: 4,
    lessonOrder: 10,
    simulatorId: 'book-cab-auto',
    icon: '🛺',
    estimatedMinutes: 4,
    keywords: [
      'book cab', 'book auto', 'uber', 'ola', 'namma yatri', 'taxi', 'rickshaw',
      'ride pin', 'otp ride', 'vehicle number', 'pickup'
    ],
    title: {
      en: 'Booking an Auto or Cab Safely',
      kn: 'ಸುರಕ್ಷಿತವಾಗಿ ಆಟೋ ಅಥವಾ ಕ್ಯಾಬ್ ಬುಕ್ ಮಾಡುವುದು',
      hi: 'सुरक्षित तरीके से ऑटो या कैब बुक करना',
      mr: 'सुरक्षितपणे रिक्षा किंवा कॅब बुक करणे',
      bn: 'নিরাপদে অটো বা ক্যাব বুক করা',
      ta: 'ஆட்டோ அல்லது கார் பாதுகாப்பாக முன்பதிவு செய்தல்',
      gu: 'સુરક્ષિત રીતે રિક્ષા કે કૅબ બુક કરવી'
    },
    summary: {
      en: 'See the exact fare upfront, check the vehicle number, and start your ride safely with a 4-digit Ride PIN.',
      kn: 'ಮುಂಚಿತವಾಗಿಯೇ ದರವನ್ನು ನೋಡಿ, ವಾಹನದ ಸಂಖ್ಯೆಯನ್ನು ಖಚಿತಪಡಿಸಿಕೊಂಡು 4-ಅಂಕಿಯ Ride PIN ಮೂಲಕ ಸುರಕ್ಷಿತವಾಗಿ ಪ್ರಯಾಣಿಸಿ.',
      hi: 'पहले से तय किराया देखें, गाड़ी का नंबर मिलाएँ और 4 अंकों के Ride PIN से सुरक्षित सफर शुरू करें।',
      mr: 'आधीच भाडे पहा, गाडीचा नंबर तपासा आणि 4 अंकी Ride PIN देऊन सुरक्षित प्रवास सुरू करा.',
      bn: 'আগে থেকেই ভাড়া দেখে নিন, গাড়ির নম্বর মিলিয়ে নিন এবং ৪ সংখ্যার Ride PIN দিয়ে নিরাপদে যাত্রা শুরু করুন।',
      ta: 'கட்டணத்தை முன்பே பார்த்து, வாகன எண்ணைச் சரிபார்த்து, 4 இலக்க Ride PIN மூலம் பாதுகாப்பாகப் பயணியுங்கள்.',
      gu: 'પહેલાંથી જ ભાડું જુઓ, ગાડીનો નંબર તપાસો અને 4 અંકના Ride PIN વડે સુરક્ષિત મુસાફરી કરો.'
    },
    steps: [
      {
        stepNumber: 1,
        badge: 'Where to?',
        title: {
          en: 'Enter where you want to go',
          kn: 'ನೀವು ಹೋಗಬೇಕಾದ ಸ್ಥಳವನ್ನು ನಮೂದಿಸಿ',
          hi: 'जहाँ जाना है वह जगह चुनें',
          mr: 'तुम्हाला कुठे जायचे आहे ते निवडा',
          bn: 'আপনি কোথায় যেতে চান তা লিখুন',
          ta: 'நீங்கள் செல்ல வேண்டிய இடத்தை உள்ளிடவும்',
          gu: 'તમારે જ્યાં જવું હોય તે જગ્યા પસંદ કરો'
        },
        text: {
          en: 'Open the ride app, confirm your pickup spot ("Home"), and tap [[Where to?]] to pick your destination like Railway Station.',
          kn: 'ರೈಡ್ ಆ್ಯಪ್ ತೆರೆದು ನಿಮ್ಮ ಪಿಕಪ್ ಸ್ಥಳವನ್ನು ಖಚಿತಪಡಿಸಿ, ನಂತರ [[Where to?]] ಒತ್ತಿ ನೀವು ಹೋಗಬೇಕಾದ ಸ್ಥಳವನ್ನು ಆರಿಸಿ.',
          hi: 'राइड ऐप खोलकर अपनी पिकअप जगह पक्की करें, फिर [[Where to?]] पर टैप करके रेलवे स्टेशन या अपनी मंजिल चुनें।',
          mr: 'राइड अ‍ॅप उघडून तुमचे पिकअप ठिकाण तपासा आणि [[Where to?]] वर टॅप करून तुम्हाला जायचे ते ठिकाण निवडा.',
          bn: 'রাইড অ্যাপ খুলে আপনার পিকআপ ঠিকানা দেখে নিন, তারপর [[Where to?]]-তে ট্যাপ করে গন্তব্য বেছে নিন।',
          ta: 'பயண செயலியைத் திறந்து, புறப்படும் இடத்தை உறுதிசெய்து, [[Where to?]] தட்டிச் சேருமிடத்தைத் தேர்ந்தெடுக்கவும்.',
          gu: 'રાઈડ ઍપ ખોલી તમારું પિકઅપ સરનામું તપાસો, પછી [[Where to?]] પર ટૅપ કરી તમારું ગંતવ્ય પસંદ કરો.'
        }
      },
      {
        stepNumber: 2,
        badge: 'Book Auto',
        title: {
          en: 'Check the fare and tap Book Auto or Book Cab',
          kn: 'ದರ ನೋಡಿ Book Auto ಅಥವಾ Book Cab ಒತ್ತಿ',
          hi: 'किराया देखकर Book Auto या Book Cab दबाएँ',
          mr: 'भाडे पाहून Book Auto किंवा Book Cab दाबा',
          bn: 'ভাড়া দেখে নিয়ে Book Auto বা Book Cab চাপুন',
          ta: 'கட்டணத்தைப் பார்த்து Book Auto அல்லது Book Cab தட்டவும்',
          gu: 'ભાડું જોઈને Book Auto અથવા Book Cab દબાવો'
        },
        text: {
          en: 'Look at the fixed price shown next to [[Auto]] or [[Cab]]. Tap the option you prefer and press [[Book Auto]] (you can pay in Cash).',
          kn: '[[Auto]] ಅಥವಾ [[Cab]] ಪಕ್ಕದಲ್ಲಿ ತೋರಿಸಿದ ದರವನ್ನು ನೋಡಿ. ನಿಮಗೆ ಬೇಕಾದ್ದನ್ನು ಆರಿಸಿ [[Book Auto]] ಒತ್ತಿ.',
          hi: '[[Auto]] या [[Cab]] के पास लिखा पक्का किराया देखें। अपनी पसंद चुनकर [[Book Auto]] दबाएँ (आप नकद भी दे सकते हैं)।',
          mr: '[[Auto]] किंवा [[Cab]] समोरील ठरलेले भाडे पहा. तुमचा पर्याय निवडून [[Book Auto]] दाबा (रोख पैसेही देऊ शकता).',
          bn: '[[Auto]] বা [[Cab]]-এর পাশে লেখা নির্দিষ্ট ভাড়াটি দেখুন। পছন্দেরটি বেছে [[Book Auto]] চাপুন (নগদেও দিতে পারবেন)।',
          ta: '[[Auto]] அல்லது [[Cab]] அருகே காட்டப்படும் கட்டணத்தைப் பார்த்து, விருப்பமானதைத் தேர்ந்து [[Book Auto]] தட்டவும்.',
          gu: '[[Auto]] કે [[Cab]] સામે બતાવેલું ચોક્કસ ભાડું જુઓ. પસંદગી કરીને [[Book Auto]] દબાવો (રોકડ પણ આપી શકાય).'
        }
      },
      {
        stepNumber: 3,
        badge: 'Ride PIN',
        title: {
          en: 'Match the vehicle number and share your Ride PIN',
          kn: 'ವಾಹನ ಸಂಖ್ಯೆ ತಾಳೆ ಮಾಡಿ ನಿಮ್ಮ Ride PIN ಹೇಳಿ',
          hi: 'गाड़ी का नंबर मिलाएँ और ड्राइवर को Ride PIN बताएँ',
          mr: 'गाडीचा नंबर तपासा आणि ड्रायव्हरला Ride PIN सांगा',
          bn: 'গাড়ির নম্বর মিলিয়ে ড্রাইভারকে Ride PIN বলুন',
          ta: 'வாகன எண்ணைச் சரிபார்த்து ஓட்டுநரிடம் Ride PIN சொல்லவும்',
          gu: 'ગાડીનો નંબર મેળવો અને ડ્રાઈવરને Ride PIN આપો'
        },
        text: {
          en: 'Before sitting inside, match the [[Vehicle Number]] plate on the screen with the real vehicle, then tell the driver your 4-digit [[Ride PIN]].',
          kn: 'ಒಳಗೆ ಕೂರುವ ಮೊದಲು ಪರದೆಯಲ್ಲಿರುವ [[Vehicle Number]] ಅನ್ನು ಗಾಡಿಯ ನಂಬರ್ ಪ್ಲೇಟ್ ಜೊತೆ ಹೋಲಿಸಿ, ನಂತರ 4-ಅಂಕಿಯ [[Ride PIN]] ಹೇಳಿ.',
          hi: 'गाड़ी में बैठने से पहले स्क्रीन पर लिखा [[Vehicle Number]] असली गाड़ी की प्लेट से मिलाएँ, फिर 4 अंकों का [[Ride PIN]] बताएँ।',
          mr: 'गाडीत बसण्यापूर्वी स्क्रीनवरील [[Vehicle Number]] खऱ्या गाडीच्या नंबर प्लेटशी जुळवा, मग 4 अंकी [[Ride PIN]] सांगा.',
          bn: 'গাড়িতে ওঠার আগে স্ক্রিনের [[Vehicle Number]] আসল গাড়ির নম্বরের সাথে মিলিয়ে নিন, তারপর ৪ সংখ্যার [[Ride PIN]] দিন।',
          ta: 'வாகனத்தில் ஏறும் முன் திரையில் உள்ள [[Vehicle Number]] சரியானதா எனப் பார்த்து, உங்கள் 4 இலக்க [[Ride PIN]]-ஐக் கூறவும்.',
          gu: 'ગાડીમાં બેસતા પહેલાં સ્ક્રીન પરનો [[Vehicle Number]] અસલી ગાડી સાથે મેળવો, પછી 4 અંકનો [[Ride PIN]] જણાવો.'
        }
      }
    ],
    safetyTip: {
      en: 'Only share your 4-digit [[Ride PIN]] AFTER you verify the [[Vehicle Number]] and get inside the cab or auto.',
      kn: '[[Vehicle Number]] ಸರಿಯಾಗಿದೆಯೇ ಎಂದು ನೋಡಿ ಒಳಗೆ ಕುಳಿತ ನಂತರವೇ 4-ಅಂಕಿಯ [[Ride PIN]] ಹೇಳಿ.',
      hi: '[[Vehicle Number]] मिलाने और गाड़ी के पास आने के बाद ही अपना 4 अंकों का [[Ride PIN]] बताएँ।',
      mr: '[[Vehicle Number]] तपासल्यानंतर आणि गाडीत बसल्यानंतरच तुमचा 4 अंकी [[Ride PIN]] सांगा.',
      bn: '[[Vehicle Number]] মিলিয়ে গাড়িতে ওঠার পরই কেবল আপনার ৪ সংখ্যার [[Ride PIN]] ড্রাইভারকে বলবেন।',
      ta: '[[Vehicle Number]] உறுதிசெய்த பின்னரே உங்கள் 4 இலக்க [[Ride PIN]]-ஐ ஓட்டுநரிடம் தெரிவிக்கவும்.',
      gu: '[[Vehicle Number]] તપાસ્યા પછી અને ગાડીમાં બેઠા પછી જ તમારો 4 અંકનો [[Ride PIN]] જણાવો.'
    },
    printableTakeaway: {
      en: 'Tap [[Where to?]] → Pick [[Auto]]/[[Cab]] → Tap [[Book Auto]] → Match [[Vehicle Number]] → Share [[Ride PIN]].',
      kn: '[[Where to?]] ಒತ್ತಿ → [[Auto]]/[[Cab]] ಆರಿಸಿ → [[Book Auto]] → [[Vehicle Number]] ಹೋಲಿಸಿ → [[Ride PIN]] ಹೇಳಿ.',
      hi: '[[Where to?]] दबाएँ → [[Auto]]/[[Cab]] चुनें → [[Book Auto]] → [[Vehicle Number]] मिलाएँ → [[Ride PIN]] बताएँ।',
      mr: '[[Where to?]] दाबा → [[Auto]]/[[Cab]] निवडा → [[Book Auto]] → [[Vehicle Number]] पहा → [[Ride PIN]] सांगा.',
      bn: '[[Where to?]] চাপুন → [[Auto]]/[[Cab]] বাছুন → [[Book Auto]] → [[Vehicle Number]] মেলান → [[Ride PIN]] দিন।',
      ta: '[[Where to?]] → [[Auto]]/[[Cab]] → [[Book Auto]] → [[Vehicle Number]] சரிபார் → [[Ride PIN]].',
      gu: '[[Where to?]] → [[Auto]]/[[Cab]] પસંદ કરો → [[Book Auto]] → [[Vehicle Number]] મેળવો → [[Ride PIN]] આપો.'
    }
  },

  {
    id: 'order-medicines-groceries',
    categoryId: 'daily-services',
    categoryNumber: 4,
    lessonOrder: 11,
    simulatorId: 'order-medicines-groceries',
    icon: '💊',
    estimatedMinutes: 4,
    keywords: [
      'medicines', 'groceries', 'order online', 'pharmacy', 'milk', 'vegetables',
      'cash on delivery', 'add to cart', 'place order', 'home delivery'
    ],
    title: {
      en: 'Ordering Medicines & Groceries Safely',
      kn: 'ಔಷಧಿ ಮತ್ತು ದಿನಸಿಗಳನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಆರ್ಡರ್ ಮಾಡುವುದು',
      hi: 'दवाइयाँ और राशन सुरक्षित तरीके से घर मँगाना',
      mr: 'औषधे आणि किराणा सुरक्षितपणे घरपोच मागवणे',
      bn: 'ওষুধ ও মুদিখানা নিরাপদে অনলাইনে অর্ডার করা',
      ta: 'மருந்து மற்றும் மளிகை பொருட்களைப் பாதுகாப்பாக ஆர்டர் செய்தல்',
      gu: 'દવાઓ અને કરિયાણું સુરક્ષિત રીતે ઘરે મંગાવવું'
    },
    summary: {
      en: 'Get daily medicines, milk, or vegetables delivered to your door—and pay comfortably with Cash on Delivery when it arrives.',
      kn: 'ದಿನನಿತ್ಯದ ಔಷಧಿ, ಹಾಲು ಅಥವಾ ತರಕಾರಿಗಳನ್ನು ಮನೆ ಬಾಗಿಲಿಗೆ ತರಿಸಿ, ಬಂದ ಮೇಲೆ Cash on Delivery ಮೂಲಕ ಪಾವತಿಸಿ.',
      hi: 'रोज़ की दवाइयाँ, दूध या सब्ज़ी घर बैठे मँगाएँ और सामान हाथ में आने पर Cash on Delivery से पैसे दें।',
      mr: 'रोजची औषधे, दूध किंवा भाजीपाला घरपोच मागवा आणि वस्तू हातात आल्यावर Cash on Delivery ने पैसे द्या.',
      bn: 'দৈনন্দিন ওষুধ, দুধ বা সবজি বাড়িতে আনান এবং জিনিস হাতে পাওয়ার পর Cash on Delivery-তে দাম দিন।',
      ta: 'தினசரி மருந்து, பால் அல்லது காய்கறிகளை வீட்டிற்கு வரவழைத்து, கைக்கு வந்ததும் Cash on Delivery மூலம் பணம் செலுத்துங்கள்.',
      gu: 'રોજિંદી દવાઓ, દૂધ કે શાકભાજી ઘરે મંગાવો અને સામાન હાથમાં આવે ત્યારે Cash on Delivery થી પૈસા ચૂકવો.'
    },
    steps: [
      {
        stepNumber: 1,
        badge: 'Add',
        title: {
          en: 'Search for items and tap Add',
          kn: 'ಬೇಕಾದ ವಸ್ತುವನ್ನು ಹುಡುಕಿ Add ಒತ್ತಿ',
          hi: 'ज़रूरी सामान खोजें और Add दबाएँ',
          mr: 'हव्या असलेल्या वस्तू शोधून Add दाबा',
          bn: 'দরকারি জিনিস খুঁজে Add চাপুন',
          ta: 'தேவையான பொருளைத் தேடி Add தட்டவும்',
          gu: 'જરૂરી વસ્તુ શોધીને Add દબાવો'
        },
        text: {
          en: 'Search for your medicine or grocery item and tap the [[Add]] button next to it. A small number shows it is waiting in your basket.',
          kn: 'ನಿಮಗೆ ಬೇಕಾದ ಔಷಧಿ ಅಥವಾ ದಿನಸಿ ಹುಡುಕಿ ಅದರ ಪಕ್ಕದ [[Add]] ಬಟನ್ ಒತ್ತಿ. ಅದು ನಿಮ್ಮ ಬುಟ್ಟಿಗೆ ಸೇರುತ್ತದೆ.',
          hi: 'अपनी दवाई या सामान का नाम खोजें और उसके पास [[Add]] बटन दबाएँ। यह आपकी टोकरी में जुड़ जाएगा।',
          mr: 'तुम्हाला हवे असलेले औषध किंवा सामान शोधा आणि त्यापुढील [[Add]] बटण दाबा. ते तुमच्या पिशवीत जमा होईल.',
          bn: 'আপনার ওষুধ বা জিনিসটি খুঁজে পাশে [[Add]] বোতামে ট্যাপ করুন। এটি আপনার ঝুলিতে যোগ হয়ে যাবে।',
          ta: 'உங்கள் மருந்து அல்லது பொருளைத் தேடி அருகிலுள்ள [[Add]] பொத்தானைத் தட்டவும். அது கூடையில் சேரும்.',
          gu: 'તમારી દવા કે કરિયાણું શોધીને તેની બાજુમાં [[Add]] બટન દબાવો. તે તમારી ટોપલીમાં ઉમેરાઈ જશે.'
        }
      },
      {
        stepNumber: 2,
        badge: 'View Cart',
        title: {
          en: 'Tap View Cart and check your address',
          kn: 'View Cart ಒತ್ತಿ ನಿಮ್ಮ ವಿಳಾಸ ಪರಿಶೀಲಿಸಿ',
          hi: 'View Cart दबाएँ और अपना पता जाँच लें',
          mr: 'View Cart दाबा आणि तुमचा पत्ता तपासा',
          bn: 'View Cart চেপে আপনার ঠিকানা দেখে নিন',
          ta: 'View Cart தட்டி உங்கள் முகவரியைச் சரிபார்க்கவும்',
          gu: 'View Cart દબાવી તમારું સરનામું ચકાસો'
        },
        text: {
          en: 'Tap [[View Cart]] at the bottom to check your items, total price, and home address so nothing is wrong.',
          kn: 'ಕೆಳಗಿರುವ [[View Cart]] ಒತ್ತಿ ನಿಮ್ಮ ವಸ್ತುಗಳು, ಒಟ್ಟು ಬೆಲೆ ಮತ್ತು ಮನೆಯ ವಿಳಾಸ ಸರಿಯಿದೆಯೇ ಎಂದು ನೋಡಿ.',
          hi: 'नीचे [[View Cart]] पर टैप करके सामान, कुल कीमत और अपना घर का पता एक बार ध्यान से देख लें।',
          mr: 'खालील [[View Cart]] वर टॅप करून वस्तू, एकूण रक्कम आणि घराचा पत्ता बरोबर आहे का पहा.',
          bn: 'নিচে [[View Cart]]-এ ট্যাপ করে জিনিসের তালিকা, মোট দাম এবং বাড়ির ঠিকানা ঠিক আছে কিনা দেখে নিন।',
          ta: 'கீழே [[View Cart]] தட்டிப் பொருட்கள், மொத்த விலை மற்றும் வீட்டு முகவரியைச் சரிபார்க்கவும்.',
          gu: 'નીચે [[View Cart]] પર ટૅપ કરીને વસ્તુઓ, કુલ કિંમત અને ઘરનું સરનામું બરાબર છે કે નહીં તે જોઈ લો.'
        }
      },
      {
        stepNumber: 3,
        badge: 'Cash on Delivery',
        title: {
          en: 'Choose Cash on Delivery and tap Place Order',
          kn: 'Cash on Delivery ಆರಿಸಿ Place Order ಒತ್ತಿ',
          hi: 'Cash on Delivery चुनें और Place Order दबाएँ',
          mr: 'Cash on Delivery निवडा आणि Place Order दाबा',
          bn: 'Cash on Delivery বেছে Place Order চাপুন',
          ta: 'Cash on Delivery தேர்ந்து Place Order அழுத்தவும்',
          gu: 'Cash on Delivery પસંદ કરી Place Order દબાવો'
        },
        text: {
          en: 'Select [[Cash on Delivery]] (Pay when order arrives) and tap [[Place Order]]. No card or PIN is needed now—you pay only after checking the bag!',
          kn: '[[Cash on Delivery]] ಆರಿಸಿ [[Place Order]] ಒತ್ತಿ. ಈಗ ಯಾವುದೇ ಕಾರ್ಡ್ ಅಥವಾ PIN ಬೇಕಿಲ್ಲ—ಸಾಮಾನು ಬಂದ ಮೇಲೆ ಪಾವತಿಸಿ!',
          hi: '[[Cash on Delivery]] चुनें और [[Place Order]] दबाएँ। अभी कोई कार्ड या PIN नहीं डालना है—सामान मिलने के बाद ही पैसे दें!',
          mr: '[[Cash on Delivery]] निवडा आणि [[Place Order]] दाबा. आत्ता कोणताही PIN लागत नाही—सामान आल्यावरच पैसे द्या!',
          bn: '[[Cash on Delivery]] বেছে [[Place Order]] চাপুন। এখন কোনো কার্ড বা PIN লাগবে না—জিনিস হাতে পেয়ে দাম দেবেন!',
          ta: '[[Cash on Delivery]] தேர்ந்து [[Place Order]] தட்டவும். இப்போது PIN தேவையில்லை—பொருள் வந்ததும் பணம் தரலாம்!',
          gu: '[[Cash on Delivery]] પસંદ કરી [[Place Order]] દબાવો. અત્યારે કોઈ કાર્ડ કે PIN ની જરૂર નથી—સામાન આવે પછી જ પૈસા આપો!'
        }
      }
    ],
    safetyTip: {
      en: 'Only buy medicines from well-known pharmacy apps, and check the expiry date on the packet when it arrives.',
      kn: 'ಪ್ರಸಿದ್ಧ ಫಾರ್ಮಸಿ ಆ್ಯಪ್‌ಗಳಿಂದ ಮಾತ್ರ ಔಷಧಿ ತರಿಸಿ, ಮತ್ತು ಬಂದಾಗ ಪ್ಯಾಕೆಟ್ ಮೇಲಿನ ಎಕ್ಸ್‌ಪೈರಿ ದಿನಾಂಕ ನೋಡಿ.',
      hi: 'दवाइयाँ केवल जानी-मानी फार्मेसी ऐप से ही मँगाएँ और पैकेट मिलने पर उसकी एक्सपायरी डेट ज़रूर देखें।',
      mr: 'औषधे फक्त प्रसिद्ध फार्मसी अ‍ॅपवरूनच मागवा आणि पॅकेट आल्यावर एक्सपायरी तारीख तपासा.',
      bn: 'শুধুমাত্র পরিচিত ফার্মেসি অ্যাপ থেকেই ওষুধ অর্ডার করুন এবং হাতে পেয়ে মেয়াদ শেষের তারিখ দেখে নিন।',
      ta: 'நம்பகமான மருந்தக செயலிகளில் மட்டுமே மருந்து வாங்குங்கள்; வந்ததும் காலாவதி தேதியைச் சரிபாருங்கள்.',
      gu: 'દવાઓ ફક્ત જાણીતી ફાર્મસી ઍપ પરથી જ મંગાવો અને પૅકેટ આવે ત્યારે એક્સપાયરી તારીખ જરૂર જુઓ.'
    },
    printableTakeaway: {
      en: 'Search item → Tap [[Add]] → [[View Cart]] → Choose [[Cash on Delivery]] → Tap [[Place Order]].',
      kn: 'ವಸ್ತು ಹುಡುಕಿ → [[Add]] ಒತ್ತಿ → [[View Cart]] → [[Cash on Delivery]] ಆರಿಸಿ → [[Place Order]] ಒತ್ತಿ.',
      hi: 'सामान खोजें → [[Add]] दबाएँ → [[View Cart]] → [[Cash on Delivery]] चुनें → [[Place Order]] दबाएँ।',
      mr: 'वस्तू शोधा → [[Add]] दाबा → [[View Cart]] → [[Cash on Delivery]] निवडा → [[Place Order]] दाबा.',
      bn: 'জিনিস খুঁজুন → [[Add]] চাপুন → [[View Cart]] → [[Cash on Delivery]] বাছুন → [[Place Order]] চাপুন।',
      ta: 'பொருள் தேடு → [[Add]] → [[View Cart]] → [[Cash on Delivery]] → [[Place Order]] தட்டவும்.',
      gu: 'વસ્તુ શોધો → [[Add]] દબાવો → [[View Cart]] → [[Cash on Delivery]] ચૂંટો → [[Place Order]] દબાવો.'
    }
  },

  {
    id: 'digilocker-ids',
    categoryId: 'daily-services',
    categoryNumber: 4,
    lessonOrder: 12,
    simulatorId: 'digilocker-ids',
    icon: '🪪',
    estimatedMinutes: 4,
    keywords: [
      'digilocker', 'aadhaar', 'aadhar', 'pan card', 'health id', 'abha', 'documents',
      'issued documents', 'government id', 'official id', 'driving licence'
    ],
    title: {
      en: 'Viewing Aadhaar & Health IDs in DigiLocker',
      kn: 'DigiLocker ನಲ್ಲಿ ಆಧಾರ್ ಮತ್ತು ಹೆಲ್ತ್ ಐಡಿ ನೋಡುವುದು',
      hi: 'DigiLocker में आधार और हेल्थ आईडी देखना',
      mr: 'DigiLocker मध्ये आधार आणि हेल्थ आयडी पाहणे',
      bn: 'DigiLocker-এ আধার ও হেলথ আইডি দেখা',
      ta: 'DigiLocker-ல் ஆதார் மற்றும் ஹெல்த் ஐடி பார்த்தல்',
      gu: 'DigiLocker માં આધાર અને હેલ્થ આઈડી જોવું'
    },
    summary: {
      en: 'Keep official digital copies of your Aadhaar, PAN, and ABHA Health ID safely on your phone—accepted at airports, trains, and hospitals.',
      kn: 'ನಿಮ್ಮ ಆಧಾರ್, ಪ್ಯಾನ್ ಮತ್ತು ABHA ಹೆಲ್ತ್ ಐಡಿಯ ಅಧಿಕೃತ ಡಿಜಿಟಲ್ ಪ್ರತಿಗಳನ್ನು ಫೋನ್‌ನಲ್ಲಿ ಸುರಕ್ಷಿತವಾಗಿ ಇಟ್ಟುಕೊಳ್ಳಿ.',
      hi: 'अपने आधार, पैन और ABHA हेल्थ आईडी की असली डिजिटल कॉपी फोन में सुरक्षित रखें—जो हर अस्पताल और सफर में मान्य है।',
      mr: 'तुमच्या आधार, पॅन आणि ABHA हेल्थ आयडीची अधिकृत डिजिटल प्रत फोनमध्ये ठेवा—ती सर्वत्र ग्राह्य धरली जाते.',
      bn: 'আপনার আধার, প্যান এবং ABHA হেলথ আইডির সরকারি ডিজিটাল কপি ফোনে সুরক্ষিত রাখুন—যা হাসপাতাল ও ভ্রমণে গ্রহণযোগ্য।',
      ta: 'உங்கள் ஆதார், பான் மற்றும் ABHA ஹெல்த் ஐடியின் அதிகாரப்பூர்வ நகல்களை போனிலேயே பாதுகாப்பாக வைத்திருங்கள்.',
      gu: 'તમારા આધાર, પાન અને ABHA હેલ્થ આઈડીની અધિકૃત ડિજિટલ નકલ ફોનમાં સુરક્ષિત રાખો—જે દરેક જગ્યાએ માન્ય છે.'
    },
    steps: [
      {
        stepNumber: 1,
        badge: 'Issued Documents',
        title: {
          en: 'Open DigiLocker and tap Issued Documents',
          kn: 'DigiLocker ತೆರೆದು Issued Documents ಒತ್ತಿ',
          hi: 'DigiLocker खोलें और Issued Documents दबाएँ',
          mr: 'DigiLocker उघडा आणि Issued Documents वर टॅप करा',
          bn: 'DigiLocker খুলে Issued Documents-এ ট্যাপ করুন',
          ta: 'DigiLocker திறந்து Issued Documents என்பதைத் தட்டவும்',
          gu: 'DigiLocker ખોલીને Issued Documents પર ટૅપ કરો'
        },
        text: {
          en: 'Open [[DigiLocker]] and tap [[Issued Documents]] (or [[Issued]] at the bottom). Your saved government cards appear in a neat list.',
          kn: '[[DigiLocker]] ತೆರೆದು [[Issued Documents]] ಒತ್ತಿ. ನಿಮ್ಮ ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಕಾರ್ಡುಗಳ ಪಟ್ಟಿ ಕಾಣಿಸುತ್ತದೆ.',
          hi: '[[DigiLocker]] खोलकर [[Issued Documents]] (या नीचे [[Issued]]) पर टैप करें। आपके सभी सरकारी कार्ड एक साफ सूची में दिखेंगे।',
          mr: '[[DigiLocker]] उघडून [[Issued Documents]] वर टॅप करा. तुमची सर्व सरकारी ओळखपत्रे एका यादीत दिसतील.',
          bn: '[[DigiLocker]] খুলে [[Issued Documents]]-এ ট্যাপ করুন। আপনার সমস্ত সরকারি কার্ড তালিকায় দেখা যাবে।',
          ta: '[[DigiLocker]] திறந்து [[Issued Documents]] தட்டவும். உங்கள் அரசாங்க அடையாள அட்டைகள் வரிசையாகத் தெரியும்.',
          gu: '[[DigiLocker]] ખોલીને [[Issued Documents]] પર ટૅપ કરો. તમારા બધા સરકારી કાર્ડ યાદીમાં દેખાશે.'
        }
      },
      {
        stepNumber: 2,
        badge: 'Aadhaar Card',
        title: {
          en: 'Tap Aadhaar Card or ABHA Health ID',
          kn: 'Aadhaar Card ಅಥವಾ ABHA Health ID ಒತ್ತಿ',
          hi: 'Aadhaar Card या ABHA Health ID पर टैप करें',
          mr: 'Aadhaar Card किंवा ABHA Health ID वर टॅप करा',
          bn: 'Aadhaar Card বা ABHA Health ID-তে ট্যাপ করুন',
          ta: 'Aadhaar Card அல்லது ABHA Health ID-ஐத் தட்டவும்',
          gu: 'Aadhaar Card અથવા ABHA Health ID પર ટૅપ કરો'
        },
        text: {
          en: 'Tap [[Aadhaar Card]] (or [[ABHA Health ID]]). Your verified ID opens immediately with the official green tick.',
          kn: '[[Aadhaar Card]] (ಅಥವಾ [[ABHA Health ID]]) ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ. ಅಧಿಕೃತ ಹಸಿರು ಗುರುತಿನೊಂದಿಗೆ ನಿಮ್ಮ ಕಾರ್ಡ್ ತೆರೆಯುತ್ತದೆ.',
          hi: '[[Aadhaar Card]] (या [[ABHA Health ID]]) पर टैप करें। आपका असली डिजिटल कार्ड तुरंत स्क्रीन पर खुल जाएगा।',
          mr: '[[Aadhaar Card]] (किंवा [[ABHA Health ID]]) वर टॅप करा. तुमचे अधिकृत डिजिटल कार्ड लगेच उघडेल.',
          bn: '[[Aadhaar Card]] (বা [[ABHA Health ID]])-তে ট্যাপ করুন। সরকারি সিলমোহরসহ আপনার কার্ডটি সাথে সাথে খুলে যাবে।',
          ta: '[[Aadhaar Card]] (அல்லது [[ABHA Health ID]]) தட்டவும். அங்கீகரிக்கப்பட்ட உங்கள் அட்டை உடனே திறக்கும்.',
          gu: '[[Aadhaar Card]] (અથવા [[ABHA Health ID]]) પર ટૅપ કરો. તમારું માન્ય ડિજિટલ કાર્ડ તરત ખુલી જશે.'
        }
      },
      {
        stepNumber: 3,
        badge: 'Download',
        title: {
          en: 'Show the screen or tap Download PDF if needed',
          kn: 'ಪರದೆ ತೋರಿಸಿ ಅಥವಾ ಬೇಕಿದ್ದರೆ Download ಒತ್ತಿ',
          hi: 'स्क्रीन दिखाएँ या ज़रूरत हो तो Download दबाएँ',
          mr: 'स्क्रीन दाखवा किंवा हवे असल्यास Download दाबा',
          bn: 'স্ক্রিন দেখান অথবা প্রয়োজনে Download চাপুন',
          ta: 'திரையைக் காட்டவும் அல்லது Download தட்டவும்',
          gu: 'સ્ક્રીન બતાવો અથવા જરૂર હોય તો Download દબાવો'
        },
        text: {
          en: 'You can show this screen directly at counters, or tap [[Download]] (the three dots) to save a PDF copy for printing.',
          kn: 'ನೀವು ಈ ಪರದೆಯನ್ನು ನೇರವಾಗಿ ಕೌಂಟರ್‌ನಲ್ಲಿ ತೋರಿಸಬಹುದು, ಅಥವಾ ಪ್ರಿಂಟ್ ತೆಗೆಯಲು [[Download]] ಒತ್ತಿ PDF ಉಳಿಸಬಹುದು.',
          hi: 'आप यही स्क्रीन सीधे टिकट या अस्पताल काउंटर पर दिखा सकते हैं, या प्रिंट के लिए [[Download]] दबाकर PDF सेव कर सकते हैं।',
          mr: 'तुम्ही ही स्क्रीन थेट काउंटरवर दाखवू शकता, किंवा प्रिंटसाठी [[Download]] दाबून PDF सेव्ह करू शकता.',
          bn: 'আপনি সরাসরি কাউন্টারে এই স্ক্রিনটি দেখাতে পারেন, অথবা প্রিন্ট করার জন্য [[Download]] চেপে PDF সেভ করতে পারেন।',
          ta: 'இந்தத் திரையை நேரடியாகக் கவுண்டரில் காட்டலாம், அல்லது [[Download]] தட்டி PDF-ஆகச் சேமிக்கலாம்.',
          gu: 'તમે આ સ્ક્રીન સીધી કાઉન્ટર પર બતાવી શકો છો, અથવા પ્રિન્ટ માટે [[Download]] દબાવી PDF સેવ કરી શકો છો.'
        }
      }
    ],
    safetyTip: {
      en: 'Only install the official [[DigiLocker]] app by the Government of India, and keep your 6-digit [[Security PIN]] private.',
      kn: 'ಭಾರತ ಸರ್ಕಾರದ ಅಧಿಕೃತ [[DigiLocker]] ಆ್ಯಪ್ ಮಾತ್ರ ಬಳಸಿ ಮತ್ತು ನಿಮ್ಮ 6-ಅಂಕಿಯ [[Security PIN]] ಗೌಪ್ಯವಾಗಿಡಿ.',
      hi: 'केवल भारत सरकार का असली [[DigiLocker]] ऐप ही उपयोग करें और अपना 6 अंकों का [[Security PIN]] किसी को न बताएँ।',
      mr: 'फक्त भारत सरकारचे अधिकृत [[DigiLocker]] अ‍ॅपच वापरा आणि तुमचा 6 अंकी [[Security PIN]] कोणालाही सांगू नका.',
      bn: 'শুধু ভারত সরকারের আসল [[DigiLocker]] অ্যাপ ব্যবহার করুন এবং আপনার ৬ সংখ্যার [[Security PIN]] গোপন রাখুন।',
      ta: 'இந்திய அரசின் அதிகாரப்பூர்வ [[DigiLocker]] செயலியை மட்டுமே பயன்படுத்துங்கள்; உங்கள் 6 இலக்க [[Security PIN]]-ஐ ரகசியமாக வையுங்கள்.',
      gu: 'ફક્ત ભારત સરકારની અધિકૃત [[DigiLocker]] ઍપ જ વાપરો અને તમારો 6 અંકનો [[Security PIN]] ગુપ્ત રાખો.'
    },
    printableTakeaway: {
      en: 'Open [[DigiLocker]] → Tap [[Issued Documents]] → Tap [[Aadhaar Card]] or [[ABHA Health ID]].',
      kn: '[[DigiLocker]] ತೆರೆಯಿರಿ → [[Issued Documents]] → [[Aadhaar Card]] ಅಥವಾ [[ABHA Health ID]] ಒತ್ತಿ.',
      hi: '[[DigiLocker]] खोलें → [[Issued Documents]] → [[Aadhaar Card]] या [[ABHA Health ID]] दबाएँ।',
      mr: '[[DigiLocker]] उघडा → [[Issued Documents]] → [[Aadhaar Card]] किंवा [[ABHA Health ID]] दाबा.',
      bn: '[[DigiLocker]] খুলুন → [[Issued Documents]] → [[Aadhaar Card]] বা [[ABHA Health ID]] চাপুন।',
      ta: '[[DigiLocker]] → [[Issued Documents]] → [[Aadhaar Card]] அல்லது [[ABHA Health ID]] தட்டவும்.',
      gu: '[[DigiLocker]] ખોલો → [[Issued Documents]] → [[Aadhaar Card]] કે [[ABHA Health ID]] દબાવો.'
    }
  },

  {
    id: 'read-translate-web',
    categoryId: 'daily-services',
    categoryNumber: 4,
    lessonOrder: 13,
    simulatorId: 'read-translate-web',
    icon: '📰',
    estimatedMinutes: 3,
    keywords: [
      'translate', 'read web page', 'chrome', 'english to hindi', 'kannada', 'marathi',
      'bengali', 'tamil', 'gujarati', 'article', 'font size', 'simplify view'
    ],
    title: {
      en: 'Reading & Translating Web Pages',
      kn: 'ವೆಬ್ ಪುಟಗಳನ್ನು ಓದುವುದು ಮತ್ತು ಕನ್ನಡಕ್ಕೆ ಅನುವಾದಿಸುವುದು',
      hi: 'वेब पेज पढ़ना और अपनी भाषा में अनुवाद करना',
      mr: 'वेब पेज वाचणे आणि आपल्या भाषेत भाषांतर करणे',
      bn: 'ওয়েব পেজ পড়া ও নিজের ভাষায় অনুবাদ করা',
      ta: 'இணையப் பக்கங்களைப் படித்தல் மற்றும் மொழிபெயர்த்தல்',
      gu: 'વેબ પેજ વાંચવું અને પોતાની ભાષામાં અનુવાદ કરવો'
    },
    summary: {
      en: 'Turn any English news article or health page into your own mother tongue with larger, comfortable reading text.',
      kn: 'ಯಾವುದೇ ಇಂಗ್ಲಿಷ್ ಸುದ್ದಿ ಅಥವಾ ಆರೋಗ್ಯ ಲೇಖನವನ್ನು ನಿಮ್ಮ ಮಾತೃಭಾಷೆಗೆ ತಿರುಗಿಸಿ ದೊಡ್ಡ ಅಕ್ಷರಗಳಲ್ಲಿ ಆರಾಮವಾಗಿ ಓದಿ.',
      hi: 'किसी भी अंग्रेजी खबर या सेहत वाले लेख को एक टैप में अपनी भाषा और बड़े अक्षरों में बदलकर आराम से पढ़ें।',
      mr: 'कोणताही इंग्रजी लेख किंवा बातमी एका क्लिकवर तुमच्या मातृभाषेत आणि मोठ्या अक्षरांत वाचायला सोपी करा.',
      bn: 'যেকোনো ইংরেজি খবর বা স্বাস্থ্য বিষয়ক লেখা এক ট্যাপে নিজের ভাষায় ও বড় অক্ষরে বদলে আরামে পড়ুন।',
      ta: 'எந்தவொரு ஆங்கிலச் செய்தி அல்லது கட்டுரையையும் உங்கள் தாய்மொழியில் பெரிய எழுத்துக்களில் எளிதாகப் படியுங்கள்.',
      gu: 'કોઈપણ અંગ્રેજી સમાચાર કે આરોગ્ય લેખને એક ટૅપમાં તમારી માતૃભાષામાં અને મોટા અક્ષરોમાં ફેરવીને આરામથી વાંચો.'
    },
    steps: [
      {
        stepNumber: 1,
        badge: '⋮',
        title: {
          en: 'Open the web page and tap the three dots',
          kn: 'ವೆಬ್ ಪುಟದಲ್ಲಿ ಮೇಲಿರುವ ಮೂರು ಚುಕ್ಕೆಗಳನ್ನು (⋮) ಒತ್ತಿ',
          hi: 'वेब पेज खोलें और ऊपर तीन बिंदुओं (⋮) पर टैप करें',
          mr: 'वेब पेज उघडा आणि वरच्या तीन टिंबांवर (⋮) टॅप करा',
          bn: 'ওয়েব পেজ খুলে উপরে তিন বিন্দু (⋮) আইকনে ট্যাপ করুন',
          ta: 'இணையப் பக்கத்தைத் திறந்து மேலே மூன்று புள்ளிகளை (⋮) தட்டவும்',
          gu: 'વેબ પેજ ખોલો અને ઉપર ત્રણ ટપકાં (⋮) પર ટૅપ કરો'
        },
        text: {
          en: 'When you see an English webpage in [[Chrome]], tap [[⋮]] in the top-right corner. A clean menu drops down.',
          kn: '[[Chrome]] ನಲ್ಲಿ ಇಂಗ್ಲಿಷ್ ಪುಟ ಕಂಡಾಗ ಮೇಲೆ ಬಲಭಾಗದ [[⋮]] ಒತ್ತಿ. ಆಯ್ಕೆಗಳ ಪಟ್ಟಿ ತೆರೆಯುತ್ತದೆ.',
          hi: '[[Chrome]] में कोई अंग्रेजी पेज खुलने पर ऊपर दाईं ओर [[⋮]] पर टैप करें। एक छोटा मेनू खुल जाएगा।',
          mr: '[[Chrome]] मध्ये इंग्रजी पान दिसल्यास वर उजवीकडे [[⋮]] वर टॅप करा. पर्यायांचा मेनू उघडेल.',
          bn: '[[Chrome]]-এ ইংরেজি পেজ দেখলে উপরে ডানদিকে [[⋮]]-তে ট্যাপ করুন। একটি মেনু খুলে যাবে।',
          ta: '[[Chrome]]-ல் ஆங்கிலப் பக்கம் திறந்ததும் மேலே வலதுபுறம் [[⋮]] தட்டவும். ஒரு மெனு திறக்கும்.',
          gu: '[[Chrome]] માં અંગ્રેજી પેજ ખુલે ત્યારે ઉપર જમણી બાજુ [[⋮]] પર ટૅપ કરો. એક મેનુ ખુલી જશે.'
        }
      },
      {
        stepNumber: 2,
        badge: 'Translate...',
        title: {
          en: 'Tap Translate and pick your language',
          kn: 'Translate ಒತ್ತಿ ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆರಿಸಿ',
          hi: 'Translate दबाएँ और अपनी भाषा चुनें',
          mr: 'Translate दाबा आणि तुमची भाषा निवडा',
          bn: 'Translate ট্যাপ করে আপনার ভাষা বেছে নিন',
          ta: 'Translate தட்டி உங்கள் மொழியைத் தேர்ந்தெடுக்கவும்',
          gu: 'Translate દબાવી તમારી ભાષા પસંદ કરો'
        },
        text: {
          en: 'Tap [[Translate...]] in the menu, then select your preferred language at the bottom bar. The whole article changes instantly!',
          kn: 'ಮೆನುವಿನಲ್ಲಿ [[Translate...]] ಒತ್ತಿ, ನಂತರ ಕೆಳಗೆ ನಿಮ್ಮ ಭಾಷೆಯನ್ನು ಆರಿಸಿ. ಇಡೀ ಲೇಖನ ತಕ್ಷಣ ಬದಲಾಗುತ್ತದೆ!',
          hi: 'मेनू में [[Translate...]] दबाएँ और नीचे अपनी मनपसंद भाषा चुनें। पूरा लेख तुरंत आपकी भाषा में बदल जाएगा!',
          mr: 'मेनूमधून [[Translate...]] दाबा आणि खाली तुमची भाषा निवडा. संपूर्ण लेख लगेच बदलतो!',
          bn: 'মেনু থেকে [[Translate...]] ট্যাপ করে নিচে আপনার ভাষা বাছুন। পুরো লেখাটি সাথে সাথে অনুবাদ হয়ে যাবে!',
          ta: 'மெனுவில் [[Translate...]] தட்டி, கீழே உங்கள் மொழியைத் தேர்ந்தெடுக்கவும். முழு கட்டுரையும் உடனே மாறிவிடும்!',
          gu: 'મેનુમાં [[Translate...]] દબાવી નીચે તમારી પસંદગીની ભાષા ચૂંટો. આખો લેખ તરત જ બદલાઈ જશે!'
        }
      },
      {
        stepNumber: 3,
        badge: 'Text size',
        title: {
          en: 'Make the letters bigger if they feel small',
          kn: 'ಅಕ್ಷರಗಳು ಚಿಕ್ಕದಾಗಿದ್ದರೆ ದೊಡ್ಡದು ಮಾಡಿ',
          hi: 'अक्षर छोटे लगें तो उन्हें बड़ा कर लें',
          mr: 'अक्षरे लहान वाटल्यास मोठी करून घ्या',
          bn: 'অক্ষর ছোট মনে হলে বড় করে নিন',
          ta: 'எழுத்துக்கள் சிறியதாக இருந்தால் பெரிதாக்கவும்',
          gu: 'અક્ષરો નાના લાગે તો તેમને મોટા કરી લો'
        },
        text: {
          en: 'Tap [[Aa]] (Reader / Text size) or pinch outwards with two fingers on the screen to zoom in comfortably.',
          kn: 'ಅಕ್ಷರ ದೊಡ್ಡದು ಮಾಡಲು [[Aa]] ಒತ್ತಿ ಅಥವಾ ಪರದೆಯ ಮೇಲೆ ಎರಡು ಬೆರಳುಗಳಿಂದ ನಿಧಾನವಾಗಿ ಅಗಲಿಸಿ.',
          hi: 'अक्षर बड़े करने के लिए [[Aa]] दबाएँ या स्क्रीन पर दो उँगलियों को फैलाकर आराम से ज़ूम करें।',
          mr: 'अक्षरे मोठी करण्यासाठी [[Aa]] दाबा किंवा स्क्रीनवर दोन बोटांनी झूम करा.',
          bn: 'লেখা বড় করতে [[Aa]] চাপুন অথবা স্ক্রিনে দুই আঙুল ছড়িয়ে আরামদায়ক জুম করুন।',
          ta: 'எழுத்தைப் பெரிதாக்க [[Aa]] தட்டவும் அல்லது திரையில் இரண்டு விரல்களால் விரித்துப் பெரிதாக்கவும்.',
          gu: 'અક્ષરો મોટા કરવા [[Aa]] દબાવો અથવા સ્ક્રીન પર બે આંગળીઓ વડે આરામથી ઝૂમ કરો.'
        }
      }
    ],
    safetyTip: {
      en: 'If a webpage suddenly pops up a flashing box saying "Your phone has a virus—tap here", tap [[Close]] or press Back immediately.',
      kn: 'ಯಾವುದಾದರೂ ಪುಟದಲ್ಲಿ "ನಿಮ್ಮ ಫೋನಿಗೆ ವೈರಸ್ ಇದೆ" ಎಂದು ಹೊಳೆಯುವ ಬಾಕ್ಸ್ ಬಂದರೆ ತಕ್ಷಣ [[Close]] ಅಥವಾ Back ಒತ್ತಿ.',
      hi: 'अगर किसी वेबसाइट पर अचानक चमकता हुआ संदेश आए कि "फोन में वायरस है", तो उसे न छुएँ—तुरंत [[Close]] या Back दबाएँ।',
      mr: 'एखाद्या वेबसाईटवर "तुमच्या फोनमध्ये व्हायरस आहे" असा मेसेज चमकल्यास त्याला हात लावू नका—लगेच [[Close]] किंवा Back दाबा.',
      bn: 'কোনো ওয়েবসাইটে হঠাৎ "ফোনে ভাইরাস আছে" বলে ঝলমলে বিজ্ঞাপন এলে ছোঁবেন না—সাথে সাথে [[Close]] বা Back চাপুন।',
      ta: 'இணையதளத்தில் "போனில் வைரஸ் உள்ளது" என விளம்பரம் வந்தால் தொடாதீர்கள்—உடனே [[Close]] அல்லது Back அழுத்தவும்.',
      gu: 'જો કોઈ વેબપેજ પર અચાનક "ફોનમાં વાયરસ છે" તેવું બૉક્સ દેખાય તો તેને અડશો નહીં—તરત [[Close]] કે Back દબાવો.'
    },
    printableTakeaway: {
      en: 'In [[Chrome]]: Tap [[⋮]] → Tap [[Translate...]] → Pick language → Tap [[Aa]] for bigger text.',
      kn: '[[Chrome]] ನಲ್ಲಿ: [[⋮]] ಒತ್ತಿ → [[Translate...]] → ಭಾಷೆ ಆರಿಸಿ → ದೊಡ್ಡ ಅಕ್ಷರಕ್ಕೆ [[Aa]].',
      hi: '[[Chrome]] में: [[⋮]] दबाएँ → [[Translate...]] → भाषा चुनें → बड़े अक्षरों के लिए [[Aa]]।',
      mr: '[[Chrome]] मध्ये: [[⋮]] दाबा → [[Translate...]] → भाषा निवडा → मोठ्या अक्षरांसाठी [[Aa]].',
      bn: '[[Chrome]]-এ: [[⋮]] চাপুন → [[Translate...]] → ভাষা বাছুন → বড় অক্ষরের জন্য [[Aa]]।',
      ta: '[[Chrome]]: [[⋮]] → [[Translate...]] → மொழி தேர்வு → பெரிய எழுத்திற்கு [[Aa]].',
      gu: '[[Chrome]] માં: [[⋮]] દબાવો → [[Translate...]] → ભાષા ચૂંટો → મોટા અક્ષર માટે [[Aa]].'
    }
  },

  // =========================================================================
  // CATEGORY 5: SAFE UPI & SCAM PROTECTION (5 LESSONS)
  // =========================================================================
  {
    id: 'upi-qr-pay',
    categoryId: 'upi-safety',
    categoryNumber: 5,
    lessonOrder: 14,
    simulatorId: 'upi-qr-pay',
    icon: '📱',
    estimatedMinutes: 4,
    keywords: [
      'upi', 'qr code', 'scan and pay', 'gpay', 'phonepe', 'paytm', 'bhim',
      'upi pin', 'shop payment', 'kirana', 'pay safely'
    ],
    title: {
      en: 'Paying Safely via UPI QR Code',
      kn: 'UPI QR ಕೋಡ್ ಮೂಲಕ ಸುರಕ್ಷಿತವಾಗಿ ಹಣ ಪಾವತಿಸುವುದು',
      hi: 'UPI QR कोड स्कैन करके सुरक्षित भुगतान करना',
      mr: 'UPI QR कोडद्वारे सुरक्षित पेमेंट करणे',
      bn: 'UPI QR কোড স্ক্যান করে নিরাপদে পেমেন্ট করা',
      ta: 'UPI QR குறியீடு மூலம் பாதுகாப்பாகப் பணம் செலுத்துதல்',
      gu: 'UPI QR કોડ સ્કૅન કરીને સુરક્ષિત ચુકવણી કરવી'
    },
    summary: {
      en: 'Pay shops or medical stores calmly by scanning their QR code—verifying the shop name and amount before entering your PIN.',
      kn: 'ಅಂಗಡಿ ಅಥವಾ ಮೆಡಿಕಲ್ ಶಾಪ್‌ಗಳಲ್ಲಿ QR ಕೋಡ್ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ, ಅಂಗಡಿಯ ಹೆಸರು ಮತ್ತು ಹಣವನ್ನು ಪರಿಶೀಲಿಸಿದ ನಂತರವೇ PIN ಹಾಕಿ ಪಾವತಿಸಿ.',
      hi: 'दुकान या मेडिकल स्टोर का QR कोड स्कैन करें, दुकान का नाम और रकम जाँचें और फिर अपना PIN डालकर सुरक्षित भुगतान करें।',
      mr: 'दुकानात किंवा मेडिकलमध्ये QR कोड स्कॅन करा, दुकानाचे नाव आणि रक्कम तपासून मगच PIN टाकून पेमेंट करा.',
      bn: 'দোকান বা ওষুধের দোকানের QR কোড স্ক্যান করুন, দোকানের নাম ও টাকার পরিমাণ মিলিয়ে তবেই PIN দিয়ে পেমেন্ট করুন।',
      ta: 'கடை அல்லது மருந்தகத்தின் QR குறியீட்டை ஸ்கேன் செய்து, கடையின் பெயர் மற்றும் தொகையைச் சரிபார்த்த பிறகே PIN போடுங்கள்.',
      gu: 'દુકાન કે મેડિકલ સ્ટોરનો QR કોડ સ્કૅન કરો, દુકાનનું નામ અને રકમ ચકાસીને પછી જ PIN નાખીને ચુકવણી કરો.'
    },
    steps: [
      {
        stepNumber: 1,
        badge: 'Scan any QR code',
        title: {
          en: 'Tap Scan any QR code in your UPI app',
          kn: 'ನಿಮ್ಮ UPI ಆ್ಯಪ್‌ನಲ್ಲಿ Scan any QR code ಒತ್ತಿ',
          hi: 'अपने UPI ऐप में Scan any QR code दबाएँ',
          mr: 'तुमच्या UPI अ‍ॅपमध्ये Scan any QR code दाबा',
          bn: 'আপনার UPI অ্যাপে Scan any QR code-এ ট্যাপ করুন',
          ta: 'உங்கள் UPI செயலியில் Scan any QR code தட்டவும்',
          gu: 'તમારી UPI ઍપમાં Scan any QR code દબાવો'
        },
        text: {
          en: 'Open your UPI app (like Google Pay, PhonePe, or BHIM) and tap [[Scan any QR code]]. Point your phone camera steadily at the shop’s QR stand.',
          kn: 'ನಿಮ್ಮ UPI ಆ್ಯಪ್ ತೆರೆದು [[Scan any QR code]] ಒತ್ತಿ. ಅಂಗಡಿಯ QR ಕೋಡ್ ಕಡೆಗೆ ಕ್ಯಾಮೆರಾವನ್ನು ಸ್ಥಿರವಾಗಿ ಹಿಡಿಯಿರಿ.',
          hi: 'अपना UPI ऐप (Google Pay, PhonePe या BHIM) खोलें और [[Scan any QR code]] दबाएँ। कैमरे को दुकान के QR कोड के सामने रखें।',
          mr: 'तुमचे UPI अ‍ॅप उघडून [[Scan any QR code]] दाबा. कॅमेरा दुकानाच्या QR कोडसमोर स्थिर धरा.',
          bn: 'আপনার UPI অ্যাপ খুলে [[Scan any QR code]] ট্যাপ করুন। দোকানের QR কোডের সামনে ক্যামেরাটি স্থিরভাবে ধরুন।',
          ta: 'உங்கள் UPI செயலியைத் திறந்து [[Scan any QR code]] தட்டவும். கடையின் QR குறியீட்டின் நேராக கேமராவைக் காட்டவும்.',
          gu: 'તમારી UPI ઍપ ખોલીને [[Scan any QR code]] દબાવો. દુકાનના QR કોડ સામે કૅમેરો સ્થિર રાખો.'
        }
      },
      {
        stepNumber: 2,
        badge: 'Verify Name',
        title: {
          en: 'Check the shop name and type the exact amount',
          kn: 'ಅಂಗಡಿಯ ಹೆಸರು ನೋಡಿ, ಸರಿಯಾದ ಹಣ ನಮೂದಿಸಿ',
          hi: 'दुकान का नाम जाँचें और सही रकम लिखें',
          mr: 'दुकानाचे नाव पहा आणि अचूक रक्कम टाका',
          bn: 'দোকানের নাম মিলিয়ে সঠিক টাকার অঙ্ক লিখুন',
          ta: 'கடையின் பெயரைச் சரிபார்த்து சரியான தொகையை உள்ளிடவும்',
          gu: 'દુકાનનું નામ તપાસો અને ચોક્કસ રકમ લખો'
        },
        text: {
          en: 'Verify the shopkeeper’s name at the top of the screen, type the bill amount carefully, and tap [[Proceed to Pay]]. Nothing leaves your bank yet.',
          kn: 'ಪರದೆಯ ಮೇಲೆ ಅಂಗಡಿಯವರ ಹೆಸರನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ, ಬಿಲ್ ಹಣ ಟೈಪ್ ಮಾಡಿ [[Proceed to Pay]] ಒತ್ತಿ. ಇನ್ನೂ ಹಣ ಕಟ್ ಆಗುವುದಿಲ್ಲ.',
          hi: 'स्क्रीन के ऊपर दुकानदार का नाम मिलाएँ, सही रकम लिखें और [[Proceed to Pay]] दबाएँ। अभी खाते से पैसे नहीं कटेंगे।',
          mr: 'स्क्रीनवर दुकानदाराचे नाव तपासा, बिलाची रक्कम टाका आणि [[Proceed to Pay]] दाबा. अजून पैसे कट होणार नाहीत.',
          bn: 'স্ক্রিনের উপরে দোকানদারের নাম দেখুন, টাকার পরিমাণ লিখে [[Proceed to Pay]] চাপুন। এখনই টাকা কাটবে না।',
          ta: 'திரையின் மேலே கடைக்காரரின் பெயரைச் சரிபார்த்து, தொகையை உள்ளிட்டு [[Proceed to Pay]] தட்டவும். இன்னும் பணம் கழியாது.',
          gu: 'સ્ક્રીન પર દુકાનદારનું નામ ચકાસો, બિલની રકમ લખો અને [[Proceed to Pay]] દબાવો. હજી પૈસા કપાશે નહીં.'
        }
      },
      {
        stepNumber: 3,
        badge: 'UPI PIN',
        title: {
          en: 'Enter your secret UPI PIN and tap the tick',
          kn: 'ನಿಮ್ಮ ಗೌಪ್ಯ UPI PIN ಹಾಕಿ ಸರಿ ಗುರುತು ಒತ್ತಿ',
          hi: 'अपना गुप्त UPI PIN डालें और सही का निशान दबाएँ',
          mr: 'तुमचा गुप्त UPI PIN टाका आणि बरोबरची खूण दाबा',
          bn: 'আপনার গোপন UPI PIN দিয়ে টিক চিহ্ন চাপুন',
          ta: 'உங்கள் ரகசிய UPI PIN உள்ளிட்டு டிக் பொத்தானை அழுத்தவும்',
          gu: 'તમારો ગુપ્ત UPI PIN નાખો અને ખરાનું નિશાન દબાવો'
        },
        text: {
          en: 'Type your private 4 or 6-digit [[UPI PIN]] (shielding the screen from onlookers) and tap [[✓]]. A green tick confirms payment!',
          kn: 'ಬೇರೆಯವರಿಗೆ ಕಾಣದಂತೆ ನಿಮ್ಮ [[UPI PIN]] ಹಾಕಿ [[✓]] ಒತ್ತಿ. ಹಸಿರು ಟಿಕ್ ಬಂದರೆ ಪಾವತಿ ಯಶಸ್ವಿಯಾಗಿದೆ ಎಂದರ್ಥ!',
          hi: 'किसी को दिखाए बिना अपना निजी [[UPI PIN]] डालें और [[✓]] दबाएँ। हरा निशान दिखते ही भुगतान सफल हो जाएगा!',
          mr: 'कोणालाही दिसणार नाही अशा प्रकारे तुमचा [[UPI PIN]] टाका आणि [[✓]] दाबा. हिरवी खूण येताच पेमेंट पूर्ण होईल!',
          bn: 'কাউকে না দেখিয়ে আপনার গোপন [[UPI PIN]] দিয়ে [[✓]] চাপুন। সবুজ টিক দেখালেই পেমেন্ট সম্পন্ন!',
          ta: 'யாரும் பார்க்காதவாறு உங்கள் [[UPI PIN]]-ஐ உள்ளிட்டு [[✓]] தட்டவும். பச்சை டிக் வந்தால் பணம் சென்றுவிட்டது!',
          gu: 'કોઈ જુએ નહીં તે રીતે તમારો [[UPI PIN]] નાખી [[✓]] દબાવો. લીલું ટિક આવે એટલે ચુકવણી સફળ!'
        }
      }
    ],
    safetyTip: {
      en: 'ALWAYS double-check the number of zeroes in the amount (₹50 vs ₹500) before typing your [[UPI PIN]].',
      kn: '[[UPI PIN]] ಹಾಕುವ ಮೊದಲು ಹಣದಲ್ಲಿ ಸೊನ್ನೆಗಳ ಸಂಖ್ಯೆಯನ್ನು (₹50 ಅಥವಾ ₹500) ಎರಡು ಬಾರಿ ಪರೀಕ್ಷಿಸಿ.',
      hi: '[[UPI PIN]] डालने से पहले रकम में शून्य (₹50 या ₹500) दो बार ध्यान से ज़रूर गिन लें।',
      mr: '[[UPI PIN]] टाकण्यापूर्वी रकमेतील शून्य (₹50 की ₹500) दोनदा तपासून पहा.',
      bn: '[[UPI PIN]] দেওয়ার আগে টাকার অঙ্কে শূন্যের সংখ্যা (₹৫০ নাকি ₹৫০০) দুবার মিলিয়ে নিন।',
      ta: '[[UPI PIN]] போடும் முன் தொகையில் உள்ள பூஜ்ஜியங்களை (₹50 vs ₹500) இருமுறை சரிபாருங்கள்.',
      gu: '[[UPI PIN]] નાખતા પહેલાં રકમમાં શૂન્યની સંખ્યા (₹50 કે ₹500) બે વાર ધ્યાનથી તપાસી લો.'
    },
    printableTakeaway: {
      en: '[[Scan any QR code]] → Verify shop name & amount → [[Proceed to Pay]] → Enter [[UPI PIN]] → [[✓]].',
      kn: '[[Scan any QR code]] → ಹೆಸರು ಮತ್ತು ಹಣ ನೋಡಿ → [[Proceed to Pay]] → [[UPI PIN]] ಹಾಕಿ → [[✓]].',
      hi: '[[Scan any QR code]] → नाम व रकम जाँचें → [[Proceed to Pay]] → [[UPI PIN]] डालें → [[✓]].',
      mr: '[[Scan any QR code]] → नाव व रक्कम पहा → [[Proceed to Pay]] → [[UPI PIN]] टाका → [[✓]].',
      bn: '[[Scan any QR code]] → নাম ও টাকা দেখুন → [[Proceed to Pay]] → [[UPI PIN]] দিন → [[✓]].',
      ta: '[[Scan any QR code]] → பெயர் & தொகை சரிபார் → [[Proceed to Pay]] → [[UPI PIN]] → [[✓]].',
      gu: '[[Scan any QR code]] → નામ અને રકમ તપાસો → [[Proceed to Pay]] → [[UPI PIN]] નાખો → [[✓]].'
    }
  },

  {
    id: 'upi-balance-history',
    categoryId: 'upi-safety',
    categoryNumber: 5,
    lessonOrder: 15,
    simulatorId: 'upi-balance-history',
    icon: '🏦',
    estimatedMinutes: 3,
    keywords: [
      'check balance', 'bank balance', 'transaction history', 'passbook', 'pension',
      'upi history', 'did money arrive', 'money deducted', 'bank account'
    ],
    title: {
      en: 'Checking Bank Balance & Payment History',
      kn: 'ಬ್ಯಾಂಕ್ ಬ್ಯಾಲೆನ್ಸ್ ಮತ್ತು ಹಣದ ಇತಿಹಾಸ ಪರಿಶೀಲಿಸುವುದು',
      hi: 'बैंक बैलेंस और लेन-देन का इतिहास देखना',
      mr: 'बँक बॅलन्स आणि व्यवहारांचा इतिहास तपासणे',
      bn: 'ব্যাংক ব্যালেন্স ও লেনদেনের ইতিহাস দেখা',
      ta: 'வங்கி இருப்பு மற்றும் பணப் பரிவர்த்தனை வரலாற்றைப் பார்த்தல்',
      gu: 'બેંક બેલેન્સ અને વ્યવહારોની વિગત તપાસવી'
    },
    summary: {
      en: 'Check your exact bank balance or confirm whether your pension arrived or a payment succeeded—without visiting the bank.',
      kn: 'ಬ್ಯಾಂಕಿಗೆ ಹೋಗದೆ ಫೋನ್‌ನಲ್ಲಿಯೇ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಬ್ಯಾಲೆನ್ಸ್ ನೋಡಿ ಅಥವಾ ಪಿಂಚಣಿ ಬಂದಿದೆಯೇ ಎಂದು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
      hi: 'बैंक जाए बिना अपने फोन पर तुरंत देखें कि खाते में कितने पैसे हैं, पेंशन आई या कोई पेमेंट पूरा हुआ या नहीं।',
      mr: 'बँकेत न जाता खात्यातील शिल्लक रक्कम पहा किंवा पेन्शन जमा झाली का हे घरबसल्या तपासा.',
      bn: 'ব্যাংকে না গিয়েই ফোনে দেখুন অ্যাকাউন্টে কত টাকা আছে, পেনশন ঢুকেছে কিনা বা পেমেন্ট হয়েছে কিনা।',
      ta: 'வங்கிக்குச் செல்லாமல் போனிலேயே உங்கள் கணக்கு இருப்பு, ஓய்வூதியம் வந்ததா அல்லது பணம் சென்றதா எனப் பாருங்கள்.',
      gu: 'બેંકમાં ગયા વગર જ તમારા ફોન પર ખાતામાં કેટલા પૈસા છે, પેન્શન આવ્યું કે ચુકવણી થઈ કે નહીં તે તપાસો.'
    },
    steps: [
      {
        stepNumber: 1,
        badge: 'Check Balance',
        title: {
          en: 'Tap Check Balance on the UPI home screen',
          kn: 'UPI ಮುಖ್ಯ ಪರದೆಯಲ್ಲಿ Check Balance ಒತ್ತಿ',
          hi: 'UPI होम स्क्रीन पर Check Balance दबाएँ',
          mr: 'UPI होम स्क्रीनवर Check Balance दाबा',
          bn: 'UPI হোম স্ক্রিনে Check Balance-এ ট্যাপ করুন',
          ta: 'UPI முகப்புத் திரையில் Check Balance தட்டவும்',
          gu: 'UPI હોમ સ્ક્રીન પર Check Balance દબાવો'
        },
        text: {
          en: 'Scroll down slightly in your UPI app and tap [[Check Balance]]. Checking your balance is completely free and safe.',
          kn: 'ನಿಮ್ಮ UPI ಆ್ಯಪ್‌ನಲ್ಲಿ ಸ್ವಲ್ಪ ಕೆಳಗೆ ಸ್ಕ್ರಾಲ್ ಮಾಡಿ [[Check Balance]] ಒತ್ತಿ. ಬ್ಯಾಲೆನ್ಸ್ ನೋಡುವುದು ಸಂಪೂರ್ಣ ಉಚಿತ ಮತ್ತು ಸುರಕ್ಷಿತ.',
          hi: 'अपने UPI ऐप में थोड़ा नीचे आकर [[Check Balance]] पर टैप करें। बैलेंस देखना बिल्कुल मुफ्त और सुरक्षित है।',
          mr: 'तुमच्या UPI अ‍ॅपमध्ये थोडे खाली येऊन [[Check Balance]] दाबा. बॅलन्स तपासणे पूर्णपणे मोफत आणि सुरक्षित आहे.',
          bn: 'আপনার UPI অ্যাপে একটু নিচে গিয়ে [[Check Balance]] ট্যাপ করুন। ব্যালেন্স দেখা সম্পূর্ণ বিনামূল্যে ও নিরাপদ।',
          ta: 'உங்கள் UPI செயலியில் கீழே சென்று [[Check Balance]] தட்டவும். இருப்பு பார்ப்பது முற்றிலும் இலவசம் மற்றும் பாதுகாப்பானது.',
          gu: 'તમારી UPI ઍપમાં નીચે જઈ [[Check Balance]] પર ટૅપ કરો. બેલેન્સ તપાસવું બિલકુલ મફત અને સુરક્ષિત છે.'
        }
      },
      {
        stepNumber: 2,
        badge: 'UPI PIN',
        title: {
          en: 'Enter your UPI PIN to unlock the balance',
          kn: 'ಬ್ಯಾಲೆನ್ಸ್ ನೋಡಲು ನಿಮ್ಮ UPI PIN ನಮೂದಿಸಿ',
          hi: 'बैलेंस देखने के लिए अपना UPI PIN डालें',
          mr: 'बॅलन्स पाहण्यासाठी तुमचा UPI PIN टाका',
          bn: 'ব্যালেন্স দেখতে আপনার UPI PIN দিন',
          ta: 'இருப்பைப் பார்க்க உங்கள் UPI PIN-ஐ உள்ளிடவும்',
          gu: 'બેલેન્સ જોવા તમારો UPI PIN નાખો'
        },
        text: {
          en: 'Select your bank account, type your [[UPI PIN]], and tap [[✓]]. Your current account balance appears clearly in large numbers.',
          kn: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆ ಆರಿಸಿ [[UPI PIN]] ಹಾಕಿ [[✓]] ಒತ್ತಿ. ನಿಮ್ಮ ಖಾತೆಯಲ್ಲಿರುವ ಹಣ ದೊಡ್ಡ ಅಂಕಿಗಳಲ್ಲಿ ಕಾಣಿಸುತ್ತದೆ.',
          hi: 'अपना बैंक खाता चुनें, [[UPI PIN]] डालें और [[✓]] दबाएँ। आपके खाते की कुल रकम बड़े अक्षरों में दिख जाएगी।',
          mr: 'तुमचे बँक खाते निवडा, [[UPI PIN]] टाका आणि [[✓]] दाबा. खात्यातील शिल्लक रक्कम मोठ्या अंकांत दिसेल.',
          bn: 'আপনার ব্যাংক অ্যাকাউন্ট বেছে [[UPI PIN]] দিয়ে [[✓]] চাপুন। আপনার বর্তমান ব্যালেন্স বড় অক্ষরে ভেসে উঠবে।',
          ta: 'உங்கள் வங்கிக் கணக்கைத் தேர்ந்து [[UPI PIN]] போட்டு [[✓]] தட்டவும். கணக்கு இருப்பு பெரிய எண்களில் தெரியும்.',
          gu: 'તમારું બેંક ખાતું પસંદ કરી [[UPI PIN]] નાખો અને [[✓]] દબાવો. ખાતાનું બેલેન્સ મોટા અંકોમાં દેખાશે.'
        }
      },
      {
        stepNumber: 3,
        badge: 'Transaction History',
        title: {
          en: 'Tap Transaction History to check past payments',
          kn: 'ಹಿಂದಿನ ಪಾವತಿಗಳನ್ನು ನೋಡಲು Transaction History ಒತ್ತಿ',
          hi: 'पिछले भुगतान देखने के लिए Transaction History दबाएँ',
          mr: 'मागील व्यवहार पाहण्यासाठी Transaction History दाबा',
          bn: 'আগের লেনদেন দেখতে Transaction History ট্যাপ করুন',
          ta: 'முந்தைய கட்டணங்களைப் பார்க்க Transaction History தட்டவும்',
          gu: 'જૂના વ્યવહારો જોવા Transaction History દબાવો'
        },
        text: {
          en: 'Go back and tap [[Transaction History]] (or [[History]]). You can see dates, names, and green "Paid" or "Received" entries.',
          kn: 'ಹಿಂದೆ ಬಂದು [[Transaction History]] ಒತ್ತಿ. ದಿನಾಂಕ, ಹೆಸರು ಮತ್ತು ಹಣ ಹೋದ ಅಥವಾ ಬಂದ ವಿವರ ಕಾಣಿಸುತ್ತದೆ.',
          hi: 'वापस आकर [[Transaction History]] (या [[History]]) पर टैप करें। यहाँ तारीख, नाम और हरे रंग में भुगतान की पुष्टि दिखती है।',
          mr: 'मागे येऊन [[Transaction History]] (किंवा [[History]]) वर टॅप करा. तारीख, नाव आणि पेमेंट यशस्वी झाल्याची नोंद दिसेल.',
          bn: 'ফিরে এসে [[Transaction History]] (বা [[History]]) ট্যাপ করুন। তারিখ, নাম এবং টাকা দেওয়া বা পাওয়ার হিসাব দেখা যাবে।',
          ta: 'திரும்பி வந்து [[Transaction History]] தட்டவும். தேதி, பெயர் மற்றும் பணம் சென்ற/வந்த விவரங்களைப் பார்க்கலாம்.',
          gu: 'પાછા આવીને [[Transaction History]] દબાવો. અહીં તારીખ, નામ અને પૈસા ગયા કે આવ્યા તેની વિગત દેખાશે.'
        }
      }
    ],
    safetyTip: {
      en: 'Only enter your [[UPI PIN]] inside your own trusted UPI app—never on any website or link sent via SMS.',
      kn: 'ನಿಮ್ಮ [[UPI PIN]] ಅನ್ನು ನಿಮ್ಮ UPI ಆ್ಯಪ್ ಒಳಗೆ ಮಾತ್ರ ಹಾಕಿ—ಯಾವುದೇ SMS ಲಿಂಕ್ ಅಥವಾ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಎಂದಿಗೂ ಹಾಕಬೇಡಿ.',
      hi: 'अपना [[UPI PIN]] हमेशा अपने भरोसेमंद UPI ऐप में ही डालें—SMS से आए किसी लिंक या वेबसाइट पर कभी न डालें।',
      mr: 'तुमचा [[UPI PIN]] फक्त तुमच्या अधिकृत UPI अ‍ॅपमध्येच टाका—SMS मधील कोणत्याही लिंकवर कधीही टाकू नका.',
      bn: 'আপনার [[UPI PIN]] কেবল আপনার আসল UPI অ্যাপেই দেবেন—SMS-এর কোনো লিংক বা ওয়েবসাইটে কখনোই দেবেন না।',
      ta: 'உங்கள் [[UPI PIN]]-ஐ உங்கள் அதிகாரப்பூர்வ UPI செயலியில் மட்டுமே உள்ளிடுங்கள்—SMS இணைப்புகளில் ஒருபோதும் போடாதீர்கள்.',
      gu: 'તમારો [[UPI PIN]] હંમેશા તમારી પોતાની UPI ઍપમાં જ નાખો—SMS દ્વારા આવેલી કોઈ લિંક કે વેબસાઈટ પર ક્યારેય નહીં.'
    },
    printableTakeaway: {
      en: 'Tap [[Check Balance]] → Enter [[UPI PIN]] → Tap [[Transaction History]] to verify payments.',
      kn: '[[Check Balance]] ಒತ್ತಿ → [[UPI PIN]] ಹಾಕಿ → ಪಾವತಿ ನೋಡಲು [[Transaction History]] ಒತ್ತಿ.',
      hi: '[[Check Balance]] दबाएँ → [[UPI PIN]] डालें → पुराने भुगतान के लिए [[Transaction History]] देखें।',
      mr: '[[Check Balance]] दाबा → [[UPI PIN]] टाका → व्यवहारांसाठी [[Transaction History]] पहा.',
      bn: '[[Check Balance]] ট্যাপ করুন → [[UPI PIN]] দিন → আগের হিসাব দেখতে [[Transaction History]] খুলুন।',
      ta: '[[Check Balance]] → [[UPI PIN]] → பரிவர்த்தனைகளைப் பார்க்க [[Transaction History]] தட்டவும்.',
      gu: '[[Check Balance]] દબાવો → [[UPI PIN]] નાખો → વિગત જોવા [[Transaction History]] દબાવો.'
    }
  },

  {
    id: 'otp-pin-safety',
    categoryId: 'upi-safety',
    categoryNumber: 5,
    lessonOrder: 16,
    simulatorId: 'otp-pin-safety',
    icon: '🔐',
    estimatedMinutes: 4,
    keywords: [
      'otp', 'upi pin', 'golden rule', 'receive money', 'refund scam', 'prize',
      'share otp', 'collect request', 'decline', 'fraud protection'
    ],
    title: {
      en: 'The Golden Rule of OTPs & UPI PINs',
      kn: 'OTP ಮತ್ತು UPI PIN ನ ಸುವರ್ಣ ನಿಯಮ (ಸುರಕ್ಷತಾ ಪಾಠ)',
      hi: 'OTP और UPI PIN का सुनहरा नियम (धोखे से बचाव)',
      mr: 'OTP आणि UPI PIN चा सुवर्ण नियम (फसवणुकीपासून बचाव)',
      bn: 'OTP ও UPI PIN-এর সোনালী নিয়ম (সুরক্ষা পাঠ)',
      ta: 'OTP மற்றும் UPI PIN-ன் பொன் விதி (பாதுகாப்பு)',
      gu: 'OTP અને UPI PIN નો સુવર્ણ નિયમ (છેતરપિંડીથી બચાવ)'
    },
    summary: {
      en: 'Remember two simple truths: you NEVER enter a UPI PIN to receive money, and you NEVER share an OTP with any caller.',
      kn: 'ಎರಡು ಸರಳ ಸತ್ಯಗಳನ್ನು ನೆನಪಿಡಿ: ಹಣ ಪಡೆಯಲು UPI PIN ಎಂದಿಗೂ ಬೇಕಿಲ್ಲ, ಮತ್ತು ಫೋನ್ ಕರೆಯಲ್ಲಿ OTP ಯಾರಿಗೂ ಹೇಳಬೇಡಿ.',
      hi: 'दो आसान बातें हमेशा याद रखें: पैसे पाने के लिए कभी UPI PIN नहीं डालना होता, और किसी भी कॉलर को OTP नहीं बताना होता।',
      mr: 'दोन साध्या गोष्टी लक्षात ठेवा: पैसे मिळवण्यासाठी कधीही UPI PIN टाकावा लागत नाही आणि कोणालाही OTP सांगायचा नसतो.',
      bn: 'দুটো সহজ নিয়ম মনে রাখুন: টাকা পাওয়ার জন্য কখনো UPI PIN দিতে হয় না, আর ফোনে কাউকে OTP বলতে হয় না।',
      ta: 'இரண்டு எளிய உண்மைகள்: பணம் பெற UPI PIN போடத் தேவையில்லை, யாருக்கும் போனில் OTP சொல்லக் கூடாது.',
      gu: 'બે સરળ નિયમો યાદ રાખો: પૈસા મેળવવા ક્યારેય UPI PIN નાખવો પડતો નથી, અને કોઈપણ કૉલરને OTP કહેવો નહીં.'
    },
    steps: [
      {
        stepNumber: 1,
        badge: 'Receiving Money',
        title: {
          en: 'No PIN or QR scan is needed to RECEIVE money',
          kn: 'ಹಣ ಪಡೆಯಲು PIN ಅಥವಾ QR ಸ್ಕ್ಯಾನ್ ಬೇಕಾಗಿಲ್ಲ',
          hi: 'पैसे लेने के लिए कभी PIN या QR स्कैन नहीं करना होता',
          mr: 'पैसे मिळवण्यासाठी कधीही PIN किंवा QR स्कॅन करावा लागत नाही',
          bn: 'টাকা পাওয়ার জন্য কখনো PIN বা QR স্ক্যান করতে হয় না',
          ta: 'பணம் பெற PIN அல்லது QR ஸ்கேன் செய்யத் தேவையில்லை',
          gu: 'પૈસા મેળવવા માટે ક્યારેય PIN કે QR સ્કૅન કરવું પડતું નથી'
        },
        text: {
          en: 'If someone says "Scan this QR or enter your [[UPI PIN]] to receive your refund/prize", tap [[Decline]] immediately. PINs ONLY send money OUT.',
          kn: 'ಯಾರಾದರೂ "ಹಣ ಅಥವಾ ಬಹುಮಾನ ಬರಲು [[UPI PIN]] ಹಾಕಿ" ಎಂದರೆ ತಕ್ಷಣ [[Decline]] ಒತ್ತಿ. PIN ಕೇವಲ ಹಣ ಕಳುಹಿಸಲು ಮಾತ್ರ!',
          hi: 'कोई कहे कि "रिफंड या इनाम पाने के लिए [[UPI PIN]] डालें", तो तुरंत [[Decline]] दबाएँ। PIN से पैसा सिर्फ बाहर जाता है, आता नहीं।',
          mr: 'कोणी "पैसे किंवा बक्षीस मिळण्यासाठी [[UPI PIN]] टाका" असे सांगितल्यास लगेच [[Decline]] दाबा. PIN फक्त पैसे पाठवण्यासाठी असतो!',
          bn: 'কেউ যদি বলে "টাকা বা পুরস্কার পেতে [[UPI PIN]] দিন", সাথে সাথে [[Decline]] চাপুন। PIN দিলে কেবল টাকা কাটে, আসে না।',
          ta: 'பணம் அல்லது பரிசு பெற [[UPI PIN]] போடுங்கள் என யாராவது கேட்டால் உடனே [[Decline]] தட்டவும். PIN பணத்தை அனுப்ப மட்டுமே!',
          gu: 'જો કોઈ કહે કે "રિફંડ કે ઇનામ મેળવવા [[UPI PIN]] નાખો", તો તરત [[Decline]] દબાવો. PIN થી પૈસા ફક્ત બહાર જાય છે, આવતા નથી!'
        }
      },
      {
        stepNumber: 2,
        badge: 'Never Share OTP',
        title: {
          en: 'Never read out an OTP to any caller',
          kn: 'ಯಾವುದೇ ಕರೆಯಲ್ಲಿ OTP ಯಾರಿಗೂ ಓದಿ ಹೇಳಬೇಡಿ',
          hi: 'किसी भी फोन कॉल पर अपना OTP कभी न बताएँ',
          mr: 'कोणत्याही फोन कॉलवर OTP कधीही वाचून दाखवू नका',
          bn: 'ফোন কলে কাউকে কখনো আপনার OTP বলবেন না',
          ta: 'எந்த அழைப்பிலும் OTP எண்ணை யாருக்கும் சொல்லாதீர்கள்',
          gu: 'કોઈપણ ફોન કૉલ પર કોઈને પણ OTP વાંચીને ન કહો'
        },
        text: {
          en: 'Banks, police, and government officers NEVER call to ask for your 6-digit [[OTP]]. If asked on a call, simply hang up and tap [[End Call]].',
          kn: 'ಬ್ಯಾಂಕ್, ಪೊಲೀಸ್ ಅಥವಾ ಸರ್ಕಾರಿ ಅಧಿಕಾರಿಗಳು ಎಂದಿಗೂ ಫೋನ್ ಮಾಡಿ [[OTP]] ಕೇಳುವುದಿಲ್ಲ. ಕೇಳಿದರೆ ತಕ್ಷಣ [[End Call]] ಒತ್ತಿ.',
          hi: 'बैंक, पुलिस या कोई भी सरकारी अधिकारी कभी फोन करके [[OTP]] नहीं माँगता। कोई पूछे तो तुरंत [[End Call]] दबा दें।',
          mr: 'बँक, पोलीस किंवा सरकारी अधिकारी कधीही फोन करून [[OTP]] मागत नाहीत. कोणी मागितल्यास लगेच [[End Call]] दाबा.',
          bn: 'ব্যাংক, পুলিশ বা সরকারি অফিসার কখনো ফোন করে [[OTP]] চান না। কেউ চাইলে সাথে সাথে [[End Call]] করুন।',
          ta: 'வங்கி, காவல்துறை அல்லது அரசு அதிகாரிகள் ஒருபோதும் போனில் [[OTP]] கேட்க மாட்டார்கள். கேட்டால் [[End Call]] தட்டவும்.',
          gu: 'બેંક, પોલીસ કે સરકારી અધિકારી ક્યારેય ફોન કરીને [[OTP]] માગતા નથી. કોઈ પૂછે તો તરત [[End Call]] દબાવો.'
        }
      },
      {
        stepNumber: 3,
        badge: 'Pause & Ask',
        title: {
          en: 'When unsure, pause and call a family member',
          kn: 'ಅನುಮಾನ ಬಂದರೆ ತಡೆದು ಕುಟುಂಬದವರಿಗೆ ಕರೆ ಮಾಡಿ',
          hi: 'थोड़ा भी शक हो तो रुकें और परिवार से पूछें',
          mr: 'जराही शंका आल्यास थांबा आणि कुटुंबीयांना विचारा',
          bn: 'সন্দেহ হলেই থামুন এবং পরিবারের কাউকে জিজ্ঞাসা করুন',
          ta: 'சந்தேகம் வந்தால் நிறுத்தி குடும்பத்தினரிடம் கேளுங்கள்',
          gu: 'જરા પણ શંકા લાગે તો અટકો અને પરિવારને પૂછો'
        },
        text: {
          en: 'Scammers create fake urgency ("Act in 5 minutes!"). Take a calm breath, tap [[Decline]], and ask your children or call 1930 if worried.',
          kn: 'ವಂಚಕರು "5 ನಿಮಿಷದಲ್ಲಿ ಮಾಡಿ" ಎಂದು ಗಡಿಬಿಡಿ ಮಾಡುತ್ತಾರೆ. ಶಾಂತವಾಗಿ [[Decline]] ಒತ್ತಿ, ನಿಮ್ಮ ಮಕ್ಕಳನ್ನು ಕೇಳಿ ಅಥವಾ 1930 ಗೆ ಕರೆ ಮಾಡಿ.',
          hi: 'ठग हमेशा जल्दी मचाते हैं ("अभी 5 मिनट में करें!")। आराम से रुकें, [[Decline]] दबाएँ और परिवार से सलाह लें।',
          mr: 'फसवणूक करणारे नेहमी घाई करतात. शांत राहा, [[Decline]] दाबा आणि मुलांना किंवा घरच्यांना विचारून घ्या.',
          bn: 'প্রতারকরা সবসময় তাড়াহুড়ো করে। শান্ত থাকুন, [[Decline]] চাপুন এবং বাড়ির কাউকে জিজ্ঞাসা করুন।',
          ta: 'மோசடிக்காரர்கள் அவசரப்படுத்துவார்கள். அமைதியாக [[Decline]] தட்டி, உங்கள் பிள்ளைகளிடம் ஆலோசியுங்கள்.',
          gu: 'છેતરપિંડી કરનારા હંમેશા ઉતાવળ કરાવે છે. શાંતિ રાખો, [[Decline]] દબાવો અને પરિવારના સભ્યને પૂછો.'
        }
      }
    ],
    safetyTip: {
      en: 'An [[OTP]] is the key to your bank vault. You only read it yourself on your own screen—never speak it out loud to strangers.',
      kn: '[[OTP]] ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ತಿಜೋರಿಯ ಕೀಲಿಕೈ ಇದ್ದಂತೆ—ಅದನ್ನು ಯಾರಿಗೂ ಬಾಯಿಬಿಟ್ಟು ಹೇಳಬೇಡಿ.',
      hi: '[[OTP]] आपकी तिजोरी की चाबी है—इसे सिर्फ अपने लिए स्क्रीन पर देखें, किसी अनजान को कभी न सुनाएँ।',
      mr: '[[OTP]] ही तुमच्या तिजोरीची चावी आहे—ती कोणालाही सांगू नका.',
      bn: '[[OTP]] আপনার ব্যাংকের চাবির মতো—এটি অচেনা কাউকে কখনো বলবেন না।',
      ta: '[[OTP]] உங்கள் பணப்பெட்டியின் சாவி போன்றது—அதைப் பிறருக்குச் சொல்லாதீர்கள்.',
      gu: '[[OTP]] એ તમારી તિજોરીની ચાવી છે—તે ક્યારેય કોઈ અજાણ્યા વ્યક્તિને કહેવી નહીં.'
    },
    printableTakeaway: {
      en: 'Golden Rule: NEVER enter [[UPI PIN]] to receive money. NEVER share [[OTP]] on a call. Tap [[Decline]] when unsure.',
      kn: 'ಸುವರ್ಣ ನಿಯಮ: ಹಣ ಪಡೆಯಲು [[UPI PIN]] ಬೇಡ. ಕರೆಯಲ್ಲಿ [[OTP]] ಹೇಳಬೇಡಿ. ಅನುಮಾನ ಬಂದರೆ [[Decline]] ಒತ್ತಿ.',
      hi: 'सुनहरा नियम: पैसे लेने के लिए [[UPI PIN]] कभी न डालें। कॉल पर [[OTP]] कभी न बताएँ। शक हो तो [[Decline]] दबाएँ।',
      mr: 'सुवर्ण नियम: पैसे मिळवण्यासाठी [[UPI PIN]] नाही. कॉलवर [[OTP]] नाही. शंका आल्यास [[Decline]] दाबा.',
      bn: 'সোনালী নিয়ম: টাকা পেতে [[UPI PIN]] নয়। ফোনে [[OTP]] নয়। সন্দেহ হলে [[Decline]] চাপুন।',
      ta: 'பொன் விதி: பணம் பெற [[UPI PIN]] வேண்டாம். போனில் [[OTP]] சொல்லாதீர்கள். சந்தேகம் வந்தால் [[Decline]].',
      gu: 'સુવર્ણ નિયમ: પૈસા મેળવવા [[UPI PIN]] નહીં. કૉલ પર [[OTP]] નહીં. શંકા હોય તો [[Decline]] દબાવો.'
    }
  },

  {
    id: 'spot-scam-sms',
    categoryId: 'upi-safety',
    categoryNumber: 5,
    lessonOrder: 17,
    simulatorId: 'spot-scam-sms',
    icon: '🔍',
    estimatedMinutes: 4,
    keywords: [
      'scam sms', 'fake message', 'kyc update', 'electricity cut', 'courier scam',
      'phishing link', 'bit.ly', 'lottery', 'spam message', 'spot scam'
    ],
    title: {
      en: 'Spotting Fake KYC, Courier & Bank Scam SMS',
      kn: 'ನಕಲಿ KYC, ಕೊರಿಯರ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ವಂಚನೆ SMS ಗುರುತಿಸುವುದು',
      hi: 'नकली KYC, कूरियर और बैंक फ्रॉड SMS की पहचान करना',
      mr: 'खोटे KYC, कुरिअर आणि बँक फसवणूक SMS ओळखणे',
      bn: 'ভুয়া KYC, কুরিয়ার ও ব্যাংক প্রতারণার SMS চেনা',
      ta: 'போலி KYC, கூரியர் மற்றும் வங்கி மோசடி SMS-களைக் கண்டறிதல்',
      gu: 'નકલી KYC, કુરિયર અને બેંક ફ્રોડ SMS ઓળખવા'
    },
    summary: {
      en: 'Learn the 3 simple warning signs of a fake message—scary threats, strange short links, and personal mobile numbers—so you never tap a trap.',
      kn: 'ನಕಲಿ ಸಂದೇಶಗಳ 3 ಸುಲಭ ಗುರುತುಗಳನ್ನು ಕಲಿಯಿರಿ—ಭಯ ಹುಟ್ಟಿಸುವ ಬೆದರಿಕೆ, ವಿಚಿತ್ರ ಲಿಂಕ್ ಮತ್ತು ವೈಯಕ್ತಿಕ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ.',
      hi: 'नकली मैसेज के 3 आसान लक्षण पहचानें—डराने वाली धमकी, अजीब लिंक और निजी मोबाइल नंबर—ताकि आप कभी झांसे में न आएँ।',
      mr: 'खोट्या मेसेजच्या 3 सोप्या खुणा ओळखा—घाबरवणारी धमकी, विचित्र लिंक आणि वैयक्तिक मोबाईल नंबर.',
      bn: 'ভুয়া মেসেজের ৩টি সহজ লক্ষণ চিনুন—ভয় দেখানো হুমকি, অচেনা লিংক এবং ব্যক্তিগত মোবাইল নম্বর।',
      ta: 'போலி செய்திகளின் 3 எளிய அறிகுறிகளை அறிந்துகொள்ளுங்கள்—மிரட்டல், விசித்திர இணைப்பு மற்றும் தனிப்பட்ட எண்.',
      gu: 'નકલી મેસેજની 3 સરળ નિશાનીઓ ઓળખો—ડરામણી ધમકી, અજાણી લિંક અને વ્યક્તિગત મોબાઈલ નંબર.'
    },
    steps: [
      {
        stepNumber: 1,
        badge: 'Check Threat',
        title: {
          en: 'Spot artificial panic and threats',
          kn: 'ಹಠಾತ್ ಭಯ ಹುಟ್ಟಿಸುವ ಬೆದರಿಕೆಗಳನ್ನು ಗಮನಿಸಿ',
          hi: 'डराने वाली जल्दबाज़ी और धमकी पर ध्यान दें',
          mr: 'घाबरवणारी घाई आणि धमकी ओळखा',
          bn: 'ভয় দেখানো ও তাড়াহুড়োর ভাষা চিনুন',
          ta: 'அவசர மிரட்டல் வார்த்தைகளைக் கவனியுங்கள்',
          gu: 'ડરામણી ઉતાવળ અને ધમકીઓને ઓળખો'
        },
        text: {
          en: 'Messages saying "Your electricity will be cut tonight!" or "Bank KYC blocked in 2 hours!" are almost always fake tricks to make you panic.',
          kn: '"ಇಂದು ರಾತ್ರಿ ಕರೆಂಟ್ ಕಟ್ ಆಗುತ್ತದೆ" ಅಥವಾ "2 ಗಂಟೆಯಲ್ಲಿ ಬ್ಯಾಂಕ್ ಖಾತೆ ಬಂದ್" ಎನ್ನುವ ಮೆಸೇಜ್‌ಗಳು ನಿಮ್ಮನ್ನು ಹೆದರಿಸುವ ನಕಲಿ ತಂತ್ರಗಳಾಗಿವೆ.',
          hi: '"आज रात बिजली कट जाएगी" या "2 घंटे में खाता बंद होगा" जैसे डरावने मैसेज आपको घबराने के लिए भेजे गए नकली जाल होते हैं।',
          mr: '"आज रात्री वीज कापली जाईल" किंवा "2 तासांत खाते बंद होईल" असे घाबरवणारे मेसेज नेहमी खोटे असतात.',
          bn: '"আজ রাতে বিদ্যুৎ কেটে যাবে" বা "২ ঘণ্টায় অ্যাকাউন্ট বন্ধ হবে" এমন ভয় দেখানো মেসেজ সবসময়ই ভুয়া।',
          ta: '"இன்று இரவு மின்சாரம் துண்டிக்கப்படும்" அல்லது "2 மணி நேரத்தில் கணக்கு முடங்கும்" என்பவை உங்களை பயமுறுத்தும் போலி செய்திகள்.',
          gu: '"આજે રાત્રે વીજળી કપાઈ જશે" કે "2 કલાકમાં ખાતું બંધ થશે" તેવા ડરામણા મેસેજ હંમેશા નકલી હોય છે.'
        }
      },
      {
        stepNumber: 2,
        badge: 'Never Tap Link',
        title: {
          en: 'Do not tap shortened or strange web links',
          kn: 'ಚಿಕ್ಕ ಅಥವಾ ವಿಚಿತ್ರ ವೆಬ್ ಲಿಂಕ್‌ಗಳನ್ನು ಒತ್ತಬೇಡಿ',
          hi: 'अजीब या छोटे किए गए लिंक (bit.ly) पर क्लिक न करें',
          mr: 'संशयित किंवा लहान लिंकवर (bit.ly) क्लिक करू नका',
          bn: 'অচেনা বা ছোট করা লিংকে (bit.ly) ট্যাপ করবেন না',
          ta: 'விசித்திரமான அல்லது சுருக்கப்பட்ட இணைப்புகளைத் தொடாதீர்கள்',
          gu: 'અજાણી કે ટૂંકી કરેલી લિંક (bit.ly) પર ટૅપ ન કરો'
        },
        text: {
          en: 'Real banks never send random links like "bit.ly/kyc-99" or ask you to pay ₹10 for a stuck courier. Never tap unknown blue links.',
          kn: 'ನಿಜವಾದ ಬ್ಯಾಂಕುಗಳು "bit.ly/kyc-99" ನಂತಹ ಲಿಂಕ್ ಕಳುಹಿಸುವುದಿಲ್ಲ ಅಥವಾ ಕೊರಿಯರ್‌ಗೆ ₹10 ಕಟ್ಟಿ ಎಂದು ಕೇಳುವುದಿಲ್ಲ. ಅಪರಿಚಿತ ಲಿಂಕ್ ಒತ್ತಬೇಡಿ.',
          hi: 'असली बैंक कभी "bit.ly/kyc-99" जैसे लिंक नहीं भेजते और न ही कूरियर छुड़ाने को ₹10 माँगते हैं। अनजान नीले लिंक न छुएँ।',
          mr: 'खरी बँक कधीही "bit.ly/kyc-99" सारख्या लिंक पाठवत नाही. अनोळखी निळ्या लिंकवर कधीही टॅप करू नका.',
          bn: 'আসল ব্যাংক কখনো "bit.ly/kyc-99" ধরনের লিংক পাঠায় না বা কুরিয়ারের জন্য ₹১০ চায় না। অচেনা লিংক ছোঁবেন না।',
          ta: 'உண்மையான வங்கிகள் "bit.ly/kyc-99" போன்ற இணைப்புகளை அனுப்பாது. தெரியாத நீல இணைப்புகளைத் தட்டாதீர்கள்.',
          gu: 'અસલી બેંક ક્યારેય "bit.ly/kyc-99" જેવી લિંક મોકલતી નથી. અજાણી ભૂરી લિંક પર ક્યારેય ટૅપ ન કરો.'
        }
      },
      {
        stepNumber: 3,
        badge: 'Delete',
        title: {
          en: 'Delete the message or tap Report spam',
          kn: 'ಆ ಸಂದೇಶವನ್ನು Delete ಮಾಡಿ ಅಥವಾ Report spam ಒತ್ತಿ',
          hi: 'ऐसे मैसेज को Delete करें या Report spam दबाएँ',
          mr: 'तो मेसेज Delete करा किंवा Report spam दाबा',
          bn: 'সেই মেসেজটি Delete করুন বা Report spam চাপুন',
          ta: 'அந்தச் செய்தியை Delete செய்யவும் அல்லது Report spam தட்டவும்',
          gu: 'તે મેસેજને Delete કરો અથવા Report spam દબાવો'
        },
        text: {
          en: 'Look at the sender: scams often come from normal 10-digit mobile numbers (+91 98...). Simply tap [[Delete]] or [[Report spam]] safely.',
          kn: 'ಕಳುಹಿಸಿದವರ ಸಂಖ್ಯೆ ನೋಡಿ: ವಂಚನೆಗಳು ಸಾಮಾನ್ಯವಾಗಿ 10-ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯಿಂದ ಬರುತ್ತವೆ. ಸುರಕ್ಷಿತವಾಗಿ [[Delete]] ಅಥವಾ [[Report spam]] ಒತ್ತಿ.',
          hi: 'भेजने वाले का नंबर देखें: फ्रॉड अक्सर आम 10 अंकों के मोबाइल नंबर से आते हैं। आराम से [[Delete]] या [[Report spam]] दबा दें।',
          mr: 'पाठवणारा नंबर पहा: फसवे मेसेज सामान्य 10 अंकी नंबरवरून येतात. निश्चिंतपणे [[Delete]] किंवा [[Report spam]] दाबा.',
          bn: 'প্রেরকের নম্বর দেখুন: ভুয়া মেসেজ প্রায়ই সাধারণ ১০ সংখ্যার নম্বর থেকে আসে। নির্ভয়ে [[Delete]] বা [[Report spam]] চাপুন।',
          ta: 'அனுப்பியவர் எண்ணைப் பாருங்கள்: மோசடிகள் பெரும்பாலும் சாதாரண 10 இலக்க எண்ணில் வரும். [[Delete]] அல்லது [[Report spam]] தட்டவும்.',
          gu: 'મોકલનારનો નંબર જુઓ: નકલી મેસેજ મોટે ભાગે સામાન્ય 10 અંકના મોબાઈલ નંબર પરથી આવે છે. [[Delete]] કે [[Report spam]] દબાવી દો.'
        }
      }
    ],
    safetyTip: {
      en: 'If you ever worry a bank or electricity message might be real, NEVER tap its link—call the official number printed on your bank card or bill.',
      kn: 'ಯಾವುದಾದರೂ ಸಂದೇಶ ನಿಜವೇ ಎಂಬ ಅನುಮಾನ ಬಂದರೆ ಲಿಂಕ್ ಒತ್ತಬೇಡಿ—ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಕಾರ್ಡ್ ಅಥವಾ ಬಿಲ್ ಮೇಲಿರುವ ಅಧಿಕೃತ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡಿ.',
      hi: 'यदि कभी लगे कि कोई मैसेज असली हो सकता है, तो लिंक पर क्लिक करने के बजाय अपने बैंक कार्ड या बिजली बिल पर छपे असली नंबर पर कॉल करें।',
      mr: 'जर एखादा मेसेज खरा वाटला तरी लिंक उघडू नका—तुमच्या बँक कार्डवर किंवा बिलावर असलेल्या अधिकृत नंबरवर फोन करा.',
      bn: 'কোনো মেসেজ আসল মনে হলেও লিংকে ক্লিক করবেন না—ব্যাংক কার্ড বা বিলের কাগজে লেখা অফিসিয়াল নম্বরে ফোন করে যাচাই করুন।',
      ta: 'ஒரு செய்தி உண்மையோ எனச் சந்தேகம் வந்தால் இணைப்பைத் தொடாதீர்கள்—உங்கள் வங்கி அட்டை அல்லது பில்லில் உள்ள எண்ணிற்கு அழைக்கவும்.',
      gu: 'જો કોઈ મેસેજ સાચો લાગે તો પણ લિંક ન ખોલો—તમારા બેંક કાર્ડ કે બિલ પર છપાયેલા અધિકૃત નંબર પર કૉલ કરીને પૂછો.'
    },
    printableTakeaway: {
      en: '3 Red Flags: Panic threat + Unknown link + Personal mobile number → Never tap link → Tap [[Delete]] / [[Report spam]].',
      kn: '3 ಎಚ್ಚರಿಕೆ ಚಿಹ್ನೆ: ಭಯದ ಬೆದರಿಕೆ + ಅಪರಿಚಿತ ಲಿಂಕ್ + ಮೊಬೈಲ್ ಸಂಖ್ಯೆ → ಲಿಂಕ್ ಒತ್ತಬೇಡಿ → [[Delete]] / [[Report spam]].',
      hi: '3 खतरे: धमकी + अनजान लिंक + 10 अंकों का नंबर → लिंक न छुएँ → [[Delete]] / [[Report spam]] दबाएँ।',
      mr: '3 धोक्याचे संकेत: धमकी + अनोळखी लिंक + मोबाईल नंबर → लिंक उघडू नका → [[Delete]] / [[Report spam]].',
      bn: '৩টি বিপদ সংকেত: হুমকি + অচেনা লিংক + সাধারণ নম্বর → লিংক ছোঁবেন না → [[Delete]] / [[Report spam]]।',
      ta: '3 எச்சரிக்கைகள்: மிரட்டல் + தெரியாத இணைப்பு + தனிப்பட்ட எண் → தொடாதீர்கள் → [[Delete]] / [[Report spam]].',
      gu: '3 લાલ બત્તી: ધમકી + અજાણી લિંક + મોબાઈલ નંબર → લિંક ન ખોલો → [[Delete]] / [[Report spam]] દબાવો.'
    }
  },

  {
    id: 'block-spam-callers',
    categoryId: 'upi-safety',
    categoryNumber: 5,
    lessonOrder: 18,
    simulatorId: 'block-spam-callers',
    icon: '🚫',
    estimatedMinutes: 3,
    keywords: [
      'block number', 'spam call', 'telemarketer', 'unknown caller', 'report spam',
      'harassment call', 'stop unwanted calls', 'block caller'
    ],
    title: {
      en: 'Blocking & Reporting Spam Callers',
      kn: 'ಸ್ಪ್ಯಾಮ್ ಕರೆ ಮಾಡುವವರನ್ನು ಬ್ಲಾಕ್ ಮತ್ತು ರಿಪೋರ್ಟ್ ಮಾಡುವುದು',
      hi: 'स्पैम और अनचाहे कॉलर को ब्लॉक और रिपोर्ट करना',
      mr: 'स्पॅम कॉलरला ब्लॉक आणि रिपोर्ट करणे',
      bn: 'স্প্যাম ও বিরক্তিকর কলার ব্লক এবং রিপোর্ট করা',
      ta: 'ஸ்பேம் அழைப்பாளர்களை Block மற்றும் Report செய்தல்',
      gu: 'સ્પામ અને અણગમતા કૉલરને બ્લોક અને રિપોર્ટ કરવા'
    },
    summary: {
      en: 'Stop annoying sales or scam callers permanently with two easy taps so your phone stays peaceful.',
      kn: 'ಕಿರಿಕಿರಿ ಉಂಟುಮಾಡುವ ಮಾರಾಟ ಅಥವಾ ವಂಚನೆ ಕರೆಗಳನ್ನು ಎರಡೇ ಟ್ಯಾಪ್‌ನಲ್ಲಿ ಶಾಶ್ವತವಾಗಿ ನಿಲ್ಲಿಸಿ.',
      hi: 'परेशान करने वाले या फर्जी कॉल करने वाले नंबरों को बस दो टैप में हमेशा के लिए बंद करें।',
      mr: 'त्रास देणाऱ्या किंवा खोट्या कॉल करणाऱ्या नंबरला दोन सोप्या टॅपमध्ये कायमचे बंद करा.',
      bn: 'বিরক্তিকর বা ভুয়া কলারদের মাত্র দুই ট্যাপেই চিরতরে বন্ধ করুন যাতে আপনার ফোন শান্ত থাকে।',
      ta: 'தொல்லை தரும் விற்பனை அல்லது மோசடி அழைப்புகளை இரண்டு தட்டுகளில் நிரந்தரமாகத் தடுத்து நிம்மதியாக இருங்கள்.',
      gu: 'હેરાન કરતા કે નકલી કૉલ કરનારા નંબરોને માત્ર બે ટૅપમાં હંમેશા માટે બંધ કરી દો.'
    },
    steps: [
      {
        stepNumber: 1,
        badge: 'Recents',
        title: {
          en: 'Open Phone app and tap the spam number',
          kn: 'Phone ಆ್ಯಪ್ ತೆರೆದು ಆ ಸ್ಪ್ಯಾಮ್ ಸಂಖ್ಯೆ ಒತ್ತಿ',
          hi: 'Phone ऐप खोलें और उस अनजान नंबर पर टैप करें',
          mr: 'Phone अ‍ॅप उघडा आणि त्या नंबरवर टॅप करा',
          bn: 'Phone অ্যাপ খুলে সেই অজানা নম্বরে ট্যাপ করুন',
          ta: 'Phone செயலியைத் திறந்து அந்த எண்ணைத் தட்டவும்',
          gu: 'Phone ઍપ ખોલો અને તે અજાણ્યા નંબર પર ટૅપ કરો'
        },
        text: {
          en: 'Open your [[Phone]] app and go to [[Recents]]. Tap on the unwanted or "Suspected spam" phone number.',
          kn: 'ನಿಮ್ಮ [[Phone]] ಆ್ಯಪ್ ತೆರೆದು [[Recents]] ಗೆ ಹೋಗಿ. ಬೇಡದ ಅಥವಾ "Suspected spam" ಸಂಖ್ಯೆಯ ಮೇಲೆ ಟ್ಯಾಪ್ ಮಾಡಿ.',
          hi: 'अपना [[Phone]] ऐप खोलें और [[Recents]] में जाएँ। उस अनचाहे या "Suspected spam" नंबर पर टैप करें।',
          mr: 'तुमचे [[Phone]] अ‍ॅप उघडून [[Recents]] मध्ये जा. त्या अनोळखी किंवा "Suspected spam" नंबरवर टॅप करा.',
          bn: 'আপনার [[Phone]] অ্যাপ খুলে [[Recents]] তালিকায় যান। ওই অবাঞ্ছিত বা "Suspected spam" নম্বরে ট্যাপ করুন।',
          ta: 'உங்கள் [[Phone]] செயலியில் [[Recents]] பகுதிக்குச் சென்று, தேவையற்ற அல்லது "Suspected spam" எண்ணைத் தட்டவும்.',
          gu: 'તમારી [[Phone]] ઍપ ખોલી [[Recents]] માં જાઓ. તે અણગમતા કે "Suspected spam" નંબર પર ટૅપ કરો.'
        }
      },
      {
        stepNumber: 2,
        badge: 'Block / report spam',
        title: {
          en: 'Tap Block / report spam',
          kn: 'Block / report spam ಆಯ್ಕೆ ಒತ್ತಿ',
          hi: 'Block / report spam पर टैप करें',
          mr: 'Block / report spam वर टॅप करा',
          bn: 'Block / report spam-এ ট্যাপ করুন',
          ta: 'Block / report spam என்பதைத் தட்டவும்',
          gu: 'Block / report spam પર ટૅપ કરો'
        },
        text: {
          en: 'Tap [[Block / report spam]] (or tap the [[ⓘ]] info icon first, then [[Block]]). A small confirmation box appears.',
          kn: '[[Block / report spam]] ಒತ್ತಿ (ಅಥವಾ [[ⓘ]] ಐಕಾನ್ ಒತ್ತಿ ನಂತರ [[Block]] ಒತ್ತಿ). ಖಚಿತಪಡಿಸುವ ಬಾಕ್ಸ್ ಕಾಣಿಸುತ್ತದೆ.',
          hi: '[[Block / report spam]] दबाएँ (या पहले [[ⓘ]] दबाकर [[Block]] चुनें)। पुष्टि करने के लिए एक छोटा बॉक्स खुलेगा।',
          mr: '[[Block / report spam]] वर टॅप करा (किंवा [[ⓘ]] दाबून [[Block]] निवडा). खात्री विचारणारा बॉक्स येईल.',
          bn: '[[Block / report spam]] ট্যাপ করুন (বা [[ⓘ]] চেপে [[Block]] বাছুন)। নিশ্চিত করার জন্য একটি ছোট বক্স আসবে।',
          ta: '[[Block / report spam]] தட்டவும் (அல்லது [[ⓘ]] தட்டி [[Block]] தேர்ந்தெடுக்கவும்). உறுதிப்படுத்தும் பெட்டி திறக்கும்.',
          gu: '[[Block / report spam]] દબાવો (અથવા [[ⓘ]] દબાવી [[Block]] પસંદ કરો). ખાતરી કરતો બૉક્સ ખુલશે.'
        }
      },
      {
        stepNumber: 3,
        badge: 'Block',
        title: {
          en: 'Confirm by tapping Block',
          kn: 'Block ಒತ್ತಿ ಖಚಿತಪಡಿಸಿ',
          hi: 'Block दबाकर पक्का करें',
          mr: 'Block दाबून निश्चित करा',
          bn: 'Block চেপে নিশ্চিত করুন',
          ta: 'Block தட்டி உறுதிப்படுத்தவும்',
          gu: 'Block દબાવીને પાક્કું કરો'
        },
        text: {
          en: 'Keep "Report call as spam" ticked if it was a scammer, and tap [[Block]]. That number can never ring or SMS you again.',
          kn: 'ಅದು ವಂಚಕ ಕರೆಯಾಗಿದ್ದರೆ "Report call as spam" ಗುರುತು ಉಳಿಸಿ [[Block]] ಒತ್ತಿ. ಆ ಸಂಖ್ಯೆಯಿಂದ ಇನ್ನೆಂದೂ ಕರೆ ಅಥವಾ SMS ಬರುವುದಿಲ್ಲ.',
          hi: 'अगर वह फर्जी कॉलर था तो "Report call as spam" पर टिक रहने दें और [[Block]] दबा दें। अब उस नंबर से कभी कॉल नहीं आएगी।',
          mr: 'जर तो फसवणूक करणारा कॉल असेल तर "Report call as spam" निवडलेले ठेवून [[Block]] दाबा. त्या नंबरवरून पुन्हा कॉल येणार नाही.',
          bn: 'প্রতারক হলে "Report call as spam"-এ টিক রেখে [[Block]] চাপুন। ওই নম্বর থেকে আর কখনো কল বা মেসেজ আসবে না।',
          ta: 'மோசடி அழைப்பு எனில் "Report call as spam" என்பதைத் தேர்ந்தெடுத்தபடி [[Block]] தட்டவும். அந்த எண் இனி அழைக்காது.',
          gu: 'જો તે નકલી કૉલર હોય તો "Report call as spam" ટિક રાખી [[Block]] દબાવો. તે નંબર પરથી ફરી ક્યારેય કૉલ નહીં આવે.'
        }
      }
    ],
    safetyTip: {
      en: 'You can also register for free DND (Do Not Disturb) or report fraud calls via the government [[Chakshu]] portal / helpline 1930.',
      kn: 'ಅನಗತ್ಯ ಕರೆ ತಡೆಯಲು DND ಸೇವೆ ಬಳಸಬಹುದು ಅಥವಾ ವಂಚನೆ ಕರೆಗಳನ್ನು ಸರ್ಕಾರದ 1930 ಸಹಾಯವಾಣಿಗೆ ತಿಳಿಸಬಹುದು.',
      hi: 'फर्जी कॉल या मैसेज की शिकायत आप सरकार के [[Chakshu]] पोर्टल या साइबर हेल्पलाइन 1930 पर भी कर सकते हैं।',
      mr: 'फसवणूक करणाऱ्या कॉलची तक्रार तुम्ही सरकारी [[Chakshu]] पोर्टलवर किंवा 1930 हेल्पलाइनवर करू शकता.',
      bn: 'ভুয়া কলের অভিযোগ আপনি সরকারি [[Chakshu]] পোর্টাল অথবা ১৯৩০ হেল্পলাইনে জানাতে পারেন।',
      ta: 'மோசடி அழைப்புகளை அரசின் [[Chakshu]] தளம் அல்லது 1930 உதவி எண்ணிலும் புகாரளிக்கலாம்.',
      gu: 'નકલી કૉલની ફરિયાદ તમે સરકારના [[Chakshu]] પોર્ટલ અથવા 1930 હેલ્પલાઈન પર પણ કરી શકો છો.'
    },
    printableTakeaway: {
      en: 'Open [[Phone]] → [[Recents]] → Tap caller → [[Block / report spam]] → Tap [[Block]].',
      kn: '[[Phone]] ತೆರೆಯಿರಿ → [[Recents]] → ಸಂಖ್ಯೆ ಒತ್ತಿ → [[Block / report spam]] → [[Block]] ಒತ್ತಿ.',
      hi: '[[Phone]] खोलें → [[Recents]] → नंबर चुनें → [[Block / report spam]] → [[Block]] दबाएँ।',
      mr: '[[Phone]] उघडा → [[Recents]] → नंबर निवडा → [[Block / report spam]] → [[Block]] दाबा.',
      bn: '[[Phone]] খুলুন → [[Recents]] → নম্বরে চাপুন → [[Block / report spam]] → [[Block]] চাপুন।',
      ta: '[[Phone]] → [[Recents]] → எண்ணைத் தட்டவும் → [[Block / report spam]] → [[Block]].',
      gu: '[[Phone]] ખોલો → [[Recents]] → નંબર પર ટૅપ કરો → [[Block / report spam]] → [[Block]] દબાવો.'
    }
  }
];

/**
 * Returns all 18 lessons owned by Member 4 (Categories 3, 4 & 5).
 */
export function getAllCommSafetyLessons() {
  return COMM_SAFETY_LESSONS;
}

/**
 * Finds a lesson by its unique id or simulatorId.
 * @param {string} lessonId
 */
export function getCommSafetyLessonById(lessonId) {
  if (!lessonId) return null;
  return (
    COMM_SAFETY_LESSONS.find(
      (lesson) => lesson.id === lessonId || lesson.simulatorId === lessonId
    ) || null
  );
}

/**
 * Returns lessons belonging to one of Categories 3, 4, or 5.
 * Accepts canonical categoryId ('whatsapp-comm', 'daily-services', 'upi-safety'),
 * categoryNumber (3, 4, 5), or common legacy IDs ('cat-3', 'comm', etc.).
 * @param {string|number} categoryKey
 */
export function getCommSafetyLessonsByCategory(categoryKey) {
  const normalized = String(categoryKey ?? '').trim().toLowerCase();
  const matchedCat = COMM_SAFETY_CATEGORIES.find(
    (cat) =>
      cat.id === normalized ||
      String(cat.categoryNumber) === normalized ||
      cat.legacyIds.includes(normalized)
  );
  if (!matchedCat) return [];
  return COMM_SAFETY_LESSONS.filter((lesson) => lesson.categoryId === matchedCat.id);
}

/**
 * Resolves a localized string field with graceful fallback to English.
 * @param {Record<string, string>|string} field
 * @param {string} lang
 */
export function pickLocalizedText(field, lang = 'en') {
  if (!field) return '';
  if (typeof field === 'string') return field;
  return field[lang] || field.en || '';
}

if (typeof globalThis !== 'undefined') {
  globalThis.SAHAYAK_COMM_SAFETY_DATA = {
    SUPPORTED_LANGUAGES,
    COMM_SAFETY_CATEGORIES,
    COMM_SAFETY_LESSONS,
    getAllCommSafetyLessons,
    getCommSafetyLessonById,
    getCommSafetyLessonsByCategory,
    pickLocalizedText
  };
}
