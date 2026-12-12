import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
import { useReducedMotion } from '../hooks/useReducedMotion';

/**
 * Custom cursor — desktop (fine pointer) only.
 * A small dot tracks instantly; a ring trails with spring physics and
 * expands over interactive elements. Native cursor is hidden only while active.
 */
export function Cursor() {
  const reduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: reduced ? 1000 : 260, damping: reduced ? 60 : 22, mass: 0.4 });
  const ringY = useSpring(y, { stiffness: reduced ? 1000 : 260, damping: reduced ? 60 : 22, mass: 0.4 });

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return;
    setEnabled(true);
    document.documentElement.classList.add('has-custom-cursor');

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
      const target = e.target as HTMLElement | null;
      setHovering(Boolean(target?.closest('a, button, input, textarea, [data-hover]')));
    };
    const down = () => setPressed(true);
    const up = () => setPressed(false);

    window.addEventListener('mousemove', move, { passive: true });
    window.addEventListener('mousedown', down);
    window.addEventListener('mouseup', up);
    return () => {
      document.documentElement.classList.remove('has-custom-cursor');
      window.removeEventListener('mousemove', move);
      window.removeEventListener('mousedown', down);
      window.removeEventListener('mouseup', up);
    };
  }, [x, y]);

  if (!enabled) return null;

  const ringScale = pressed ? 0.8 : hovering ? 1.9 : 1;

  return (
    <div className="pointer-events-none fixed inset-0 z-[90] hidden md:block" aria-hidden="true">
      <motion.div
        className="absolute h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ice"
        style={{ x, y, left: 0, top: 0 }}
      />
      <motion.div
        className="absolute rounded-full border border-acc/70"
        style={{ x: ringX, y: ringY, left: 0, top: 0 }}
        animate={{
          width: 34,
          height: 34,
          marginLeft: -17,
          marginTop: -17,
          scale: ringScale,
          opacity: hovering ? 0.95 : 0.6,
        }}
        transition={{ type: 'spring', stiffness: 320, damping: 22 }}
      />
    </div>
  );
}
