import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Github, Linkedin, Menu, Search, X } from 'lucide-react';
import { navLinks, profile, socials, type NavId } from '../../data/portfolio';
import { getLenis, scrollToId, scrollToTop } from '../../lib/scroll';
import { LocalClock } from '../ui/LocalClock';
import { useReducedMotion } from '../../hooks/useReducedMotion';

export function Nav() {
  const [active, setActive] = useState<NavId>('home');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  /* Active-section tracking */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as NavId);
        }
      },
      { rootMargin: '-40% 0px -55% 0px', threshold: 0 },
    );
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  /* Glass background after scrolling a bit */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* Mobile menu: lock scroll, Escape to close, focus the close button */
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        return;
      }
      /* Focus trap: keep Tab cycling inside the fullscreen menu while open */
      if (e.key === 'Tab' && menuRef.current) {
        const focusables = Array.from(
          menuRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'),
        ).filter((el) => el.offsetParent !== null);
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const go = (id: NavId) => {
    setOpen(false);
    // Wait a tick so the menu unlocks scroll before Lenis animates.
    window.setTimeout(() => scrollToId(id), open ? 60 : 0);
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-[80] transition-all duration-500 ${
          scrolled ? 'border-b border-white/[0.08] bg-ink/70 backdrop-blur-xl' : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-5 sm:px-8">
          {/* Monogram */}
          <button
            type="button"
            onClick={scrollToTop}
            className="group flex items-baseline gap-1 font-mono text-xl font-extrabold tracking-tight text-primary"
            aria-label="LCKR — back to top"
          >
            {profile.brand}
            <span className="text-acc transition-transform duration-300 group-hover:-translate-y-1">.</span>
            <span className="ml-2 hidden text-[10px] font-medium uppercase tracking-[0.3em] text-muted sm:inline">
              Chethan
            </span>
          </button>

          {/* Desktop links */}
          <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
            {navLinks.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                onClick={() => go(id)}
                aria-current={active === id ? 'true' : undefined}
                className={`relative inline-flex min-h-[40px] items-center rounded-full px-4 py-2 text-[11px] font-semibold tracking-[0.22em] transition-colors duration-300 ${
                  active === id ? 'text-primary' : 'text-muted hover:text-primary'
                }`}
              >
                {active === id && !reduced && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.07]"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                  />
                )}
                {active === id && reduced && (
                  <span className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.07]" />
                )}
                <span className="relative z-10">{label}</span>
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3 sm:gap-5">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('lckr:open-palette'))}
              className="hidden items-center gap-2 rounded-full border border-white/12 px-3.5 py-2 text-[11px] font-semibold tracking-[0.18em] text-muted transition-colors hover:border-white/30 hover:text-primary md:inline-flex"
              aria-label="Open quick navigation (Control K)"
            >
              <Search size={14} aria-hidden="true" />
              NAVIGATE
              <kbd className="rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[9px] tracking-normal text-primary/80">
                Ctrl K
              </kbd>
            </button>
            <LocalClock className="hidden xl:inline-flex" />
            <a
              href={socials.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="hidden text-muted transition-colors hover:text-primary sm:block"
            >
              <Github size={19} />
            </a>
            <a
              href={socials.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="hidden text-muted transition-colors hover:text-primary sm:block"
            >
              <Linkedin size={19} />
            </a>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 text-primary lg:hidden"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile fullscreen menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={menuRef}
            id="mobile-menu"
            className="fixed inset-0 z-[95] flex flex-col bg-ink/[0.97] backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0, y: reduced ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reduced ? 0 : 24 }}
            transition={{ duration: reduced ? 0.01 : 0.45, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
          >
            <div className="flex h-[72px] items-center justify-between px-5 sm:px-8">
              <span className="font-mono text-xl font-extrabold text-primary">
                {profile.brand}
                <span className="text-acc">.</span>
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/12 text-primary"
              >
                <X size={20} />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex flex-1 flex-col justify-center px-8">
              {navLinks.map(({ id, label }, i) => (
                <motion.button
                  key={id}
                  type="button"
                  onClick={() => go(id)}
                  initial={{ opacity: 0, x: reduced ? 0 : -24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: reduced ? 0 : 0.06 * i + 0.08, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className={`flex items-baseline gap-4 border-b border-white/[0.06] py-4 text-left font-display text-3xl font-bold tracking-tight ${
                    active === id ? 'gradient-text' : 'text-primary'
                  }`}
                  aria-current={active === id ? 'true' : undefined}
                >
                  <span className="font-mono text-xs tracking-widest text-muted">0{i + 1}</span>
                  {label}
                </motion.button>
              ))}
            </nav>

            <div className="flex items-center justify-between px-8 pb-10">
              <LocalClock />
              <div className="flex items-center gap-5">
                <a href={socials.github} target="_blank" rel="noreferrer" aria-label="GitHub profile" className="text-muted hover:text-primary">
                  <Github size={20} />
                </a>
                <a href={socials.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile" className="text-muted hover:text-primary">
                  <Linkedin size={20} />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
