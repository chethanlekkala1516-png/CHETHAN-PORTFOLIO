import { useEffect, useMemo, useRef, useState, type KeyboardEvent as ReactKeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Download, Github, Linkedin, Search } from 'lucide-react';
import { navLinks, socials } from '../data/portfolio';
import { getLenis, scrollToId } from '../lib/scroll';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface PaletteAction {
  id: string;
  label: string;
  hint: string;
  kind: 'section' | 'github' | 'linkedin' | 'resume';
  run: () => void;
}

/**
 * Ctrl/Cmd-K command palette — quick navigation to sections, profiles and the
 * résumé. Fully keyboard driven (↑↓ + Enter + Esc), mouse friendly, and
 * motion-safe under reduced-motion preferences.
 */
export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const reduced = useReducedMotion();

  const close = () => {
    setOpen(false);
    setQuery('');
    setSelected(0);
  };

  const actions = useMemo<PaletteAction[]>(() => {
    const goTo = (id: string) => () => {
      close();
      window.setTimeout(() => scrollToId(id), 60);
    };
    const sectionActions: PaletteAction[] = [
      ...navLinks.map((link) => ({
        id: `go-${link.id}`,
        label: link.label.charAt(0) + link.label.slice(1).toLowerCase(),
        hint: 'Go to section',
        kind: 'section' as const,
        run: goTo(link.id),
      })),
      {
        id: 'go-achievements',
        label: 'Achievements',
        hint: 'Go to section',
        kind: 'section',
        run: goTo('achievements'),
      },
    ];
    return [
      ...sectionActions,
      {
        id: 'open-github',
        label: 'GitHub profile',
        hint: 'External',
        kind: 'github',
        run: () => {
          close();
          window.open(socials.github, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'open-linkedin',
        label: 'LinkedIn profile',
        hint: 'External',
        kind: 'linkedin',
        run: () => {
          close();
          window.open(socials.linkedin, '_blank', 'noopener,noreferrer');
        },
      },
      {
        id: 'open-resume',
        label: 'Download résumé',
        hint: 'PDF',
        kind: 'resume',
        run: () => {
          close();
          void fetch('/resume.pdf', { method: 'HEAD' })
            .then((r) => {
              if ((r.headers.get('content-type') || '').includes('application/pdf')) {
                window.open('/resume.pdf', '_blank');
              }
            })
            .catch(() => undefined);
        },
      },
    ];
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter((a) => `${a.label} ${a.hint}`.toLowerCase().includes(q));
  }, [actions, query]);

  /* Global openers: Ctrl/Cmd-K + custom event from the nav trigger button */
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((v) => !v);
      }
    };
    const onOpenEvent = () => setOpen(true);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('lckr:open-palette', onOpenEvent);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('lckr:open-palette', onOpenEvent);
    };
  }, []);

  /* Lock scroll + focus the input while open */
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = 'hidden';
    const t = window.setTimeout(() => inputRef.current?.focus(), 50);
    return () => {
      window.clearTimeout(t);
      lenis?.start();
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    setSelected(0);
  }, [query]);

  const onInputKeyDown = (e: ReactKeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Escape') {
      close();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelected((s) => Math.min(s + 1, Math.max(filtered.length - 1, 0)));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelected((s) => Math.max(s - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      filtered[selected]?.run();
    }
  };

  const renderIcon = (kind: PaletteAction['kind']) => {
    switch (kind) {
      case 'github':
        return <Github size={16} aria-hidden="true" />;
      case 'linkedin':
        return <Linkedin size={16} aria-hidden="true" />;
      case 'resume':
        return <Download size={16} aria-hidden="true" />;
      default:
        return <ArrowUpRight size={16} aria-hidden="true" />;
    }
  };

  const duration = reduced ? 0.01 : 0.22;

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[96]" role="dialog" aria-modal="true" aria-label="Quick navigation">
          <motion.div
            className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration }}
            onClick={close}
            aria-hidden="true"
          />
          <motion.div
            className="relative mx-auto mt-[10vh] w-[min(92vw,560px)] overflow-hidden rounded-3xl border border-white/12 bg-coal shadow-[0_30px_80px_rgba(0,0,0,0.6)]"
            initial={{ opacity: 0, y: reduced ? 0 : 14, scale: reduced ? 1 : 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: reduced ? 0 : 10, scale: reduced ? 1 : 0.98 }}
            transition={{ duration, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-5 py-4">
              <Search size={18} className="shrink-0 text-ice" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={onInputKeyDown}
                placeholder="Search sections, profiles, résumé…"
                aria-label="Search navigation actions"
                className="w-full bg-transparent text-base text-primary placeholder:text-muted/70 focus:outline-none"
                autoComplete="off"
              />
              <kbd className="shrink-0 rounded border border-white/15 bg-white/[0.06] px-1.5 py-0.5 font-mono text-[9px] tracking-widest text-muted">
                ESC
              </kbd>
            </div>

            <ul role="listbox" aria-label="Actions" className="max-h-[46vh] overflow-y-auto p-2">
              {filtered.map((action, i) => (
                <li key={action.id} role="option" aria-selected={i === selected}>
                  <button
                    type="button"
                    onMouseEnter={() => setSelected(i)}
                    onClick={() => action.run()}
                    className={`flex w-full items-center gap-3.5 rounded-2xl px-3.5 py-3 text-left transition-colors ${
                      i === selected ? 'bg-white/[0.07] text-primary' : 'text-primary/80'
                    }`}
                  >
                    <span className={i === selected ? 'text-ice' : 'text-muted'}>{renderIcon(action.kind)}</span>
                    <span className="flex-1 text-sm font-medium">{action.label}</span>
                    <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                      {action.hint}
                    </span>
                  </button>
                </li>
              ))}
              {filtered.length === 0 && (
                <li className="px-4 py-8 text-center text-sm text-muted">
                  No matches for “{query}”
                </li>
              )}
            </ul>

            <div className="hidden items-center gap-5 border-t border-white/[0.08] px-5 py-3 text-[10px] tracking-wider text-muted sm:flex">
              <span><kbd className="font-mono text-primary/70">↑↓</kbd> navigate</span>
              <span><kbd className="font-mono text-primary/70">↵</kbd> select</span>
              <span><kbd className="font-mono text-primary/70">esc</kbd> close</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
