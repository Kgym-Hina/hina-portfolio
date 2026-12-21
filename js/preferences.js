// Resolve preferences before the stylesheet loads to avoid a light first frame.
const preferences = (() => {
  const systemTheme = matchMedia('(prefers-color-scheme: dark)');
  const options = { theme: ['light', 'dark'], language: ['zh', 'en'] };
  const keys = { theme: 'bg8lrr-portfolio-theme', language: 'bg8lrr-portfolio-language' };
  const mode = { theme: 'auto', language: 'auto' };

  for (const key of Object.keys(mode)) {
    try {
      const saved = localStorage.getItem(keys[key]);
      if (options[key].includes(saved)) mode[key] = saved;
    } catch { /* Use browser settings if storage is unavailable. */ }
  }

  function set(key, value) {
    mode[key] = value;
    try {
      if (value === 'auto') localStorage.removeItem(keys[key]);
      else localStorage.setItem(keys[key], value);
    } catch { /* Keep this choice for the current visit. */ }
  }

  function language() {
    if (mode.language !== 'auto') return mode.language;
    const locales = navigator.languages?.length ? navigator.languages : [navigator.language];
    return locales.map(locale => locale.toLowerCase().split('-')[0])
      .find(code => options.language.includes(code)) || 'en';
  }

  function applyTheme() {
    const theme = mode.theme === 'auto' ? (systemTheme.matches ? 'dark' : 'light') : mode.theme;
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#101622' : '#d8ebfa';
  }

  applyTheme();
  systemTheme.addEventListener('change', applyTheme);
  document.documentElement.lang = language() === 'zh' ? 'zh-CN' : 'en';
  return { mode, set, language, applyTheme };
})();
