import React, { useEffect, useState, useRef } from 'react';
interface KPICounterProps {
  end: number;
  label: string;
  suffix?: string;
  duration?: number;
}
export function KPICounter({
  end,
  label,
  suffix = '',
  duration = 2000
}: KPICounterProps) {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          let startTime: number | null = null;
          const animate = (currentTime: number) => {
            if (!startTime) startTime = currentTime;
            const progress = Math.min((currentTime - startTime) / duration, 1);
            setCount(Math.floor(progress * end));
            if (progress < 1) {
              requestAnimationFrame(animate);
            }
          };
          requestAnimationFrame(animate);
        }
      },
      {
        threshold: 0.5
      }
    );
    if (countRef.current) {
      observer.observe(countRef.current);
    }
    return () => {
      if (countRef.current) {
        observer.unobserve(countRef.current);
      }
    };
  }, [end, duration, hasAnimated]);
  return (
    <div ref={countRef} className="text-center">
      <div className="text-4xl md:text-5xl font-bold font-poppins text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 mb-2">
        {count}
        {suffix}
      </div>
      <div className="text-sm md:text-base text-slate-400 font-medium uppercase tracking-wider">
        {label}
      </div>
    </div>);

}