import React from 'react';
import { useIsMobile } from '../hooks/useMediaQuery';

export function useMobileScroll() {
  const [isScrolledPast, setIsScrolledPast] = React.useState(false);
  const isMobile = useIsMobile();

  React.useEffect(() => {
    const handleScroll = () => {
      if (!isMobile) return false;
      const imageCardElement = document.getElementById('imageCard') || null;
      if (!imageCardElement) return false;

      const imageBottom = imageCardElement
        ? imageCardElement.getBoundingClientRect().bottom
        : 0;
      const scrolledPast = window.scrollY > imageBottom;
      setIsScrolledPast(scrolledPast);
    };

    window.addEventListener('touchmove', handleScroll);

    return () => {
      window.removeEventListener('touchmove', handleScroll);
    };
  }, [isScrolledPast, isMobile]);

  return isScrolledPast;
}
