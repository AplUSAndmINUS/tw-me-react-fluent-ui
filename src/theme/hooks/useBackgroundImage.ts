import React from 'react';
import { useLocation } from 'react-router-dom';

import { useUserPreferencesStore } from '../../store/store-specs/userPreferencesStore';

const useBackgroundImage = () => {
  const location = useLocation();
  const prevPathRef = React.useRef<string | null>(null);
  const prevThemeRef = React.useRef<string | null>(null);
  const { preferences, setBackgroundImage, setPreference } =
    useUserPreferencesStore();

  React.useEffect(() => {
    const prevPath = prevPathRef.current;
    const currentPath = location.pathname;

    // Only swap if navigating to or from home
    const isHome = (path: string | null) => path === '/' || path === '/home';

    if (prevPath !== null && (isHome(prevPath) || isHome(currentPath))) {
      const newBackground =
        preferences.backgroundImage === 'one' ? 'two' : 'one';
      setBackgroundImage(newBackground);

      if (isHome(currentPath) && preferences.backgroundImage === 'two') {
        prevThemeRef.current = preferences.themeMode;
        if (preferences.themeMode !== 'dark') {
          setPreference('themeMode', 'dark');
        }
      } else if (
        prevThemeRef.current &&
        preferences.themeMode !== prevThemeRef.current
      ) {
        setPreference('themeMode', prevThemeRef.current);
        prevThemeRef.current = null;
      }
    }

    prevPathRef.current = currentPath;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);
};

export default useBackgroundImage;
