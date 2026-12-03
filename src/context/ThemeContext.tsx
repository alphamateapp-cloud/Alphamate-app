import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

export type ThemeMode = 'dark' | 'light';

export const THEME_STORAGE_KEY = 'alphamate_theme';
export const CUSTOM_APP_BG_STORAGE_KEY = 'alphamate_custom_app_bg_v1';
export const CUSTOM_APP_BG_DIM_KEY = 'alphamate_custom_app_bg_dim_v1';
const DARK_THEME_COLOR = '#09070F';
const LIGHT_THEME_COLOR = '#F5F3FA';

interface ThemeContextValue {
  theme: ThemeMode;
  isDark: boolean;
  isLight: boolean;
  setTheme: (mode: ThemeMode) => void;
  toggleTheme: () => void;
  customAppBackground: string | null;
  customAppBackgroundDim: number;
  setCustomAppBackground: (dataUrl: string | null) => void;
  setCustomAppBackgroundDim: (dim: number) => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

function isValidTheme(value: unknown): value is ThemeMode {
  return value === 'dark' || value === 'light';
}

export function getInitialTheme(): ThemeMode {
  try {
    if (typeof window !== 'undefined') {
      const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (isValidTheme(stored)) {
        return stored;
      }
    }
  } catch {
    // Ignore storage access errors in restricted browser contexts
  }
  return 'dark';
}

function getInitialCustomBg(): string | null {
  try {
    if (typeof window !== 'undefined') {
      const stored = window.localStorage.getItem(CUSTOM_APP_BG_STORAGE_KEY);
      if (stored && (stored.startsWith('data:image/') || stored.startsWith('https://') || stored.startsWith('http://'))) {
        return stored;
      }
    }
  } catch {
    // ignore
  }
  return null;
}

function getInitialCustomBgDim(): number {
  try {
    if (typeof window !== 'undefined') {
      const raw = Number(window.localStorage.getItem(CUSTOM_APP_BG_DIM_KEY));
      if (Number.isFinite(raw) && raw >= 0.15 && raw <= 0.85) {
        return raw;
      }
    }
  } catch {
    // ignore
  }
  return 0.45;
}

export function applyThemeToDocument(theme: ThemeMode): void {
  if (typeof document !== 'undefined') {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    root.classList.toggle('light', theme === 'light');
    root.dataset.theme = theme;
    root.style.colorScheme = theme;

    const metaThemeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute(
        'content',
        theme === 'dark' ? DARK_THEME_COLOR : LIGHT_THEME_COLOR
      );
    }
  }

  try {
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    }
  } catch {
    // Ignore storage write errors
  }
}

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<ThemeMode>(() => getInitialTheme());
  const [customAppBackground, setCustomAppBackgroundState] = useState<string | null>(() =>
    getInitialCustomBg()
  );
  const [customAppBackgroundDim, setCustomAppBackgroundDimState] = useState<number>(() =>
    getInitialCustomBgDim()
  );

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  // Synchronize theme & custom background across tabs
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === THEME_STORAGE_KEY && isValidTheme(event.newValue)) {
        setThemeState(event.newValue);
      } else if (event.key === CUSTOM_APP_BG_STORAGE_KEY) {
        setCustomAppBackgroundState(event.newValue || null);
      } else if (event.key === CUSTOM_APP_BG_DIM_KEY && event.newValue) {
        const parsed = Number(event.newValue);
        if (Number.isFinite(parsed)) setCustomAppBackgroundDimState(parsed);
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeState(mode);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const setCustomAppBackground = useCallback((dataUrl: string | null) => {
    setCustomAppBackgroundState(dataUrl);
    try {
      if (dataUrl) {
        window.localStorage.setItem(CUSTOM_APP_BG_STORAGE_KEY, dataUrl);
      } else {
        window.localStorage.removeItem(CUSTOM_APP_BG_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota issues
    }
  }, []);

  const setCustomAppBackgroundDim = useCallback((dim: number) => {
    const clamped = Math.min(0.85, Math.max(0.15, dim));
    setCustomAppBackgroundDimState(clamped);
    try {
      window.localStorage.setItem(CUSTOM_APP_BG_DIM_KEY, String(clamped));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      isDark: theme === 'dark',
      isLight: theme === 'light',
      setTheme,
      toggleTheme,
      customAppBackground,
      customAppBackgroundDim,
      setCustomAppBackground,
      setCustomAppBackgroundDim,
    }),
    [
      theme,
      setTheme,
      toggleTheme,
      customAppBackground,
      customAppBackgroundDim,
      setCustomAppBackground,
      setCustomAppBackgroundDim,
    ]
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return ctx;
}
