import React from 'react';

export const useCrossfade = (showFirst: boolean, duration: number = 800) => {
  const [showingFirst, setShowingFirst] = React.useState(showFirst);
  const [fadeStage, setFadeStage] = React.useState<'in' | 'out' | 'pending-in'>(
    'in'
  );

  // When showFirst changes, start fade out
  React.useEffect(() => {
    if (showFirst !== showingFirst) {
      setFadeStage('out');
    }
  }, [showFirst, showingFirst]);

  // After fade out, swap content and fade in
  React.useEffect(() => {
    if (fadeStage === 'out') {
      const timeout = setTimeout(() => {
        setShowingFirst(showFirst);
        setFadeStage('pending-in');
      }, duration);
      return () => clearTimeout(timeout);
    }
  }, [fadeStage, showFirst, duration]);

  // After swap, fade in
  React.useEffect(() => {
    if (fadeStage === 'pending-in') {
      const timeout = setTimeout(() => {
        setFadeStage('in');
      }, 10);
      return () => clearTimeout(timeout);
    }
  }, [fadeStage]);

  const style = {
    opacity: fadeStage === 'in' ? 1 : 0,
    transition: `opacity ${duration}ms`,
  };

  return { style, showingFirst };
};
