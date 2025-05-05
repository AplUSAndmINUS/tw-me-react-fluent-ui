import React from 'react';

const useLineByLineTyping = (text: string, speed = 200) => {
  const [count, setCount] = React.useState(0);

  React.useEffect(() => {
    if (count < text.length) {
      const timeout = setTimeout(() => setCount(count + 1), speed);
      return () => clearTimeout(timeout);
    }
  }, [count, text,speed]);

  return text.slice(0, count);
};

const useTypewriter = (text: string, speed = 200) => {
  const [typed, setTyped] = React.useState('');

  React.useEffect(() => {
    const timeout = setTimeout(() => setTyped(text.slice(0, text.length)), speed);
    return () => clearTimeout(timeout);
  }, [typed, text, speed]);

  return typed;
};

const useBackspace = (text: string, speed = 200) => {
  const [typed, setTyped] = React.useState(text);

  React.useEffect(() => {
    const timeout = setTimeout(() => setTyped(text.slice(0, typed.length - 1)), speed);
    return () => clearTimeout(timeout);
  }, [typed, text, speed]);

  return typed;
};

export { useLineByLineTyping, useTypewriter, useBackspace };
