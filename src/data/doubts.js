/* Member 2 — Common Doubts Dataset & Synonym Map (Aligned to 6-Category Team Curriculum) */
(function (global) {
  'use strict';

  const SYNONYM_GROUPS = [
    ['sound', 'audio', 'volume', 'speaker', 'loud', 'quiet', 'mute', 'silent', 'ring', 'ringer', 'hear', 'hearing', 'noise', 'voice'],
    ['wifi', 'wi-fi', 'internet', 'network', 'online', 'signal', 'connection', 'connect', 'disconnected', 'offline', 'router', 'data', 'hotspot'],
    ['battery', 'charge', 'charging', 'charger', 'power', 'dead', 'drain', 'draining', 'percent', 'plug', 'cable', 'cord'],
    ['screen', 'display', 'brightness', 'dark', 'dim', 'bright', 'glare', 'light', 'see', 'black', 'sleep', 'timeout'],
    ['text', 'font', 'size', 'zoom', 'bigger', 'larger', 'small', 'tiny', 'read', 'reading', 'letters', 'words', 'magnify', 'keyboard', 'typing'],
    ['call', 'phone', 'dial', 'answer', 'pickup', 'hangup', 'missed', 'voicemail', 'contact', 'number', 'calling', 'emergency', '112', 'ice'],
    ['message', 'messages', 'sms', 'chat', 'whatsapp', 'reply', 'send', 'inbox', 'group', 'status', 'delete'],
    ['photo', 'photos', 'picture', 'pictures', 'pic', 'camera', 'gallery', 'image', 'images', 'screenshot', 'video', 'album', 'document', 'pdf'],
    ['storage', 'space', 'memory', 'full', 'delete', 'clean', 'cleanup', 'clear', 'room'],
    ['scam', 'spam', 'fraud', 'fake', 'suspicious', 'phishing', 'block', 'junk', 'unknown', 'stranger', 'link', 'virus', 'otp'],
    ['upi', 'pay', 'payment', 'qr', 'gpay', 'phonepe', 'paytm', 'bhim', 'money', 'bank', 'transfer', 'pin', 'scan'],
    ['password', 'passcode', 'pin', 'lock', 'unlock', 'forgot', 'pattern', 'fingerprint', 'face', 'login', 'account', 'security'],
    ['bluetooth', 'headphones', 'earbuds', 'earphones', 'airpods', 'wireless', 'pair', 'pairing', 'car'],
    ['slow', 'freeze', 'frozen', 'stuck', 'hang', 'hanging', 'crash', 'restart', 'reboot', 'turnoff', 'update', 'lag'],
    ['app', 'apps', 'application', 'install', 'download', 'update', 'playstore', 'store', 'icon', 'missing', 'ad', 'ads']
  ];

  const COMMON_DOUBTS = [
    {
      id: 'no-sound-ring',
      question: 'Why is my phone not ringing or making sound?',
      shortAnswer: 'Your phone may be on Silent, Vibrate, or Do Not Disturb, or the Ring volume might be turned all the way down.',
      steps: [
        'Press the Volume Up button on the side of your phone several times.',
        'Swipe down from the top of the screen and check that Silent or Do Not Disturb is turned OFF.',
        'Open Settings (the gear icon) -> Sound & Vibration -> make sure Ring volume and Media volume sliders are raised.',
        'Check if Bluetooth is connected to nearby headphones or a speaker that is playing the sound instead.'
      ],
      keywords: ['no sound', 'not ringing', 'silent', 'mute', 'volume low', 'cant hear phone'],
      categoryId: 'phone-basics',
      lessonId: 'sound-and-volume',
      symbolId: 'sound'
    },
    {
      id: 'wifi-not-connecting',
      question: 'How do I fix Wi-Fi or hotspot when the internet stops working?',
      shortAnswer: 'Turning Wi-Fi off and back on—or reconnecting to your home network—solves most connection drops.',
      steps: [
        'Swipe down from the top of your screen and look for the Wi-Fi fan symbol.',
        'Tap Wi-Fi to turn it OFF, wait 5 seconds, then tap it again to turn it ON.',
        'If it still says "No Internet", open Settings -> Wi-Fi and tap your home network name.',
        'If needed, unplug your home Wi-Fi router for 30 seconds and plug it back in.'
      ],
      keywords: ['wifi not working', 'no internet', 'offline', 'network disconnected', 'cant go online', 'hotspot'],
      categoryId: 'internet-apps',
      lessonId: 'connect-wifi',
      symbolId: 'wifi'
    },
    {
      id: 'battery-draining-fast',
      question: 'Why is my battery draining fast or not charging?',
      shortAnswer: 'High screen brightness, many open apps, or a loose charging cable are the most common reasons.',
      steps: [
        'Check that the charging cable is pushed firmly into both the wall adapter and the phone.',
        'Lower your screen brightness slightly by swiping down from the top of the screen.',
        'Open Settings -> Battery and turn on Battery Saver when you are away from a charger.',
        'Avoid leaving the phone in very hot places or direct sunlight while charging.'
      ],
      keywords: ['battery dies fast', 'wont charge', 'power drain', 'charging slow', 'phone dead'],
      categoryId: 'phone-basics',
      lessonId: 'battery-care',
      symbolId: 'battery'
    },
    {
      id: 'text-too-small',
      question: 'How can I make the words and icons on my screen bigger?',
      shortAnswer: 'You can increase Text Size and Display Size in Settings without changing any apps.',
      steps: [
        'Open Settings (the gear icon on your Home screen).',
        'Tap Display (or Display & Brightness).',
        'Tap Font size (or Text Size) and drag the slider to the right until words look comfortable.',
        'Optional: turn on Bold text so letters stand out more clearly.'
      ],
      keywords: ['small text', 'cant read screen', 'bigger font', 'zoom text', 'large letters'],
      categoryId: 'phone-basics',
      lessonId: 'screen-and-text',
      symbolId: 'settings'
    },
    {
      id: 'screen-too-dark',
      question: 'Why is my screen too dark to see outdoors?',
      shortAnswer: 'Auto-brightness may have dimmed the screen, or your brightness slider is too low.',
      steps: [
        'Swipe down from the top of the screen to open Quick Settings.',
        'Find the sun-shaped brightness slider and slide it to the right.',
        'If the screen goes dark too quickly while reading, open Settings -> Display -> Screen timeout and choose 2 minutes.'
      ],
      keywords: ['screen dark', 'cant see screen', 'dim display', 'brightness low', 'screen turns off fast'],
      categoryId: 'phone-basics',
      lessonId: 'screen-and-text',
      symbolId: 'settings'
    },
    {
      id: 'suspicious-scam-message',
      question: 'What should I do if I get a suspicious text, OTP request, or fake UPI link?',
      shortAnswer: 'Do not tap any links, reply, or enter your UPI PIN to receive money. Block and delete the sender right away.',
      steps: [
        'Stop and do not tap any blue links inside unexpected messages about prizes, KYC, banks, or deliveries.',
        'Remember: you NEVER enter your UPI PIN or share a 6-digit OTP to receive money.',
        'Open the message or call details and tap Block / Report Spam.',
        'If it claims to be your bank or family member, hang up and call their real saved number directly.'
      ],
      keywords: ['scam text', 'spam call', 'fake bank link', 'suspicious message', 'fraud alert', 'upi scam', 'otp'],
      categoryId: 'upi-safety',
      lessonId: 'spot-scams',
      symbolId: 'lock'
    },
    {
      id: 'safe-upi-payment',
      question: 'How do I check I am paying the right person before entering my UPI PIN?',
      shortAnswer: 'Always verify the receiver name displayed on screen and the exact Rupee amount before typing your 4- or 6-digit UPI PIN.',
      steps: [
        'Scan only a trusted shop QR code or pick a verified contact.',
        'Read the receiver name shown at the top of the payment screen carefully.',
        'Double-check the Rupee amount so there are no extra zeroes.',
        'Cover your screen from bystanders before typing your UPI PIN.'
      ],
      keywords: ['upi pay', 'qr code', 'upi pin', 'send money safely', 'gpay phonepe'],
      categoryId: 'upi-safety',
      lessonId: 'safe-upi-qr',
      symbolId: 'lock'
    },
    {
      id: 'whatsapp-delete-mistake',
      question: 'How do I delete a WhatsApp message I sent by mistake?',
      shortAnswer: 'Press and hold the message, tap Delete, and choose "Delete for everyone" so nobody else sees it.',
      steps: [
        'Open the WhatsApp chat and press and hold the message you want to remove.',
        'Tap the Trash / Delete icon at the top of the screen.',
        'Choose "Delete for everyone" (not just "Delete for me").'
      ],
      keywords: ['whatsapp delete', 'wrong message', 'unsend whatsapp', 'delete for everyone'],
      categoryId: 'whatsapp-comm',
      lessonId: 'whatsapp-delete',
      symbolId: 'search'
    },
    {
      id: 'storage-almost-full',
      question: 'My phone says "Storage Almost Full" — what can I safely clear?',
      shortAnswer: 'Old duplicate photos, large videos, and items sitting in the Trash/Recently Deleted folder take up the most space.',
      steps: [
        'Open your Photos or Gallery app and go to Albums -> Recently Deleted (or Trash) and empty it.',
        'Review long videos you no longer need and delete duplicates.',
        'Open Settings -> Storage to see which categories use the most room.',
        'Do not delete system apps; remove only unused downloaded apps you recognize.'
      ],
      keywords: ['memory full', 'no space left', 'storage warning', 'delete photos for space'],
      categoryId: 'daily-services',
      lessonId: 'manage-storage',
      symbolId: 'camera'
    },
    {
      id: 'cant-find-app',
      question: 'Where did my app go? I cannot find it on my Home screen.',
      shortAnswer: 'Apps are rarely deleted by accident—they are usually on another Home page or inside the App Search bar.',
      steps: [
        'Swipe left or right across your Home screen pages to check extra pages.',
        'Tap the Search bar (magnifying glass icon) on your phone or swipe down in the middle of the Home screen.',
        'Type the first 2 or 3 letters of the app name (for example, "Cam" for Camera).',
        'Press and hold the app icon if you want to drag it back to your first Home screen.'
      ],
      keywords: ['missing app', 'lost icon', 'find app', 'search phone', 'disappeared app'],
      categoryId: 'internet-apps',
      lessonId: 'find-anything',
      symbolId: 'search'
    },
    {
      id: 'bluetooth-headphones',
      question: 'How do I connect wireless headphones or a speaker with Bluetooth?',
      shortAnswer: 'Turn on Bluetooth in Settings, put the headphones in pairing mode, and tap their name on screen.',
      steps: [
        'Turn on your headphones or speaker and hold its power/pair button until a small light blinks.',
        'On your phone, open Settings -> Bluetooth and make sure Bluetooth is ON.',
        'Wait a few seconds for your headphones name to appear under Available Devices, then tap it.',
        'Remember to turn Bluetooth off or disconnect when finished if you want phone calls to play through the phone speaker again.'
      ],
      keywords: ['connect earbuds', 'pair bluetooth', 'wireless speaker', 'headphones not connecting'],
      categoryId: 'internet-apps',
      lessonId: 'bluetooth-basics',
      symbolId: 'bluetooth'
    },
    {
      id: 'forgot-passcode-lock',
      question: 'How do I keep my phone locked safely without forgetting my passcode?',
      shortAnswer: 'Use a memorable 4-to-6-digit PIN written down in a safe private place at home, and enable fingerprint or face unlock if comfortable.',
      steps: [
        'Open Settings -> Security & Privacy (or Face ID & Passcode).',
        'Choose a PIN that is easy for you to remember, avoiding obvious ones like 1234 or your birth year.',
        'Write your PIN on paper and store it safely at home—never inside the phone itself.',
        'You can also add Fingerprint unlock so you only need the PIN occasionally.'
      ],
      keywords: ['lock screen', 'forgot pin', 'passcode help', 'fingerprint setup', 'phone security'],
      categoryId: 'phone-security',
      lessonId: 'lock-and-pin',
      symbolId: 'lock'
    },
    {
      id: 'answer-or-save-contact',
      question: 'How do I save a family member’s number so their name shows when they call?',
      shortAnswer: 'Open your Recent Calls list, tap the info button next to their number, and choose Create New Contact.',
      steps: [
        'Open the green Phone app and tap Recents (or Call History).',
        'Tap the small "i" or person icon beside the number you want to save.',
        'Tap Create New Contact (or Add to Contacts).',
        'Type their first and last name, then tap Save in the top corner.'
      ],
      keywords: ['save phone number', 'add contact', 'caller name', 'missed call', 'answer call'],
      categoryId: 'phone-basics',
      lessonId: 'calls-and-contacts',
      symbolId: 'sound'
    }
  ];

  global.AppDoubts = {
    COMMON_DOUBTS,
    SYNONYM_GROUPS
  };
})(window);
