import { createContext, useContext, useEffect, useMemo, useState } from 'react';

export const THEME_CONFIGS = {
  light: {
    id: 'light',
    label: 'Arctic Silver',
    shortLabel: 'Light',
    bgPrimary: '#F5F7FA',
    bgSecondary: '#DFE7EF',
    surface: '#FFFFFF',
    textPrimary: '#202832',
    textSecondary: '#4A6078',
    accent: '#5B7A9D',
    accentSecondary: '#7894B5',
    border: '#DCE3EB',
    threeBg: '#F5F7FA',
    threeWire: '#6B88A9',
    threeMetal: '#CBD5E1',
    threeNode: '#4A6078',
    threeLight: '#FFFFFF',
    threeAccentLight: '#9DB6D1',
  },
  dark: {
    id: 'dark',
    label: 'Midnight Glass',
    shortLabel: 'Dark',
    bgPrimary: '#080C14',
    bgSecondary: '#121C2C',
    surface: '#182334',
    textPrimary: '#E8EDF5',
    textSecondary: '#B2C0D0',
    accent: '#6699FF',
    accentSecondary: '#4B7BE5',
    border: '#25364D',
    threeBg: '#080C14',
    threeWire: '#6699FF',
    threeMetal: '#263854',
    threeNode: '#8CB4FF',
    threeLight: '#6699FF',
    threeAccentLight: '#93C5FD',
  },
  professional: {
    id: 'professional',
    label: 'Executive Ivory',
    shortLabel: 'Pro',
    bgPrimary: '#FAF8F3',
    bgSecondary: '#E8E2D6',
    surface: '#FFFFFF',
    textPrimary: '#292722',
    textSecondary: '#585550',
    accent: '#24354B',
    accentSecondary: '#B5A58A',
    border: '#DFD8C8',
    threeBg: '#FAF8F3',
    threeWire: '#24354B',
    threeMetal: '#B5A58A',
    threeNode: '#B5A58A',
    threeLight: '#FAF8F3',
    threeAccentLight: '#B5A58A',
  },
};

export const MOTION_MODES = {
  full: { id: 'full', label: 'Full Motion' },
  reduced: { id: 'reduced', label: 'Reduced Motion' },
  static: { id: 'static', label: 'Static Experience' },
};

const THEME_STORAGE_KEY = 'charan-portfolio-theme';
const MOTION_STORAGE_KEY = 'charan-portfolio-motion';
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved && saved in THEME_CONFIGS) return saved;
    } catch {
      // Ignore storage errors
    }
    return 'light';
  });

  const [motionMode, setMotionMode] = useState(() => {
    try {
      const saved = window.localStorage.getItem(MOTION_STORAGE_KEY);
      if (saved && saved in MOTION_MODES) return saved;
    } catch {
      // Ignore storage errors
    }
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return 'reduced';
    }
    return 'full';
  });

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('data-theme', theme);
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', THEME_CONFIGS[theme].bgPrimary);
    }

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-motion', motionMode);
    try {
      window.localStorage.setItem(MOTION_STORAGE_KEY, motionMode);
    } catch {
      // Ignore storage errors
    }
  }, [motionMode]);

  const value = useMemo(() => {
    const isStatic = motionMode === 'static';
    const isReduced = motionMode === 'reduced' || isStatic;
    return {
      theme,
      setTheme,
      motionMode,
      setMotionMode,
      themeConfig: THEME_CONFIGS[theme],
      isDark: theme === 'dark',
      isLight: theme === 'light',
      isProfessional: theme === 'professional',
      isStatic,
      isReduced,
    };
  }, [theme, motionMode]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
