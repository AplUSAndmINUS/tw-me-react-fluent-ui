import React from 'react';

import { breakpoints } from '../theme';

// Add useMediaQuery hook at the top with other hooks
export const useMediaQuery = (query: string) => {
  const [matches, setMatches] = React.useState(false);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia(query);
    setMatches(mediaQuery.matches);

    const handler = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, [query]);

  return matches;
};

export const useIsMobile = () => {
  return useMediaQuery(`(max-width: ${breakpoints.md}px)`);
};

export const useIsTablet = () => {
  return useMediaQuery(
    `(min-width: ${breakpoints.md + 1}px) and (max-width: ${breakpoints.xl - 1}px)`
  );
};

export default useMediaQuery;
