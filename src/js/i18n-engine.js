window.renderAnchoredText = function (rawText) {
  if (!rawText) return '';
  const escaped = String(rawText)
    .replace(/&/g, '&')
    .replace(/</g, '<')
    .replace(/>/g, '>');
  return escaped.replace(/\[\[(.*?)\]\]/g, '<kbd class="phone-term">$1</kbd>');
};

window.applyLanguage = function (langCode) {
  const dict = (window.I18N_UI && window.I18N_UI[langCode]) || (window.I18N_UI && window.I18N_UI.en);
  document.documentElement.lang = langCode;
  if (!dict) return;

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
};