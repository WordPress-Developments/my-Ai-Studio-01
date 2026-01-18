
import React, { useState, useEffect, useRef } from 'react';
import { useScramble } from '../hooks/useScramble';

interface ScrambleTextProps {
  text: string;
  className?: string;
  once?: boolean;
}

const ScrambleText: React.FC<ScrambleTextProps> = ({ text, className, once = true }) => {
  const [isInView, setIsInView] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);
  const scrambled = useScramble(text, isInView);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsInView(true);
        if (once) observer.disconnect();
      } else if (!once) {
        setIsInView(false);
      }
    }, { threshold: 0.1 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [once]);

  return (
    <span ref={ref} className={className}>
      {scrambled}
    </span>
  );
};

export default ScrambleText;
