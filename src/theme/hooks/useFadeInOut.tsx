import React from 'react';

export const useFadeInOut = (
  isVisible: boolean,
  duration: number = 800,
  onFadeOutComplete?: () => void
) => {
  const [fadeStage, setFadeStage] = React.useState<'in' | 'out'>('in');

  React.useEffect(() => {
    if (isVisible) {
      setFadeStage('in');
    } else {
      setFadeStage('out');
      const timeout = setTimeout(() => {
        if (onFadeOutComplete) onFadeOutComplete();
      }, duration);
      return () => clearTimeout(timeout);
    }
  }, [isVisible, duration, onFadeOutComplete]);

  // Optionally, return a style object for direct use
  const style = {
    opacity: fadeStage === 'in' ? 1 : 0,
    transition: `opacity ${duration}ms`,
  };

  return { fadeStage, style };
};
