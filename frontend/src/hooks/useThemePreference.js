import { useEffect, useState } from 'react';
import { safeLocalStorage } from '../utils/safeStorage';

const preferenceKey = 'ueh_tcc_theme_preference';
const validPreference = value => ['light', 'dark', 'system'].includes(value) ? value : 'system';

function systemTheme() {
  try {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export default function useThemePreference() {
  // The old key stored the resolved theme on every visit, even without a user
  // choice. It cannot identify an explicit override; start this preference at system.
  const [themePreference, setThemePreference] = useState(() => validPreference(safeLocalStorage.getItem(preferenceKey)));
  const [deviceTheme, setDeviceTheme] = useState(systemTheme);
  const theme = themePreference === 'system' ? deviceTheme : themePreference;

  useEffect(() => {
    let query;
    try { query = window.matchMedia('(prefers-color-scheme: dark)'); } catch { return; }
    const onChange = () => setDeviceTheme(query.matches ? 'dark' : 'light');
    if (query.addEventListener) {
      query.addEventListener('change', onChange);
      return () => query.removeEventListener('change', onChange);
    }
    if (query.addListener) {
      query.addListener(onChange);
      return () => query.removeListener(onChange);
    }
  }, []);

  useEffect(() => {
    const onStorage = event => {
      if (event.key === preferenceKey || event.key === null) {
        setThemePreference(validPreference(safeLocalStorage.getItem(preferenceKey)));
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  useEffect(() => {
    safeLocalStorage.setItem(preferenceKey, themePreference);
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.classList.toggle('light-theme', theme === 'light');
    root.style.colorScheme = theme;
    root.dataset.themePreference = themePreference;
    const browserColor = document.getElementById('app-theme-color');
    if (browserColor) browserColor.content = theme === 'dark' ? '#101114' : '#f4f2ec';
  }, [theme, themePreference]);

  const chooseTheme = value => setThemePreference(validPreference(value));
  const toggleTheme = () => setThemePreference(theme === 'light' ? 'dark' : 'light');
  return { theme, themePreference, setThemePreference: chooseTheme, setTheme: chooseTheme, toggleTheme };
}
