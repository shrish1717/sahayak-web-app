# Sahayak — Accessible Digital Literacy Web App (PWA)

**Sahayak** is an offline-first, zero-login Progressive Web App (PWA) that teaches smartphone, communication, and digital payment safety skills to Indian senior citizens in their own language without fear of breaking their phone or losing money[cite: 1].

---

## 1. Core Features

- **7-Language Onboarding Gate:** Opens directly without passwords or sign-ups, letting seniors choose from **English, ಕನ್ನಡ (Kannada), हिन्दी (Hindi), मराठी (Marathi), বাংলা (Bengali), தமிழ் (Tamil), and ગુજરાતી (Gujarati)** along with their preferred text size and display mode[cite: 1].
- **Anchored Bilingual Instruction:** Translates headings, menus, and step guides into the chosen regional language while keeping exact phone button names (such as `Search`, `Settings`, `Install`, `Delete for Everyone`) inside clear **English keycap badges** so users can match the words on their screen[cite: 1].
- **Senior-First Accessibility:** Features glare-free warm background colors (`#FAF8F5`), large zoomable text (`100%`–`135%`), **WCAG AAA High-Contrast Mode**, and large **52px–56px** touch targets for comfortable reading and tapping[cite: 1].
- **Calm 3-Screen Navigation:** Moves smoothly across **Category Hub → Category Lesson Menu → Focused Lesson View** with clear breadcrumbs and back buttons so beginners never feel lost[cite: 1].
- **Voice Search & Search-Triggered Doubts:** Includes a **Speak to Search** microphone button with smart keyword matching, while keeping **Common WhatsApp & Phone Doubts** hidden until searched to avoid screen clutter[cite: 1].
- **Read-Aloud Step Narrator:** A **"Listen to Steps"** audio button reads instructions slowly in the selected language while highlighting each active step on screen[cite: 1].
- **Safe Sandbox Phone Simulators:** Clickable mock phone screens where seniors can practice UPI QR payments (with a dummy PIN), WhatsApp actions, screen locks, Wi-Fi/Bluetooth setup, and spotting scam SMS messages with zero real-world risk[cite: 1].
- **Offline PWA, Symbol Glossary & Cheat Sheets:** Works 100% offline once added to the home screen, includes an **8-icon Visual Phone Symbol Glossary** (`⚙️`, `⋮`, `📎`, `🔍`, `🎤`, `↗️`, `🔒`, `📲`), and offers one-tap printable lesson summaries[cite: 1].

---

## 2. Curriculum Overview (6 Categories • 38 Lessons)

1. **Phone Basics & Contacts (9 Lessons):** Saving contacts, brightness/volume/ringtone, camera & photos, alarms & medicine reminders, emergency calls & SOS, searching an installed app, changing wallpaper, screen lock (PIN/password/fingerprint), and adding multiple languages to the keypad[cite: 1].
2. **Internet, Apps & Device Connections (5 Lessons):** Wi-Fi & mobile hotspot, installing an app safely, uninstalling an unwanted app, pairing Bluetooth speakers/earphones, and searching safely on Google & YouTube[cite: 1].
3. **WhatsApp & Family Communication (8 Lessons):** Audio/video calls, voice notes, sharing photos & live location, deleting a wrongly sent message (*Delete for Everyone*), muting noisy groups & storage, setting/watching Status, sending PDF documents, and creating a family group[cite: 1].
4. **Everyday Internet & Essential Services (5 Lessons):** Google Maps directions, booking a cab/auto, ordering medicines & groceries, accessing DigiLocker & Aadhaar/Health IDs, and reading/translating web pages[cite: 1].
5. **Safe UPI & Scam Protection (5 Lessons):** Paying via UPI QR code safely, checking bank balance & history, the Golden Rule of OTPs & UPI PINs, spotting fake SMS/KYC/courier scams, and blocking/reporting spam callers[cite: 1].
6. **Mobile Phone Security & Device Protection (6 Lessons):** *Find My Device*, Google Play Protect, managing app permissions, phone & app updates, hiding sensitive lock-screen notifications, and SIM security & Google Contacts/Photos backup[cite: 1].

---

## 3. How Lessons Should Be Written

- Keep every lesson broken into **3 to 4 short, numbered, single-action steps** using warm, conversational language with zero technical jargon[cite: 1].
- State both **what to tap** and **what happens next** so beginners feel reassured[cite: 1].
- Wrap exact English smartphone button/menu names in double brackets (e.g., `[[Search]]`, `[[Settings]]`, `[[Install]]`) so `i18n-engine.js` renders them as English keycap badges across all 7 languages[cite: 1].

---

## 4. Project Folder & File Structure

```text
Sahayak_web_app/
├── .gitignore                        # Git ignore rules
├── README.md                         # Project guide
├── index.html                        # Main HTML shell
├── manifest.json                     # PWA manifest
├── sw.js                             # Offline Service Worker
└── src/
    ├── assets/
    │   ├── icons/
    │   │   ├── icon-192.png          # App icon (192x192)
    │   │   └── icon-512.png          # App icon (512x512)
    │   └── audio/
    │       └── chime.mp3             # Confirmation chime
    ├── css/
    │   ├── theme.css                 # Color & high-contrast themes
    │   ├── typography.css            # Fonts & text scaling
    │   ├── layout.css                # SPA grid & tap targets
    │   ├── simulators.css            # Mock phone & keycap badges
    │   └── print.css                 # Printable cheat sheet styles
    ├── data/
    │   ├── i18n-ui.js                # 7-language UI & glossary strings
    │   ├── doubts.js                 # 7-language common doubts
    │   ├── lessons-device-security.js # Categories 1, 2 & 6 (20 lessons)
    │   └── lessons-comm-safety.js    # Categories 3, 4 & 5 (18 lessons)
    └── js/
        ├── app.js                    # App initialization
        ├── state-storage.js          # localStorage state manager
        ├── onboarding.js             # 7-language onboarding gate
        ├── i18n-engine.js            # Translator & [[Keycap]] parser
        ├── router.js                 # 3-screen SPA router
        ├── search-doubts.js          # Voice/synonym search & doubts
        ├── speech-tts.js             # Read-aloud TTS narrator
        ├── glossary-print.js         # Symbol glossary & print modal
        ├── simulator-host.js         # Simulator loader
        ├── simulators-device.js      # Cat 1, 2 & 6 simulators
        └── simulators-comm-upi.js    # Cat 3, 4 & 5 simulators