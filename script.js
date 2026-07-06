/* Header scroll behavior */
const header = document.getElementById('siteHeader');
if (header) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) { header.classList.add('scrolled'); }
    else { header.classList.remove('scrolled'); }
  });
}

/* ---------- THEME (light/dark) ---------- */
function applyTheme(theme){
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('gent-theme', theme);
  document.querySelectorAll('.theme-toggle').forEach(btn => {
    btn.textContent = theme === 'dark' ? '☀' : '☾';
    btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  });
}

function toggleTheme(){
  const current = document.documentElement.getAttribute('data-theme') || 'light';
  applyTheme(current === 'dark' ? 'light' : 'dark');
}

(function initTheme(){
  const saved = localStorage.getItem('gent-theme');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  applyTheme(saved || (prefersDark ? 'dark' : 'light'));
})();

/* ---------- LANGUAGE (en/ru/uz) ---------- */
function applyLanguage(lang){
  localStorage.setItem('gent-lang', lang);
  document.documentElement.setAttribute('lang', lang === 'en' ? 'en' : lang);

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const text = i18nText(key, lang);
    if (text !== null) el.textContent = text;
  });

  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    const text = i18nText(key, lang);
    if (text !== null) el.innerHTML = text;
  });

  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const text = i18nText(key, lang);
    if (text !== null) el.setAttribute('placeholder', text);
  });

  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });

  // Let page-specific scripts (e.g. the planner) know language changed,
  // so they can re-render dynamically generated content.
  document.dispatchEvent(new CustomEvent('gent-lang-changed', { detail: { lang } }));
}

function i18nText(key, lang){
  if (typeof I18N === 'undefined') return null;
  const entry = I18N[key];
  if (!entry) return null;
  return entry[lang] || entry.en || null;
}

(function initLanguage(){
  const saved = localStorage.getItem('gent-lang');
  const lang = saved || 'en';
  // Run after DOM is ready and translations.js has loaded.
  document.addEventListener('DOMContentLoaded', () => applyLanguage(lang));
})();
