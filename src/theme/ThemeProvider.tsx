import React from 'react';
import { initializeIcons } from '@fluentui/font-icons-mdl2';

import {
  ThemeContextType,
  ThemeMode,
  themeMap,
  getInitialThemeMode,
  applyThemeToDocument,
  IExtendedTheme,
} from './theme';

// Initialize Fluent UI icons once at the application level
initializeIcons();

// Reading direction types
export type ReadingDirection = 'ltr' | 'rtl';
export type LayoutPreference = 'right-handed' | 'left-handed';

// Create context with default values
const ThemeContext = React.createContext<
  ThemeContextType & { fluentTheme: IExtendedTheme }
>({
  theme: themeMap.light,
  themeMode: 'light',
  setThemeMode: () => {},
  toggleTheme: () => {},
  setAccessibilityTheme: () => {},
  // New reading direction and layout preferences
  readingDirection: 'ltr',
  layoutPreference: 'right-handed',
  setReadingDirection: () => {},
  setLayoutPreference: () => {},
  toggleReadingDirection: () => {},
  toggleLayoutPreference: () => {},
  fluentTheme: themeMap.light,
});

// Custom hook for using the theme context
export const useAppTheme = () => React.useContext(ThemeContext);

// ThemeProvider componentu
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [themeMode, setThemeMode] = React.useState<ThemeMode>(
    getInitialThemeMode()
  );
  const [theme, setTheme] = React.useState(themeMap[themeMode]);

  // New state for reading direction and layout preferences
  const [readingDirection, setReadingDirection] =
    React.useState<ReadingDirection>('ltr');
  const [layoutPreference, setLayoutPreference] =
    React.useState<LayoutPreference>('right-handed');

  // Handle theme changes
  React.useEffect(() => {
    applyThemeToDocument(themeMode);
    setTheme(themeMap[themeMode]);
  }, [themeMode]);

  // Handle system theme changes
  React.useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = (e: MediaQueryListEvent) => {
      if (!localStorage.getItem('app-theme-mode')) {
        setThemeMode(e.matches ? 'dark' : 'light');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  // Handle reading direction changes
  React.useEffect(() => {
    document.documentElement.dir = readingDirection;
    document.documentElement.lang = readingDirection === 'rtl' ? 'ar' : 'en';
  }, [readingDirection]);

  // Handle layout preference changes
  React.useEffect(() => {
    document.documentElement.classList.toggle(
      'left-handed',
      layoutPreference === 'left-handed'
    );
  }, [layoutPreference]);

  // Set specific accessibility theme
  const setAccessibilityTheme = (mode: ThemeMode) => {
    if (
      ['high-contrast', 'protanopia', 'deuteranopia', 'tritanopia'].includes(
        mode
      )
    ) {
      setThemeMode(mode);
    }
  };

  // Toggle between light and dark themes only
  const toggleTheme = () => {
    setThemeMode((prevMode) => {
      if (prevMode === 'light') return 'dark';
      return 'light';
    });
  };

  // Toggle reading direction
  const toggleReadingDirection = () => {
    setReadingDirection((prev) => (prev === 'ltr' ? 'rtl' : 'ltr'));
  };

  // Toggle layout preference
  const toggleLayoutPreference = () => {
    setLayoutPreference((prev) =>
      prev === 'right-handed' ? 'left-handed' : 'right-handed'
    );
  };

  const value = {
    theme,
    themeMode,
    setThemeMode,
    toggleTheme,
    setAccessibilityTheme,
    // New values and functions
    readingDirection,
    layoutPreference,
    setReadingDirection,
    setLayoutPreference,
    toggleReadingDirection,
    toggleLayoutPreference,
    fluentTheme: themeMap.light,
  };

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};
