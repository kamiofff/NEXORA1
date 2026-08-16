import { useEffect, useState } from 'react';
import { useScrollProgress } from '@/hooks';

export function ScrollProgress() {
  const progress = useScrollProgress();

  return (
    <div className="fixed left-0 top-0 z-[100] h-0.5 w-full bg-transparent">
      <div
        className="h-full bg-gradient-to-r from-accent-400 to-signal-400 transition-[width] duration-75 ease-out"
        style={{ width: `${progress * 100}%` }}
      />
    </div>
  );
}

export function Preloader() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setDone(true), 1100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className="fixed inset-0 z-[200] flex items-center justify-center bg-ink-950"
      style={{
        opacity: done ? 0 : 1,
        pointerEvents: done ? 'none' : 'auto',
        transition: 'opacity 0.6s ease-out',
      }}
    >
      <div className="flex flex-col items-center gap-6">
        <div className="relative">
          <svg width="48" height="48" viewBox="0 0 48 48" className="animate-spin-slow">
            <circle cx="24" cy="24" r="20" stroke="rgba(255,255,255,0.08)" strokeWidth="2" fill="none" />
            <circle
              cx="24"
              cy="24"
              r="20"
              stroke="#22d3ee"
              strokeWidth="2"
              fill="none"
              strokeDasharray="125"
              strokeDashoffset="40"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <div className="font-display text-2xl font-semibold tracking-tighter-2 text-white">
          NEXORA
        </div>
      </div>
    </div>
  );
}
