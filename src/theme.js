const THEME_KEY = 'divmaaer-theme';

export function preferredTheme() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch { /* The theme still works when browser storage is unavailable. */ }
  return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
}

export function applyTheme(theme, remember = false) {
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
  if (remember) {
    try { localStorage.setItem(THEME_KEY, theme); } catch { /* Keep the current session preference. */ }
  }
}
