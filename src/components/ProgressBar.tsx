import { motion, useScroll, useSpring } from 'motion/react';

/** Slim scroll-progress bar pinned to the top of the viewport. */
export function ProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 26, mass: 0.4 });

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[85] h-[2px] origin-left bg-gradient-to-r from-acc via-[#b18cff] to-ice"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
