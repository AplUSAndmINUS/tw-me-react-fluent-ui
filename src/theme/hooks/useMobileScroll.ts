import React from 'react';

export function useMobileScroll() {
  const [isScrolledPast, setIsScrolledPast] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      const imageCardElement = document.getElementById('imageCard') || null;
      if (!imageCardElement) return;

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
  }, [isScrolledPast]);

  return isScrolledPast;
}
