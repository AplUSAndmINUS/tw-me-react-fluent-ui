import React from 'react';
import { useLocation } from 'react-router-dom';

import { useUserPreferencesStore } from '../../store/store-specs/userPreferencesStore';

const useBackgroundImage = () => {
  const location = useLocation();
  const prevPathRef = React.useRef<string | null>(null);
  const { preferences, setBackgroundImage } = useUserPreferencesStore();

  React.useEffect(() => {
    const prevPath = prevPathRef.current;
    const currentPath = location.pathname;

    // Only swap if navigating to or from home
    const isHome = (path: string | null) => path === '/' || path === '/home';

    if (prevPath !== null && (isHome(prevPath) || isHome(currentPath))) {
      const newBackground =
        preferences.backgroundImage === 'one' ? 'two' : 'one';
      setBackgroundImage(newBackground);
    }

    prevPathRef.current = currentPath;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);
};

export default useBackgroundImage;
