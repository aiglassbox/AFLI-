'use client';

import { useEffect, useState, useRef } from 'react';
import { formatLargeNumber, formatNumber } from '@/lib/format';

interface CountUpProps {
  end: number;
  duration?: number;
  format?: 'number' | 'compact';
  className?: string;
}

export function CountUp({
  end,
  duration = 1500,
  format = 'number',
  className = ''
}: CountUpProps) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          const startTime = performance.now();
          const animate = (currentTime: number) => {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeOut = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(easeOut * end));
            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(end);
            }
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.1 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [end, duration, hasAnimated]);

  const displayValue = format === 'compact'
    ? formatLargeNumber(count)
    : formatNumber(count);

  return (
    <span ref={ref} className={className}>
      {displayValue}
    </span>
  );
}
