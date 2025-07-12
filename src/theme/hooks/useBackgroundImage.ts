import React from 'react';
import { useLocation } from 'react-router-dom';

import { useUserPreferencesStore } from '../../store/store-specs/userPreferencesStore';

const BACKGROUND_STORAGE_KEY = 'home-background-toggle';
const ORIGINAL_THEME_KEY = 'original-theme-before-force';

const useBackgroundImage = () => {
  const location = useLocation();
  const { preferences, setPreference } = useUserPreferencesStore();
  const prevPathRef = React.useRef<string | null>(null);
  const themeRef = React.useRef(preferences.themeMode);

  // Always start with 'one' - don't read from localStorage on init
  const [currentBackground, setCurrentBackground] = React.useState<
    'one' | 'two'
  >('one');

  const isHomePage = location.pathname === '/' || location.pathname === '/home';

  // Keep theme ref updated
  React.useEffect(() => {
    themeRef.current = preferences.themeMode;
  }, [preferences.themeMode]);

  // Handle navigation-triggered background toggling
  React.useEffect(() => {
    const prevPath = prevPathRef.current;
    const currentPath = location.pathname;
    const prevWasHome = prevPath === '/' || prevPath === '/home';
    const prevWasOnboarding = prevPath?.includes('/onboarding');

    console.log(
      `[useBackgroundImage] Navigation: ${prevPath} -> ${currentPath}`
    );

    // On first mount only (not re-mounts), read from localStorage if available
    if (prevPath === null) {
      const stored = localStorage.getItem(BACKGROUND_STORAGE_KEY);
      if (stored && (stored === 'one' || stored === 'two')) {
        console.log(
          `[useBackgroundImage] First mount, restoring background: ${stored}`
        );
        setCurrentBackground(stored as 'one' | 'two');
      } else {
        console.log(`[useBackgroundImage] First mount, starting with: one`);
      }
      prevPathRef.current = currentPath;
      return;
    }

    // Only process actual navigation changes (not same path)
    if (prevPath === currentPath) {
      console.log(`[useBackgroundImage] Same path, ignoring: ${currentPath}`);
      return;
    }

    // Returning TO home page (from non-home) - toggle background
    // BUT exclude onboarding flow since that's initial setup, not navigation
    if (!prevWasHome && !prevWasOnboarding && isHomePage) {
      const newBackground = currentBackground === 'one' ? 'two' : 'one';
      console.log(
        `[useBackgroundImage] Returning to home: toggling ${currentBackground} -> ${newBackground}`
      );
      setCurrentBackground(newBackground);
      localStorage.setItem(BACKGROUND_STORAGE_KEY, newBackground);
    } else if (prevWasOnboarding && isHomePage) {
      console.log(
        `[useBackgroundImage] Coming from onboarding: keeping background as ${currentBackground}`
      );
    }

    prevPathRef.current = currentPath;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]); // Intentionally excluding currentBackground and isHomePage to prevent loops

  // Handle theme forcing based on background when on home page
  React.useEffect(() => {
    // Add a small delay to ensure background state has updated
    const timer = setTimeout(() => {
      const originalTheme = localStorage.getItem(ORIGINAL_THEME_KEY);
      const currentTheme = themeRef.current;

      console.log(
        `[useBackgroundImage] Theme effect - Home: ${isHomePage}, Background: ${currentBackground}, Current theme: ${currentTheme}, Original stored: ${originalTheme}`
      );

      if (!isHomePage) {
        // Not on home page - restore original theme if we forced dark mode
        if (originalTheme && currentTheme === 'dark') {
          console.log(
            `[useBackgroundImage] Not on home page: Restoring original theme: ${originalTheme}`
          );
          localStorage.removeItem(ORIGINAL_THEME_KEY);
          setPreference('themeMode', originalTheme);
        } else {
          console.log(
            `[useBackgroundImage] Not on home page, no theme changes needed`
          );
        }
        return;
      }

      // On home page logic
      if (currentBackground === 'two') {
        // Background 'two' - force dark mode ONLY if originally light
        if (currentTheme === 'light' && !originalTheme) {
          console.log(
            '[useBackgroundImage] Background two + light mode: Forcing dark mode'
          );
          localStorage.setItem(ORIGINAL_THEME_KEY, 'light');
          setPreference('themeMode', 'dark');
        } else if (currentTheme !== 'dark' && originalTheme === 'light') {
          console.log(
            '[useBackgroundImage] Background two + original was light: Forcing dark mode'
          );
          setPreference('themeMode', 'dark');
        }
      } else if (currentBackground === 'one' && originalTheme) {
        // Background 'one' - restore original theme if we had forced one
        console.log(
          `[useBackgroundImage] Background one: Restoring original theme: ${originalTheme}`
        );
        localStorage.removeItem(ORIGINAL_THEME_KEY);
        setPreference('themeMode', originalTheme);
      }
    }, 50); // Small delay to ensure background state has updated

    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentBackground, isHomePage, setPreference]); // Intentionally excluding preferences.themeMode to prevent infinite loop

  return {
    backgroundImage: currentBackground,
  };
};

export default useBackgroundImage;
