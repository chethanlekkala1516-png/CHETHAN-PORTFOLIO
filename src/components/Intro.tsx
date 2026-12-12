import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import gsap from 'gsap';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface IntroProps {
  onDone: () => void;
}

const LETTERS = ['L', 'C', 'K', 'R'];

/**
 * Cinematic intro — LCKR monogram reveal with a progress counter (GSAP).
 * Skippable, short (~1.7s), shown once per session, bypassed for reduced motion.
 */
export function Intro({ onDone }: IntroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const doneRef = useRef(false);
  const [progress, setProgress] = useState(0);
  const reduced = useReducedMotion();

  const finish = () => {
    if (doneRef.current) return;
    doneRef.current = true;
    onDone();
  };

  useEffect(() => {
    if (reduced) {
      finish();
      return;
    }
    const ctx = gsap.context(() => {
      const counter = { value: 0 };
      const tl = gsap.timeline({
        onComplete: finish,
        defaults: { ease: 'power3.out' },
      });
      tl.fromTo(
        '.intro-letter',
        { y: 64, opacity: 0, rotateX: -40, transformPerspective: 600 },
        { y: 0, opacity: 1, rotateX: 0, duration: 0.9, stagger: 0.09 },
      )
        .fromTo('.intro-rule', { scaleX: 0 }, { scaleX: 1, duration: 0.7 }, '-=0.45')
        .fromTo('.intro-sub', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.5 }, '-=0.4')
        .to(
          counter,
          {
            value: 100,
            duration: 1.15,
            ease: 'power2.inOut',
            onUpdate: () => setProgress(Math.round(counter.value)),
          },
          0.25,
        )
        .fromTo('.intro-bar-fill', { scaleX: 0 }, { scaleX: 1, duration: 1.15, ease: 'power2.inOut' }, 0.25);
    }, rootRef);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (reduced) return null;

  return (
    <motion.div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink"
      exit={{ y: '-100%' }}
      transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
      onClick={finish}
      role="dialog"
      aria-label="Welcome to the LCKR portfolio"
    >
      <div className="flex items-end overflow-hidden" aria-hidden="true">
        {LETTERS.map((letter) => (
          <span
            key={letter}
            className="intro-letter inline-block font-sora text-7xl font-extrabold tracking-tight text-primary sm:text-8xl"
          >
            {letter}
          </span>
        ))}
        <span className="intro-letter inline-block font-sora text-7xl font-extrabold text-acc sm:text-8xl">
          .
        </span>
      </div>

      <div className="intro-rule mt-6 h-px w-56 origin-left bg-gradient-to-r from-acc to-ice sm:w-72" aria-hidden="true" />

      <p className="intro-sub mt-5 text-[11px] font-medium uppercase tracking-[0.45em] text-muted">
        Chethan Kumar Reddy
      </p>

      <div className="absolute bottom-10 left-1/2 w-56 -translate-x-1/2 sm:w-72">
        <div className="flex items-center justify-between text-[11px] tracking-[0.3em] text-muted">
          <span>LOADING EXPERIENCE</span>
          <span className="font-display text-primary" aria-live="polite">
            {progress}%
          </span>
        </div>
        <div className="mt-3 h-px w-full bg-white/10">
          <div className="intro-bar-fill h-full origin-left bg-gradient-to-r from-acc to-ice" />
        </div>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          finish();
        }}
        className="absolute bottom-8 right-8 text-[11px] font-semibold uppercase tracking-[0.3em] text-muted transition-colors hover:text-primary"
        aria-label="Skip intro"
      >
        Skip intro →
      </button>
    </motion.div>
  );
}
