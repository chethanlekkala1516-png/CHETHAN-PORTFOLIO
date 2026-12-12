import { useEffect } from 'react';
import { ArrowLeft, Github } from 'lucide-react';
import { socials } from '../data/portfolio';

/**
 * Custom 404 for unknown paths (served by the SPA rewrite in vercel.json).
 * Standalone by design — no nav/sections to mislead from a dead route.
 */
export function NotFound() {
  useEffect(() => {
    document.title = 'Page Not Found — LCKR';
  }, []);

  return (
    <main
      className="noise relative flex min-h-screen items-center justify-center overflow-hidden bg-ink px-5 py-24 font-body text-primary"
      aria-label="Page not found"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute -left-32 top-1/4 h-[380px] w-[380px] rounded-full bg-acc/12 blur-[140px]" />
        <div className="absolute -right-24 bottom-0 h-[340px] w-[340px] rounded-full bg-ice/10 blur-[140px]" />
      </div>

      <div className="glass relative w-full max-w-lg rounded-[2rem] p-8 text-center sm:p-12">
        <p className="text-[11px] font-semibold uppercase tracking-[0.4em] text-muted">
          LCKR<span className="text-acc">.</span>
        </p>
        <p className="mt-6 font-display text-7xl font-bold tracking-tight text-ice sm:text-8xl">404</p>
        <h1 className="mt-4 font-display text-2xl font-semibold">This page took a wrong turn</h1>
        <p className="mx-auto mt-3 max-w-sm text-sm leading-relaxed text-muted">
          The page you&apos;re looking for doesn&apos;t exist — but the rest of the portfolio does, and
          it&apos;s one click away.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <a
            href="/"
            className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-acc to-ice px-7 py-3.5 text-xs font-bold tracking-[0.18em] text-[#0b0618]"
          >
            <ArrowLeft size={15} aria-hidden="true" />
            BACK TO HOME
          </a>
          <a
            href={socials.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-xs font-bold tracking-[0.18em] text-primary transition-colors hover:border-acc/50 hover:bg-white/[0.08]"
            aria-label="View GitHub profile (opens in a new tab)"
          >
            <Github size={16} aria-hidden="true" />
            GITHUB
          </a>
        </div>
      </div>
    </main>
  );
}
