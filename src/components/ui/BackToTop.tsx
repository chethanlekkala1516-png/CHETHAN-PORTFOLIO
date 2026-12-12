import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUp } from 'lucide-react';
import { scrollToTop } from '../../lib/scroll';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/** Floating back-to-top button — appears after scrolling past the hero. */
export function BackToTop() {
  const [visible, setVisible] = useState(false);
  const reduced = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 700);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const className =
    'fixed bottom-6 right-6 z-[75] flex h-12 w-12 items-center justify-center rounded-full border border-white/15 bg-coal/85 text-primary shadow-xl backdrop-blur transition-colors hover:border-ice/60 hover:text-ice';

  if (!visible) return null;

  if (reduced) {
    return (
      <button type="button" onClick={scrollToTop} aria-label="Back to top" className={className}>
        <ArrowUp size={18} aria-hidden="true" />
      </button>
    );
  }

  return (
    <AnimatePresence>
      <motion.button
        type="button"
        onClick={scrollToTop}
        aria-label="Back to top"
        className={className}
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 14 }}
        whileTap={{ scale: 0.94 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <ArrowUp size={18} aria-hidden="true" />
      </motion.button>
    </AnimatePresence>
  );
}
