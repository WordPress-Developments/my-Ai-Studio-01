
import { useState, useEffect, useCallback, useRef } from 'react';

const CHARS = '!<>-_\\/[]{}—=+*^?#________';

interface QueueItem {
  from: string;
  to: string;
  start: number;
  end: number;
  char?: string;
}

export const useScramble = (text: string, enabled: boolean = true) => {
  const [output, setOutput] = useState(text);
  const frameRef = useRef(0);
  const queueRef = useRef<QueueItem[]>([]);
  const frameRequestRef = useRef<number>();

  const randomChar = useCallback(() => CHARS[Math.floor(Math.random() * CHARS.length)], []);

  const update = useCallback(() => {
    let currentOutput = '';
    let complete = 0;

    for (let i = 0; i < queueRef.current.length; i++) {
      let { from, to, start, end, char } = queueRef.current[i];
      if (frameRef.current >= end) {
        complete++;
        currentOutput += to;
      } else if (frameRef.current >= start) {
        if (!char || Math.random() < 0.28) {
          char = randomChar();
          queueRef.current[i].char = char;
        }
        currentOutput += char; // Styled via JSX wrapper usually
      } else {
        currentOutput += from;
      }
    }

    setOutput(currentOutput);

    if (complete !== queueRef.current.length) {
      frameRef.current++;
      frameRequestRef.current = requestAnimationFrame(update);
    }
  }, [randomChar]);

  useEffect(() => {
    if (!enabled) return;

    const length = text.length;
    queueRef.current = [];
    for (let i = 0; i < length; i++) {
      const from = '';
      const to = text[i];
      const start = Math.floor(Math.random() * 40);
      const end = start + Math.floor(Math.random() * 40);
      queueRef.current.push({ from, to, start, end });
    }

    frameRef.current = 0;
    update();

    return () => {
      if (frameRequestRef.current) cancelAnimationFrame(frameRequestRef.current);
    };
  }, [text, enabled, update]);

  return output;
};
