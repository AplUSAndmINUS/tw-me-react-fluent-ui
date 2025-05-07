import React from "react";

const useFadeIn = (text: string, speed: number) => {
  const [isFadedIn, setIsFadedIn] = React.useState(false);
  const [opacity, setOpacity] = React.useState(0);

  React.useEffect(() => {
    const timeout = setTimeout(() => setIsFadedIn(true), speed);
    const timeoutOpacity = setTimeout(() => setOpacity(1), speed);

    return () => {
      clearTimeout(timeout);
      clearTimeout(timeoutOpacity);
    };
  }, [text, speed]);

  return { isFadedIn, opacity };
};

const useFadeOut = (text: string, speed: number) => {
  const [isFadedOut, setIsFadedOut] = React.useState(false);
  const [opacity, setOpacity] = React.useState(1);

  React.useEffect(() => {
    const timeout = setTimeout(() => setIsFadedOut(true), speed);
    const timeoutOpacity = setTimeout(() => setOpacity(0), speed);

    return () => {
      clearTimeout(timeout);
      clearTimeout(timeoutOpacity);
    };
  }, [text, speed]);

  return { isFadedOut, opacity };
};

const useScrollDown = (text: string, speed: number) => {
  const [isScrolledDown, setIsScrolledDown] = React.useState(false);
  const [scrollPosition, setScrollPosition] = React.useState(0);

  React.useEffect(() => {
    const timeout = setTimeout(() => setIsScrolledDown(true), speed);
    const timeoutScrollPosition = setTimeout(() => setScrollPosition(100), speed);

    return () => {
      clearTimeout(timeout);
      clearTimeout(timeoutScrollPosition);
    };
  }, [text, speed]);

  return { isScrolledDown, scrollPosition };
};

export { useFadeIn, useFadeOut, useScrollDown };