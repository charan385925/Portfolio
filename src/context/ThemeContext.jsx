import { createContext, useContext, useEffect, useMemo, useState } from 'react';

export const THEME_CONFIGS = {
  light: {
    id: 'light',
    label: 'Editorial Mist',
    shortLabel: 'Light',
    bgPrimary: '#F8FAFC',
    bgSecondary: '#E2E8F0',
    surface: '#FFFFFF',
    textPrimary: '#172B42',
    textSecondary: '#64748B',
    accent: '#547DA5',
    accentSecondary: '#C7D9EB',
    border: '#CBD5E1',
    threeBg: '#F8FAFC',
    threeWire: '#547DA5',
    threeMetal: '#CBD5E1',
    threeNode: '#172B42',
    threeLight: '#FFFFFF',
    threeAccentLight: '#C7D9EB',
  },
  dark: {
    id: 'dark',
    label: 'Midnight Bento',
    shortLabel: 'Dark',
    bgPrimary: '#09090F',
    bgSecondary: '#141420',
    surface: '#24243B',
    textPrimary: '#F5F5FA',
    textSecondary: '#B5B5C8',
    accent: '#818CF8',
    accentSecondary: '#C4B5FD',
    accentTertiary: '#60A5FA',
    border: '#2E2E4A',
    threeBg: '#09090F',
    threeWire: '#818CF8',
    threeMetal: '#24243B',
    threeNode: '#C4B5FD',
    threeLight: '#818CF8',
    threeAccentLight: '#60A5FA',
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

export const MOBILE_THEME_CONFIGS = {
  light: {
    id: 'light',
    label: 'Ivory Emerald',
    shortLabel: 'Light',
    bgPrimary: '#FAF8F2',
    bgSecondary: '#E6EFE9',
    surface: '#FFFFFF',
    textPrimary: '#0B1220',
    textSecondary: '#334155',
    accent: '#064E3B',
    accentSecondary: '#D4AF77',
    border: '#C8D8CE',
    threeBg: '#FAF8F2',
    threeWire: '#064E3B',
    threeMetal: '#D4AF77',
    threeNode: '#0B1220',
    threeLight: '#FAF8F2',
    threeAccentLight: '#D4AF77',
  },
  dark: {
    id: 'dark',
    label: 'Midnight Emerald',
    shortLabel: 'Dark',
    bgPrimary: '#0B1220',
    bgSecondary: '#1E293B',
    surface: '#131F32',
    textPrimary: '#F1F5F9',
    textSecondary: '#CBD5E1',
    accent: '#2DD4BF',
    accentSecondary: '#D4AF77',
    accentTertiary: '#064E3B',
    border: '#2F3F52',
    threeBg: '#0B1220',
    threeWire: '#2DD4BF',
    threeMetal: '#D4AF77',
    threeNode: '#2DD4BF',
    threeLight: '#2DD4BF',
    threeAccentLight: '#D4AF77',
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

  const [isMobileViewport, setIsMobileViewport] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768;
  });

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const syncViewport = () => setIsMobileViewport(mq.matches);
    syncViewport();
    mq.addEventListener('change', syncViewport);
    return () => mq.removeEventListener('change', syncViewport);
  }, []);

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
    const activeConfig = isMobileViewport
      ? MOBILE_THEME_CONFIGS[theme]
      : THEME_CONFIGS[theme];
    return {
      theme,
      setTheme,
      motionMode,
      setMotionMode,
      themeConfig: activeConfig,
      isDark: theme === 'dark',
      isLight: theme === 'light',
      isProfessional: theme === 'professional',
      isStatic,
      isReduced,
      isMobileViewport,
    };
  }, [theme, motionMode, isMobileViewport]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
