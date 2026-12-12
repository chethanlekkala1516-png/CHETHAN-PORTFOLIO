import { useEffect, useState } from 'react';

/** Minimal live local clock (updates every second, cleans up on unmount). */
export function LocalClock({ className = '' }: { className?: string }) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(t);
  }, []);

  const time = now.toLocaleTimeString('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });

  return (
    <span
      className={`inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.25em] text-muted ${className}`}
      aria-label={`Local time ${time}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-dot" aria-hidden="true" />
      LOCAL&nbsp;&nbsp;{time}
    </span>
  );
}
