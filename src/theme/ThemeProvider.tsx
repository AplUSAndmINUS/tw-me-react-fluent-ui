import React from 'react';
import { initializeIcons } from '@fluentui/font-icons-mdl2';

import { useUserPreferencesStore } from '../store/store-specs/userPreferencesStore';
import { useNavigationStore } from '../store/store-specs/navigationStore';

import {
  ThemeContextType,
  ThemeMode,
  themeMap,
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

// ThemeProvider component
export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  // console.log('[ThemeProvider] MOUNT');
  const { preferences, setPreference, toggleTheme } = useUserPreferencesStore();
  const { currentView } = useNavigationStore();
  const themeMode = preferences.themeMode;
  const [theme, setTheme] = React.useState(themeMap[themeMode]);
  const [previousTheme, setPreviousTheme] = React.useState<ThemeMode | null>(
    null
  );

  // New state for reading direction and layout preferences
  const [readingDirection, setReadingDirection] =
    React.useState<ReadingDirection>('ltr');
  const [layoutPreference, setLayoutPreference] =
    React.useState<LayoutPreference>('right-handed');

  // Handle theme changes
  React.useEffect(() => {
    // console.log('[ThemeProvider] themeMode effect', themeMode);
    applyThemeToDocument(themeMode);
    setTheme(themeMap[themeMode]);
  }, [themeMode]);

  // Handle background image two theme switching
  React.useEffect(() => {
    // console.log('[ThemeProvider] background/theme effect', {
    //   currentView,
    //   background: preferences.backgroundImage,
    //   themeMode,
    // });
    if (currentView === 'home' && preferences.backgroundImage === 'two') {
      if (themeMode === 'light') {
        setPreviousTheme('light');
        setPreference('themeMode', 'dark');
      }
    } else if (previousTheme) {
      // If we're leaving home page or background image two and we have a previous theme, restore it
      setPreference('themeMode', previousTheme);
      setPreviousTheme(null);
    }
  }, [
    currentView,
    preferences.backgroundImage,
    themeMode,
    setPreference,
    previousTheme,
  ]);

  // Handle system theme changes
  React.useEffect(() => {
    // console.log('[ThemeProvider] system theme effect', preferences.themeMode);
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

    const handleChange = (e: MediaQueryListEvent) => {
      // Only update if user hasn't explicitly set a theme
      if (!preferences.themeMode) {
        setPreference('themeMode', e.matches ? 'dark' : 'light');
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [preferences.themeMode, setPreference]);

  // Handle reading direction changes
  React.useEffect(() => {
    // console.log('[ThemeProvider] reading direction effect', readingDirection);
    document.documentElement.dir = readingDirection;
    document.documentElement.lang = readingDirection === 'rtl' ? 'ar' : 'en';
  }, [readingDirection]);

  // Handle layout preference changes
  React.useEffect(() => {
    // console.log('[ThemeProvider] layout preference effect', layoutPreference);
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
      setPreference('themeMode', mode);
    }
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
    setThemeMode: (mode: ThemeMode) => setPreference('themeMode', mode),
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

  // console.log('[ThemeProvider] value', value);

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};
