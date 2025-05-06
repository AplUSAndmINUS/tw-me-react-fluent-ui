import React from 'react';

const useLineByLineTyping = (text: string, speed = 125) => {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (count < text.length) {
      const timeout = setTimeout(() => setCount(count + 1), speed);
      return () => clearTimeout(timeout);
    }
  }, [count, text, speed]);

  return text.slice(0, count);
};

const useTypewriter = (text: string, baseSpeed = 150, minSpeed = 40) => {
  console.log('[useTypewriter] MOUNT');
  const [count, setCount] = React.useState(0);
  const [speed, setSpeed] = React.useState(baseSpeed);

  // Reset count and speed when text changes
  React.useEffect(() => {
    console.log(
      '[useTypewriter] RESET: text changed to',
      text,
      'baseSpeed:',
      baseSpeed
    );
    setCount(0);
    setSpeed(baseSpeed);
  }, [text, baseSpeed]);

  React.useEffect(() => {
    if (count < text.length) {
      const progress = count / text.length;
      const nextSpeed = Math.max(
        minSpeed,
        baseSpeed - Math.floor(progress * (baseSpeed - minSpeed))
      );
      console.log('[useTypewriter] Typing:', {
        count,
        char: text[count],
        speed,
        nextSpeed,
        text,
      });
      const timeout = setTimeout(() => {
        setCount(count + 1);
        setSpeed(nextSpeed);
      }, speed);
      return () => clearTimeout(timeout);
    } else {
      console.log('[useTypewriter] Done typing:', { count, text });
    }
  }, [count, text, speed, baseSpeed, minSpeed]);

  console.log('[useTypewriter] RETURN:', {
    count,
    text,
    speed,
    minSpeed,
    baseSpeed,
  });
  console.log('[useTypewriter] END function call');
  return text.slice(0, count);
};

const useBackspace = (text: string, speed = 80) => {
  const [typed, setTyped] = React.useState(text);

  React.useEffect(() => {
    const timeout = setTimeout(
      () => setTyped(text.slice(0, typed.length - 1)),
      speed
    );
    return () => clearTimeout(timeout);
  }, [typed, text, speed]);

  return typed;
};

export { useLineByLineTyping, useTypewriter, useBackspace };
