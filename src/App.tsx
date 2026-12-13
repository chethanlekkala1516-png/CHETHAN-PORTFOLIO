import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Lenis from 'lenis';
import { Intro } from './components/Intro';
import { Cursor } from './components/Cursor';
import { CommandPalette } from './components/CommandPalette';
import { BackToTop } from './components/ui/BackToTop';
import { ProgressBar } from './components/ProgressBar';
import { Nav } from './components/layout/Nav';
import { Footer } from './components/layout/Footer';
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Skills } from './sections/Skills';
import { Projects } from './sections/Projects';
import { GitHub } from './sections/GitHub';
import { Journey } from './sections/Journey';
import { Achievements } from './sections/Achievements';
import { Contact } from './sections/Contact';
import { NotFound } from './sections/NotFound';
import { setLenis } from './lib/scroll';
import { useReducedMotion } from './hooks/useReducedMotion';

const INTRO_SESSION_KEY = 'lckr-intro-seen';

function hasSeenIntro(): boolean {
  try {
    return window.sessionStorage.getItem(INTRO_SESSION_KEY) === '1';
  } catch {
    return false;
  }
}

export default function App() {
  const reduced = useReducedMotion();
  /* Unknown paths (SPA rewrite serves index.html) get the custom 404 */
  const [isNotFound] = useState<boolean>(() => {
    const p = window.location.pathname;
    return p !== '/' && p !== '/index.html';
  });
  const [showIntro, setShowIntro] = useState<boolean>(() => !isNotFound && !hasSeenIntro());
  const [motionPaused, setMotionPaused] = useState<boolean>(false);

  /* honour OS reduced-motion as the initial pause state */
  useEffect(() => {
    if (reduced) setMotionPaused(true);
  }, [reduced]);

  const handleIntroDone = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_SESSION_KEY, '1');
    } catch {
      /* storage unavailable — intro simply won't persist */
    }
    setShowIntro(false);
  }, []);

  /* Lock scroll while the intro is on screen */
  useEffect(() => {
    document.body.style.overflow = showIntro ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [showIntro]);

  /* Lenis smooth scrolling — only after the intro, never for reduced motion */
  useEffect(() => {
    if (showIntro || reduced) return;
    const lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    setLenis(lenis);
    let raf = 0;
    const loop = (time: number) => {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      setLenis(null);
    };
  }, [showIntro, reduced]);

  const toggleMotion = useCallback(() => setMotionPaused((p) => !p), []);

  if (isNotFound) return <NotFound />;

  return (
    <div className={`noise min-h-screen bg-ink font-body text-primary ${motionPaused ? 'motion-paused' : ''}`}>
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[110] focus:rounded-full focus:bg-ice focus:px-5 focus:py-2.5 focus:text-xs focus:font-bold focus:text-ink"
      >
        Skip to content
      </a>

      <AnimatePresence>{showIntro && <Intro onDone={handleIntroDone} />}</AnimatePresence>

      <ProgressBar />
      <Cursor />
      <Nav />
      <CommandPalette />
      <BackToTop />

      <main>
        <Hero started={!showIntro} paused={motionPaused} onToggleMotion={toggleMotion} />
        <About />
        <Skills />
        <Projects />
        <GitHub />
        <Journey />
        <Achievements />
        <Contact />
      </main>

      <Footer />
    </div>
  );
}
