import React from 'react';

export const useFadeInOut = (
  isVisible: boolean,
  duration: number = 800,
  onFadeOutComplete?: () => void
) => {
  const [fadeStage, setFadeStage] = React.useState<'in' | 'out' | 'pending-in'>(
    'in'
  );

  // Handle fade out and pending-in
  React.useEffect(() => {
    if (isVisible) {
      if (fadeStage === 'out') {
        setFadeStage('pending-in');
      } else if (fadeStage !== 'in') {
        setFadeStage('in');
      }
    } else {
      setFadeStage('out');
      const timeout = setTimeout(() => {
        if (onFadeOutComplete) onFadeOutComplete();
      }, duration);
      return () => clearTimeout(timeout);
    }
    // eslint-disable-next-line
  }, [isVisible, duration, onFadeOutComplete]);

  // When pending-in, trigger fade-in on next tick
  React.useEffect(() => {
    if (fadeStage === 'pending-in') {
      const timeout = setTimeout(() => {
        setFadeStage('in');
      }, 10);
      return () => clearTimeout(timeout);
    }
  }, [fadeStage]);

  // Optionally, return a style object for direct use
  const style = {
    opacity: fadeStage === 'in' ? 1 : 0,
    transition: `opacity ${duration}ms`,
  };

  return { fadeStage, style };
};
