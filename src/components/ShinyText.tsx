import React, { useEffect, useRef, useState } from 'react';

export interface ShinyTextProps {
  text: string;
  disabled?: boolean;
  speed?: number;
  className?: string;
  color?: string;
  shineColor?: string;
  spread?: number;
  yoyo?: boolean;
  pauseOnHover?: boolean;
  direction?: 'left' | 'right';
  delay?: number;
}

export function ShinyText({
  text,
  disabled = false,
  speed = 2,
  className = '',
  color,
  shineColor,
  spread = 120,
  yoyo = false,
  pauseOnHover = false,
  direction = 'left',
  delay = 0,
}: ShinyTextProps) {
  const spanRef = useRef<HTMLSpanElement>(null);
  const isPausedRef = useRef(false);
  const [isDark, setIsDark] = useState(false);

  // Monitor DOM theme changes to adapt fallback colors
  useEffect(() => {
    const checkTheme = () => {
      setIsDark(document.documentElement.classList.contains('dark'));
    };
    checkTheme();
    
    const observer = new MutationObserver(checkTheme);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (disabled) return;

    const span = spanRef.current;
    if (!span) return;

    const dir = direction === 'left' ? 1 : -1;
    const animationDuration = speed * 1000;
    const delayDuration = delay * 1000;
    let elapsed = 0;
    let last: number | null = null;
    let raf = 0;

    const tick = (time: number) => {
      if (isPausedRef.current) {
        last = null;
        raf = requestAnimationFrame(tick);
        return;
      }
      if (last === null) {
        last = time;
        raf = requestAnimationFrame(tick);
        return;
      }
      elapsed += time - last;
      last = time;

      let progress = direction === 'left' ? 0 : 100;

      if (yoyo) {
        const cycleDuration = animationDuration + delayDuration;
        const fullCycle = cycleDuration * 2;
        const ct = elapsed % fullCycle;
        if (ct < animationDuration) {
          const p = (ct / animationDuration) * 100;
          progress = dir === 1 ? p : 100 - p;
        } else if (ct < cycleDuration) {
          progress = dir === 1 ? 100 : 0;
        } else if (ct < cycleDuration + animationDuration) {
          const rt = ct - cycleDuration;
          const p = 100 - (rt / animationDuration) * 100;
          progress = dir === 1 ? p : 100 - p;
        } else {
          progress = dir === 1 ? 0 : 100;
        }
      } else {
        const cycleDuration = animationDuration + delayDuration;
        const ct = elapsed % cycleDuration;
        if (ct < animationDuration) {
          const p = (ct / animationDuration) * 100;
          progress = dir === 1 ? p : 100 - p;
        } else {
          progress = dir === 1 ? 100 : 0;
        }
      }

      const backgroundPosition = `${150 - progress * 2}% center`;
      span.style.backgroundPosition = backgroundPosition;

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [disabled, speed, delay, direction, yoyo]);

  const resolvedColor = color || (isDark ? 'rgba(255, 255, 255, 0.45)' : 'rgba(0, 0, 0, 0.45)');
  const resolvedShineColor = shineColor || (isDark ? '#ffffff' : '#000000');

  const backgroundImage = `linear-gradient(${spread}deg, ${resolvedColor} 0%, ${resolvedColor} 35%, ${resolvedShineColor} 50%, ${resolvedColor} 65%, ${resolvedColor} 100%)`;

  return (
    <span
      ref={spanRef}
      className={`inline-block ${className}`}
      style={{
        backgroundImage,
        backgroundSize: '200% auto',
        WebkitBackgroundClip: 'text',
        backgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
      }}
      onMouseEnter={() => {
        if (pauseOnHover) isPausedRef.current = true;
      }}
      onMouseLeave={() => {
        if (pauseOnHover) isPausedRef.current = false;
      }}
    >
      {text}
    </span>
  );
}
