/* Member 2 — Forgiving Voice & Synonym Search + Search-Triggered Common Doubts Hub */
(function (global) {
  'use strict';

  const STOP_WORDS = new Set([
    'a', 'an', 'and', 'are', 'as', 'at', 'be', 'by', 'can', 'do', 'does',
    'for', 'from', 'get', 'how', 'i', 'if', 'in', 'is', 'it', 'me', 'my',
    'of', 'on', 'or', 'phone', 'please', 'should', 'the', 'this', 'to',
    'what', 'when', 'where', 'why', 'will', 'with', 'you', 'your'
  ]);

  const CONTRACTIONS = {
    "cant": "can not",
    "can't": "can not",
    "wont": "will not",
    "won't": "will not",
    "dont": "do not",
    "don't": "do not",
    "didnt": "did not",
    "didn't": "did not",
    "isnt": "is not",
    "isn't": "is not",
    "whats": "what is",
    "what's": "what is",
    "im": "i am",
    "i'm": "i am",
    "wi-fi": "wifi"
  };

  // Maps Member 1's 7 supported languages to Web Speech API BCP-47 tags
  const VOICE_LOCALE_MAP = {
    en: 'en-IN',
    kn: 'kn-IN',
    hi: 'hi-IN',
    mr: 'mr-IN',
    bn: 'bn-IN',
    ta: 'ta-IN',
    gu: 'gu-IN'
  };

  function normalizeText(raw) {
    if (!raw) return '';
    let text = String(raw)
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');

    Object.keys(CONTRACTIONS).forEach((key) => {
      const escaped = key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      text = text.replace(new RegExp(`\\b${escaped}\\b`, 'g'), CONTRACTIONS[key]);
    });

    return text
      .replace(/[^a-z0-9\u0900-\u0D7F\s]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  function tokenize(raw, dropStopWords = true) {
    const normalized = normalizeText(raw);
    if (!normalized) return [];
    const tokens = normalized.split(' ').filter(Boolean);
    if (!dropStopWords) return tokens;
    const meaningful = tokens.filter((t) => !STOP_WORDS.has(t));
    return meaningful.length > 0 ? meaningful : tokens;
  }

  function editDistance(a, b) {
    if (a === b) return 0;
    const lenA = a.length;
    const lenB = b.length;
    if (lenA === 0) return lenB;
    if (lenB === 0) return lenA;
    if (Math.abs(lenA - lenB) > 2) return 3;

    let prev = new Array(lenB + 1);
    let curr = new Array(lenB + 1);
    for (let j = 0; j <= lenB; j++) prev[j] = j;

    for (let i = 1; i <= lenA; i++) {
      curr[0] = i;
      for (let j = 1; j <= lenB; j++) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        curr[j] = Math.min(
          prev[j] + 1,
          curr[j - 1] + 1,
          prev[j - 1] + cost
        );
      }
      const tmp = prev;
      prev = curr;
      curr = tmp;
    }
    return prev[lenB];
  }

  function maxAllowedTypos(word) {
    if (word.length <= 2) return 0;
    if (word.length <= 5) return 1;
    return 2;
  }

  function buildSynonymIndex(synonymGroups) {
    const index = new Map();
    const allSynonymWords = [];

    (synonymGroups || []).forEach((group) => {
      const normalizedGroup = group.map((w) => normalizeText(w)).filter(Boolean);
      normalizedGroup.forEach((word) => {
        if (!index.has(word)) index.set(word, new Set());
        normalizedGroup.forEach((syn) => index.get(word).add(syn));
        allSynonymWords.push(word);
      });
    });

    return { index, allSynonymWords: Array.from(new Set(allSynonymWords)) };
  }

  function expandQueryTokens(queryTokens, synData) {
    const expanded = [];
    queryTokens.forEach((token) => {
      const variants = new Set([token]);
      let matchedVia = 'direct';

      if (synData.index.has(token)) {
        synData.index.get(token).forEach((s) => variants.add(s));
        matchedVia = 'synonym';
      } else {
        const limit = maxAllowedTypos(token);
        for (const synWord of synData.allSynonymWords) {
          if (
            (token.length >= 3 && synWord.startsWith(token)) ||
            (limit > 0 && editDistance(token, synWord) <= limit)
          ) {
            variants.add(synWord);
            if (synData.index.has(synWord)) {
              synData.index.get(synWord).forEach((s) => variants.add(s));
            }
            matchedVia = 'forgiving';
          }
        }
      }

      expanded.push({
        original: token,
        variants: Array.from(variants),
        matchedVia
      });
    });
    return expanded;
  }

  function scoreDoubt(doubt, normalizedQuery, expandedTokens) {
    const titleNorm = normalizeText(doubt.question);
    const shortNorm = normalizeText(doubt.shortAnswer);
    const keywordsNorm = (doubt.keywords || []).map(normalizeText).join(' ');
    const stepsNorm = (doubt.steps || []).map(normalizeText).join(' ');
    const combinedTokens = new Set([
      ...tokenize(titleNorm, false),
      ...tokenize(keywordsNorm, false),
      ...tokenize(shortNorm, false),
      ...tokenize(stepsNorm, false)
    ]);

    let score = 0;
    const matchReasons = new Set();

    if (normalizedQuery.length >= 3) {
      if (titleNorm.includes(normalizedQuery)) {
        score += 45;
        matchReasons.add('Exact phrase match');
      } else if (keywordsNorm.includes(normalizedQuery)) {
        score += 38;
        matchReasons.add('Topic match');
      } else if (shortNorm.includes(normalizedQuery)) {
        score += 24;
      }
    }

    let matchedTokenGroups = 0;

    expandedTokens.forEach(({ original, variants }) => {
      let bestTokenScore = 0;
      let tokenReason = '';

      for (const variant of variants) {
        const isOriginal = variant === original;
        const limit = maxAllowedTypos(variant);

        for (const docWord of combinedTokens) {
          if (docWord === variant) {
            const pts = isOriginal ? 20 : 14;
            if (pts > bestTokenScore) {
              bestTokenScore = pts;
              tokenReason = isOriginal ? 'Exact word match' : `Related word ("${original}")`;
            }
          } else if (variant.length >= 3 && (docWord.startsWith(variant) || variant.startsWith(docWord))) {
            const pts = isOriginal ? 13 : 9;
            if (pts > bestTokenScore) {
              bestTokenScore = pts;
              tokenReason = isOriginal ? 'Partial word match' : `Related topic ("${original}")`;
            }
          } else if (limit > 0 && editDistance(variant, docWord) <= limit) {
            const pts = isOriginal ? 11 : 8;
            if (pts > bestTokenScore) {
              bestTokenScore = pts;
              tokenReason = `Forgiving spelling match ("${original}")`;
            }
          }
        }
      }

      if (bestTokenScore > 0) {
        matchedTokenGroups += 1;
        score += bestTokenScore;
        if (tokenReason) matchReasons.add(tokenReason);
      }
    });

    if (expandedTokens.length > 1 && matchedTokenGroups === expandedTokens.length) {
      score += 15;
    }

    return {
      doubt,
      score,
      reasons: Array.from(matchReasons)
    };
  }

  function createSearchController(options) {
    const doubtsSource = (global.AppDoubts && global.AppDoubts.COMMON_DOUBTS) || [];
    const synonymSource = (global.AppDoubts && global.AppDoubts.SYNONYM_GROUPS) || [];
    const synData = buildSynonymIndex(synonymSource);

    const searchInput = document.getElementById('search-input');
    const clearBtn = document.getElementById('clear-search-btn');
    const voiceBtn = document.getElementById('voice-search-btn');
    const voiceStatus = document.getElementById('voice-status');
    const hubSection = document.getElementById('doubts-hub');
    const hubSummary = document.getElementById('doubts-hub-summary');
    const hubResults = document.getElementById('doubts-hub-results');

    const onOpenLesson = options && typeof options.onOpenLesson === 'function' ? options.onOpenLesson : null;
    const onPrintDoubt = options && typeof options.onPrintDoubt === 'function' ? options.onPrintDoubt : null;
    const getLang = options && typeof options.getLang === 'function' ? options.getLang : () => 'en';

    function search(rawQuery) {
      const normalizedQuery = normalizeText(rawQuery);
      if (!normalizedQuery) return [];
      const queryTokens = tokenize(rawQuery, true);
      const expanded = expandQueryTokens(queryTokens, synData);

      return doubtsSource
        .map((doubt) => scoreDoubt(doubt, normalizedQuery, expanded))
        .filter((entry) => entry.score > 0)
        .sort((a, b) => b.score - a.score);
    }

    function escapeHtml(str) {
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function renderHub(rawQuery) {
      if (!hubSection || !hubResults || !hubSummary) return;

      const trimmed = String(rawQuery || '').trim();
      if (clearBtn) {
        clearBtn.hidden = trimmed.length === 0;
      }

      if (!trimmed) {
        hubSection.hidden = true;
        hubResults.innerHTML = '';
        hubSummary.textContent = '';
        return;
      }

      const matches = search(trimmed);
      hubSection.hidden = false;

      if (matches.length === 0) {
        hubSummary.textContent = `No exact common doubts matched "${trimmed}". Try one of these everyday topics:`;
        hubResults.innerHTML = `
          <div class="doubt-empty">
            <p>Try searching simple words like <strong>no sound</strong>, <strong>wifi</strong>, <strong>battery</strong>, <strong>upi</strong>, <strong>whatsapp</strong>, or <strong>scam</strong>.</p>
            <div class="quick-doubt-chips" role="group" aria-label="Suggested search topics">
              <button type="button" class="chip-btn" data-suggest="no sound">No sound</button>
              <button type="button" class="chip-btn" data-suggest="wifi not working">Wi-Fi problem</button>
              <button type="button" class="chip-btn" data-suggest="upi payment">UPI payment</button>
              <button type="button" class="chip-btn" data-suggest="whatsapp delete">WhatsApp delete</button>
              <button type="button" class="chip-btn" data-suggest="scam message">Scam message</button>
            </div>
          </div>
        `;
        return;
      }

      hubSummary.textContent = `Found ${matches.length} Common Doubt${matches.length === 1 ? '' : 's'} for "${trimmed}"`;

      hubResults.innerHTML = matches
        .slice(0, 5)
        .map(({ doubt, reasons }) => {
          const badge = reasons.length > 0 ? `<span class="doubt-match-badge">${escapeHtml(reasons[0])}</span>` : '';
          const stepsHtml = (doubt.steps || [])
            .map((step) => `<li>${escapeHtml(step)}</li>`)
            .join('');
          const lessonBtn = doubt.categoryId && doubt.lessonId
            ? `<button type="button" class="btn btn-secondary btn-sm" data-open-doubt="${escapeHtml(doubt.id)}" data-open-category="${escapeHtml(doubt.categoryId)}" data-open-lesson="${escapeHtml(doubt.lessonId)}">Open Related Lesson</button>`
            : '';

          return `
            <article class="doubt-card" data-doubt-id="${escapeHtml(doubt.id)}">
              <div class="doubt-card-header">
                <h3 class="doubt-question">${escapeHtml(doubt.question)}</h3>
                ${badge}
              </div>
              <p class="doubt-answer">${escapeHtml(doubt.shortAnswer)}</p>
              <ol class="doubt-steps">${stepsHtml}</ol>
              <div class="doubt-actions">
                <button type="button" class="btn btn-outline btn-sm" data-print-doubt="${escapeHtml(doubt.id)}">Print Cheat Sheet</button>
                ${lessonBtn}
              </div>
            </article>
          `;
        })
        .join('');
    }

    function setQueryAndSearch(query) {
      if (searchInput) {
        searchInput.value = query;
      }
      renderHub(query);
    }

    if (searchInput) {
      searchInput.addEventListener('input', (event) => {
        renderHub(event.target.value);
      });
    }

    const searchForm = document.getElementById('search-form');
    if (searchForm) {
      searchForm.addEventListener('submit', (event) => {
        event.preventDefault();
        renderHub(searchInput ? searchInput.value : '');
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        setQueryAndSearch('');
        if (voiceStatus) voiceStatus.textContent = '';
        if (searchInput) searchInput.focus();
      });
    }

    if (hubResults) {
      hubResults.addEventListener('click', (event) => {
        const suggestBtn = event.target.closest('[data-suggest]');
        if (suggestBtn) {
          setQueryAndSearch(suggestBtn.getAttribute('data-suggest') || '');
          return;
        }

        const printBtn = event.target.closest('[data-print-doubt]');
        if (printBtn) {
          const doubtId = printBtn.getAttribute('data-print-doubt');
          const found = doubtsSource.find((d) => d.id === doubtId);
          if (found && onPrintDoubt) {
            onPrintDoubt(found);
          }
          return;
        }

        const lessonBtn = event.target.closest('[data-open-lesson]');
        if (lessonBtn && onOpenLesson) {
          const doubtId = lessonBtn.getAttribute('data-open-doubt');
          const catId = lessonBtn.getAttribute('data-open-category');
          const lessonId = lessonBtn.getAttribute('data-open-lesson');
          const doubt = doubtsSource.find((d) => d.id === doubtId) || null;
          onOpenLesson(catId, lessonId, doubt);
          setQueryAndSearch('');
        }
      });
    }

    // Voice Search setup (Web Speech API, synced with active language)
    const SpeechRecognition = global.SpeechRecognition || global.webkitSpeechRecognition;
    let recognition = null;
    let isListening = false;

    function updateVoiceUI(listening, message) {
      isListening = listening;
      if (voiceBtn) {
        voiceBtn.setAttribute('aria-pressed', String(listening));
        voiceBtn.classList.toggle('is-listening', listening);
        voiceBtn.textContent = listening ? 'Listening… Tap to Stop' : 'Voice Search';
      }
      if (voiceStatus && typeof message === 'string') {
        voiceStatus.textContent = message;
      }
    }

    if (voiceBtn) {
      voiceBtn.addEventListener('click', () => {
        if (!SpeechRecognition) {
          updateVoiceUI(false, 'Voice search is not supported in this browser. Please type your question in the box.');
          if (searchInput) searchInput.focus();
          return;
        }

        if (isListening && recognition) {
          recognition.stop();
          updateVoiceUI(false, 'Voice search stopped.');
          return;
        }

        try {
          const langCode = String(getLang() || 'en').toLowerCase();
          recognition = new SpeechRecognition();
          recognition.lang = VOICE_LOCALE_MAP[langCode] || 'en-IN';
          recognition.interimResults = true;
          recognition.maxAlternatives = 3;

          recognition.onstart = () => {
            updateVoiceUI(true, 'Listening… Speak naturally, for example: "My phone has no sound".');
          };

          recognition.onresult = (event) => {
            let transcript = '';
            for (let i = 0; i < event.results.length; i++) {
              transcript += event.results[i][0].transcript;
            }
            const clean = transcript.trim();
            if (clean) {
              setQueryAndSearch(clean);
            }
            if (event.results[event.results.length - 1].isFinal) {
              updateVoiceUI(false, `Heard: "${clean}"`);
            }
          };

          recognition.onerror = (event) => {
            const errMap = {
              'not-allowed': 'Microphone permission was blocked. Please allow mic access or type your question.',
              'no-speech': 'No speech was heard. Tap Voice Search and try again.',
              'audio-capture': 'No microphone was detected on this device.',
              'network': 'Voice recognition needs an internet connection; typing works offline anytime.'
            };
            updateVoiceUI(false, errMap[event.error] || 'Could not complete voice search. Please type your question.');
          };

          recognition.onend = () => {
            if (isListening) {
              updateVoiceUI(false, voiceStatus ? voiceStatus.textContent : '');
            }
          };

          recognition.start();
        } catch (_err) {
          updateVoiceUI(false, 'Could not start microphone. Please type your question instead.');
        }
      });
    }

    return {
      search,
      renderHub,
      setQueryAndSearch,
      normalizeText,
      editDistance
    };
  }

  global.AppSearchDoubts = {
    createSearchController,
    normalizeText,
    tokenize,
    editDistance
  };
})(window);
