
// Added React import to fix namespace error for React.MouseEvent
import React, { useCallback, useRef } from 'react';
import gsap from 'gsap';

export const useMagnetic = (power: number = 0.3) => {
  const ref = useRef<any>(null);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    gsap.to(ref.current, { x: x * power, y: y * power, duration: 0.2, ease: "power2.out" });
  }, [power]);

  const handleMouseLeave = useCallback(() => {
    if (!ref.current) return;
    gsap.to(ref.current, { x: 0, y: 0, duration: 0.4, ease: "elastic.out(1, 0.3)" });
  }, []);

  return { ref, onMouseMove: handleMouseMove, onMouseLeave: handleMouseLeave };
};