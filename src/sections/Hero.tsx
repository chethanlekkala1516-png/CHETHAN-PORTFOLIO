import { Suspense, lazy, useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight, Github, GraduationCap, Linkedin, Pause, Play } from 'lucide-react';
import { profile, socials } from '../data/portfolio';
import { scrollToId } from '../lib/scroll';
import { Magnetic } from '../components/ui/Magnetic';
import { ResumeButton } from '../components/ui/ResumeButton';
import { LocalClock } from '../components/ui/LocalClock';
import { useReducedMotion } from '../hooks/useReducedMotion';

const HeroScene = lazy(() =>
  import('../components/three/HeroScene').then((m) => ({ default: m.HeroScene })),
);

interface HeroProps {
  /** True once the intro has finished — starts the GSAP entrance timeline. */
  started: boolean;
  paused: boolean;
  onToggleMotion: () => void;
}

const NAME_LETTERS = profile.displayName.split('');

export function Hero({ started, paused, onToggleMotion }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  // Three.js loads lazily at mount — it fetches/parses behind the intro
  // overlay, so the scene is ready by reveal time without blocking paint.
  // (Deliberately NOT deferred past the reveal: measured Lighthouse TBT
  // regressed when the chunk landed mid-trace.)

  /* GSAP entrance — plays once the intro completes (or immediately if skipped/reduced). */
  useEffect(() => {
    if (!started || reduced) return;
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power3.out' } })
        .fromTo('.hero-letter', { y: 90, opacity: 0 }, { y: 0, opacity: 1, duration: 1, stagger: 0.055 })
        // NOTE: no opacity/filter on text here — animating opacity makes transient
        // mid-fade frames fail contrast audits, and blur filters hurt the
        // main-thread budget. A plain rise keeps the elegance and passes audits.
        .fromTo('.hero-fade', { y: 26 }, { y: 0, duration: 0.8, stagger: 0.09 }, '-=0.55')
        .fromTo('.hero-visual', { opacity: 0, scale: 0.94 }, { opacity: 1, scale: 1, duration: 1.1 }, '-=0.7');
    }, sectionRef);
    return () => ctx.revert();
  }, [started, reduced]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen items-center overflow-hidden pb-24 pt-32"
      aria-label="Introduction"
    >
      {/* Cinematic atmosphere */}
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-40 top-1/4 h-[480px] w-[480px] rounded-full bg-acc/16 blur-[140px]" />
        <div className="absolute -right-32 bottom-0 h-[420px] w-[420px] rounded-full bg-ice/12 blur-[140px]" />
        <div className="absolute right-[8%] top-[6%] hidden select-none font-sora text-[13rem] font-extrabold leading-none text-outline opacity-25 lg:block">
          LCKR
        </div>
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
        {/* Copy */}
        <div className="lg:col-span-7">
          <p className="hero-fade flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.4em] text-muted">
            {/* Owner photo (same real file as About) — decorative beside the printed name */}
            <img
              src="/profile-400.jpg"
              alt=""
              width={40}
              height={40}
              decoding="async"
              className="h-10 w-10 shrink-0 rounded-full object-cover object-top ring-1 ring-white/25"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <span className="h-1.5 w-1.5 rounded-full bg-ice animate-pulse-dot" aria-hidden="true" />
            {profile.fullName}
          </p>

          <h1 className="mt-6 font-display font-bold leading-[0.95] tracking-tight">
            <span className="sr-only">{profile.fullName}. Building intelligent experiences through code. </span>
            <span className="block overflow-hidden pb-1" aria-hidden="true">
              {NAME_LETTERS.map((letter, i) => (
                <span key={i} className="hero-letter chrome-text inline-block text-[clamp(3.6rem,12vw,9rem)]">
                  {letter}
                </span>
              ))}
              <span className="hero-letter gradient-text inline-block text-[clamp(3.6rem,12vw,9rem)]">.</span>
            </span>
            <span className="hero-fade mt-4 block text-[clamp(1.15rem,3vw,2.3rem)] font-semibold leading-[1.15] tracking-[0.04em]">
              {/* Decorative display treatment (gradient/outlined text is exempt from
                  contrast audits when aria-hidden); AT gets the sr-only phrase above. */}
              <span aria-hidden="true">
                <span className="gradient-text">BUILDING INTELLIGENT</span>{' '}
                <span className="text-[#D9D9E6]">EXPERIENCES THROUGH CODE.</span>
              </span>
            </span>
          </h1>

          <p className="hero-fade mt-7 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-[11px] font-semibold tracking-[0.3em] text-primary backdrop-blur">
            {profile.heroTagline}
          </p>

          <p className="hero-fade mt-6 max-w-xl text-base leading-relaxed text-[#B8B8CA] sm:text-lg">
            {profile.heroIntro}
          </p>

          <p className="hero-fade mt-4 max-w-xl text-sm leading-relaxed text-[#ABABC0]">
            {profile.tagline.charAt(0) + profile.tagline.slice(1).toLowerCase()}
          </p>

          <div className="hero-fade mt-10 flex flex-wrap items-center gap-4">
            <Magnetic>
              <button
                type="button"
                onClick={() => scrollToId('projects')}
                className="group inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-acc to-ice px-7 py-3.5 text-xs font-bold tracking-[0.18em] text-[#0b0618] shadow-[0_0_36px_rgba(152,117,255,0.35)] transition-shadow hover:shadow-[0_0_52px_rgba(104,216,255,0.45)]"
              >
                EXPLORE MY WORK
                <ArrowDown size={15} className="transition-transform duration-300 group-hover:translate-y-0.5" />
              </button>
            </Magnetic>
            <Magnetic>
              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-xs font-bold tracking-[0.18em] text-primary backdrop-blur transition-colors hover:border-acc/50 hover:bg-white/[0.08]"
                aria-label="View GitHub profile (opens in a new tab)"
              >
                <Github size={16} aria-hidden="true" />
                VIEW GITHUB
              </a>
            </Magnetic>
            <Magnetic>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-xs font-bold tracking-[0.18em] text-primary backdrop-blur transition-colors hover:border-ice/50 hover:bg-white/[0.08]"
                aria-label="Connect on LinkedIn (opens in a new tab)"
              >
                <Linkedin size={16} aria-hidden="true" />
                LINKEDIN
              </a>
            </Magnetic>
            <Magnetic>
              <button
                type="button"
                onClick={() => scrollToId('contact')}
                className="group inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-xs font-bold tracking-[0.18em] text-primary backdrop-blur transition-colors hover:border-ice/50 hover:bg-white/[0.08]"
              >
                LET&apos;S CONNECT
                <ArrowUpRight size={15} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </button>
            </Magnetic>
            <ResumeButton />
          </div>

          <div className="hero-fade mt-10 flex flex-wrap items-center gap-3 text-xs text-muted">
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/[0.06] px-4 py-2 text-emerald-200">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-dot" aria-hidden="true" />
              Currently learning, building &amp; exploring
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2">
              <GraduationCap size={14} className="text-ice" aria-hidden="true" />
              B.Tech — IoT &amp; Blockchain Technology
            </span>
            <span className="inline-flex items-center rounded-full border border-white/10 px-4 py-2">
              {profile.institution} · Batch {profile.batch}
            </span>
          </div>
        </div>

        {/* Visual — CSS orb fallback + lazy WebGL chrome sculpture */}
        <div className="hero-visual relative h-[380px] sm:h-[460px] lg:col-span-5 lg:h-[560px]" aria-hidden="true">
          <div className="css-orb absolute left-1/2 top-1/2 h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full animate-float sm:h-64 sm:w-64" />
          <div className="absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/[0.07] animate-spin-slow sm:h-[360px] sm:w-[360px]">
            <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-acc shadow-[0_0_12px_rgba(152,117,255,0.9)]" />
          </div>
          <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-white/[0.1] animate-spin-slower sm:h-[460px] sm:w-[460px]">
            <span className="absolute -bottom-1 left-1/3 h-2 w-2 rounded-full bg-ice shadow-[0_0_12px_rgba(104,216,255,0.9)]" />
          </div>
          <Suspense fallback={null}>
            <HeroScene paused={paused || reduced} />
          </Suspense>
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(closest-side,transparent_55%,rgba(8,8,13,0.55)_100%)]" />
        </div>
      </div>

      {/* Bottom bar: scroll cue · motion control · clock */}
      <div className="absolute inset-x-0 bottom-0 z-10">
        <div className="mx-auto flex max-w-7xl items-end justify-between px-5 pb-7 sm:px-8">
          <button
            type="button"
            onClick={() => scrollToId('about')}
            className="group flex flex-col items-center gap-3 text-[10px] font-semibold tracking-[0.35em] text-muted transition-colors hover:text-primary"
            aria-label="Scroll to About section"
          >
            <span className="hidden sm:inline">SCROLL TO EXPLORE</span>
            <span className="flex h-10 w-6 items-start justify-center rounded-full border border-white/20 p-1.5" aria-hidden="true">
              <span className="h-2 w-1 rounded-full bg-ice animate-scroll-cue" />
            </span>
          </button>

          <button
            type="button"
            onClick={onToggleMotion}
            aria-pressed={paused}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-4 py-2 text-[10px] font-semibold tracking-[0.25em] text-muted backdrop-blur transition-colors hover:text-primary"
          >
            {paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
            {paused ? 'RESUME MOTION' : 'PAUSE MOTION'}
          </button>

          <LocalClock className="hidden md:inline-flex" />
        </div>
      </div>
    </section>
  );
}
