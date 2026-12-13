import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';

interface ResumeButtonProps {
  variant?: 'hero' | 'footer';
}

/**
 * Résumé download that renders itself ONLY when public/resume.pdf exists —
 * drop the file in and the buttons appear automatically (zero code changes).
 * The content-type check distinguishes the real PDF from the SPA fallback.
 */
export function ResumeButton({ variant = 'hero' }: ResumeButtonProps) {
  const [exists, setExists] = useState<boolean | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetch('/resume.pdf', { method: 'HEAD' })
      .then((r) => {
        if (!cancelled) setExists((r.headers.get('content-type') || '').includes('application/pdf'));
      })
      .catch(() => {
        if (!cancelled) setExists(false);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  if (!exists) return null;

  if (variant === 'footer') {
    return (
      <a
        href="/resume.pdf"
        download
        className="inline-flex items-center gap-2 text-sm text-primary/80 transition-colors hover:text-ice"
      >
        <Download size={14} aria-hidden="true" />
        Download résumé (PDF)
      </a>
    );
  }

  return (
    <a
      href="/resume.pdf"
      download
      className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/[0.04] px-7 py-3.5 text-xs font-bold tracking-[0.18em] text-primary backdrop-blur transition-colors hover:border-acc/50 hover:bg-white/[0.08]"
    >
      <Download size={15} aria-hidden="true" />
      DOWNLOAD RESUME
    </a>
  );
}
