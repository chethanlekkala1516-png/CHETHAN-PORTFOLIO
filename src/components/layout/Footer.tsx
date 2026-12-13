import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Github, Linkedin } from 'lucide-react';
import { contact, navLinks, profile, socials } from '../../data/portfolio';
import { scrollToId, scrollToTop } from '../../lib/scroll';
import { LocalClock } from '../ui/LocalClock';
import { ResumeButton } from '../ui/ResumeButton';

export function Footer() {
  const year = new Date().getFullYear();
  const [pulses, setPulses] = useState(0);
  const eggTimer = useRef<number | null>(null);

  /* Tasteful hidden signature for curious developers in DevTools. */
  useEffect(() => {
    console.log(
      '%cLCKR.%c  Think. Build. Innovate. — built by Chethan Kumar Reddy',
      'font-size:22px;font-weight:800;color:#9B72FF',
      'font-size:12px;color:#A0A0B2',
    );
    return () => {
      if (eggTimer.current) window.clearTimeout(eggTimer.current);
    };
  }, []);

  const handleMonogram = () => {
    setPulses((p) => {
      const next = p + 1;
      if (next >= 5) {
        if (eggTimer.current) window.clearTimeout(eggTimer.current);
        eggTimer.current = window.setTimeout(() => setPulses(0), 400);
        return 5;
      }
      return next;
    });
    scrollToTop();
  };

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.08] bg-ink" aria-label="Footer">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={handleMonogram}
              className="font-mono text-4xl font-extrabold tracking-tight text-primary"
              aria-label="LCKR — back to top"
              title="LCKR — Think. Build. Innovate."
            >
              {profile.brand}
              <span className={`inline-block text-acc transition-transform duration-500 ${pulses >= 5 ? 'scale-150 rotate-12' : ''}`}>
                .
              </span>
            </button>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {profile.positioning}
            </p>
            <p className="mt-4 text-[11px] font-semibold tracking-[0.3em] text-ice">{profile.heroTagline}</p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-muted transition-colors hover:border-acc/60 hover:text-primary"
              >
                <Github size={17} />
              </a>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn profile"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/12 text-muted transition-colors hover:border-ice/60 hover:text-primary"
              >
                <Linkedin size={17} />
              </a>
            </div>
          </div>

          <nav className="md:col-span-3" aria-label="Footer">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-muted">Explore</h3>
            <ul className="mt-5 space-y-3">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => scrollToId(id)}
                    className="text-sm text-primary/80 transition-colors hover:text-ice"
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h3 className="text-[11px] font-bold uppercase tracking-[0.3em] text-muted">Details</h3>
            <ul className="mt-5 space-y-3 text-sm text-primary/80">
              <li>{profile.fullName}</li>
              <li>{profile.role}</li>
              <li>{profile.institution}</li>
              <li>Batch {profile.batch}</li>
              {contact.email && (
                <li>
                  <a
                    href={`mailto:${contact.email}`}
                    className="break-all transition-colors hover:text-ice"
                    aria-label={`Email ${contact.email}`}
                  >
                    {contact.email}
                  </a>
                </li>
              )}
            </ul>
            <div className="mt-5">
              <ResumeButton variant="footer" />
            </div>
            <LocalClock className="mt-6" />
          </div>
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-5 border-t border-white/[0.08] pt-8">
          <p className="text-xs text-muted">
            © {year} {profile.fullName} ({profile.brand}). {profile.heroTagline}
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-2 rounded-full border border-white/12 px-5 py-2.5 text-[11px] font-bold tracking-[0.2em] text-muted transition-colors hover:border-ice/50 hover:text-primary"
            aria-label="Back to top"
          >
            BACK TO TOP
            <ArrowUp size={14} className="transition-transform group-hover:-translate-y-0.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="footer-giant pointer-events-none select-none text-center font-mono text-[18vw] font-extrabold leading-[0.75] text-white/[0.03]"
        data-text="LCKR"
        aria-hidden="true"
      />
    </footer>
  );
}
