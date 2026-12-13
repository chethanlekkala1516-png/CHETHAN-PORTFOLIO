import { useRef, useState, type MouseEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, ChevronDown, ExternalLink, Github, Lock } from 'lucide-react';
import { projects, type Project } from '../data/portfolio';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { useReducedMotion } from '../hooks/useReducedMotion';

/** Designed preview panel — replace with a real screenshot in data/portfolio.ts later. */
function ProjectVisual({ project }: { project: Project }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    if (reduced || !ref.current) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ref.current.style.transform = `perspective(1100px) rotateY(${px * 7}deg) rotateX(${-py * 7}deg)`;
  };

  const reset = () => {
    if (ref.current) ref.current.style.transform = 'perspective(1100px) rotateY(0deg) rotateX(0deg)';
  };

  const { from, to, glyph, blocks } = project.visual;

  /* Real screenshot (src/data/portfolio.ts → project.image) */
  if (project.image) {
    return (
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={reset}
        data-hover
        className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 transition-transform duration-300 ease-out will-change-transform"
        style={{ transformStyle: 'preserve-3d' }}
      >
        <img
          src={project.image}
          alt={`${project.title} — screenshot`}
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ink/70 to-transparent"
          aria-hidden="true"
        />
        <span className="glass absolute right-4 top-4 rounded-full px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-primary">
          Screenshot
        </span>
        <span
          className="pointer-events-none absolute -bottom-4 right-3 select-none font-mono text-[7rem] font-extrabold leading-none text-white/[0.07]"
          aria-hidden="true"
        >
          {project.index}
        </span>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      data-hover
      className="group relative aspect-[4/3] overflow-hidden rounded-3xl border border-white/10 transition-transform duration-300 ease-out will-change-transform"
      style={{ transformStyle: 'preserve-3d' }}
      role="img"
      aria-label={`Designed preview artwork for ${project.title}`}
    >
      <div
        className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        style={{ background: `linear-gradient(135deg, ${from}26 0%, #101018 52%, ${to}30 100%)` }}
        aria-hidden="true"
      />
      <div
        className="absolute -right-16 -top-16 h-64 w-64 rounded-full blur-3xl transition-opacity duration-700 group-hover:opacity-90"
        style={{ background: `radial-gradient(circle, ${from}55, transparent 70%)` }}
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-20 -left-12 h-64 w-64 rounded-full blur-3xl transition-opacity duration-700 group-hover:opacity-90"
        style={{ background: `radial-gradient(circle, ${to}45, transparent 70%)` }}
        aria-hidden="true"
      />

      {/* Mock window chrome */}
      <div className="absolute inset-x-0 top-0 flex items-center gap-2 px-5 py-4" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        <span className="h-2.5 w-2.5 rounded-full bg-white/25" />
        <span className="ml-3 font-mono text-[10px] uppercase tracking-[0.25em] text-muted">
          {project.shortTitle.toLowerCase()}
        </span>
        <span className="ml-auto rounded-full border border-white/15 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-muted">
          Preview
        </span>
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center px-6" style={{ transform: 'translateZ(36px)' }}>
        <span
          className="font-mono text-7xl font-extrabold sm:text-8xl"
          style={{
            background: `linear-gradient(120deg, ${from}, ${to})`,
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            color: 'transparent',
          }}
          aria-hidden="true"
        >
          {glyph}
        </span>
        <span className="mt-3 text-center font-display text-lg font-bold tracking-wide text-primary sm:text-xl">
          {project.title}
        </span>
        <div className="mt-6 flex flex-wrap justify-center gap-2" aria-hidden="true">
          {blocks.map((b) => (
            <span key={b} className="glass rounded-full px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary/90">
              {b}
            </span>
          ))}
        </div>
      </div>

      <span
        className="pointer-events-none absolute -bottom-4 right-3 select-none font-mono text-[7rem] font-extrabold leading-none text-white/[0.05]"
        aria-hidden="true"
      >
        {project.index}
      </span>
    </div>
  );
}

function ProjectLinks({ project }: { project: Project }) {
  const linkCls =
    'inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[11px] font-bold tracking-[0.16em] transition-all duration-300';
  return (
    <div className="flex flex-wrap items-center gap-3">
      {project.github ? (
        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className={`${linkCls} bg-primary text-ink hover:bg-ice`}
          aria-label={`${project.title} on GitHub (opens in a new tab)`}
        >
          <Github size={15} /> VIEW ON GITHUB
        </a>
      ) : (
        <span className={`${linkCls} cursor-not-allowed border border-white/10 text-muted`} aria-disabled="true" title="Repository link will be added to src/data/portfolio.ts">
          <Lock size={14} /> REPOSITORY — COMING SOON
        </span>
      )}
      {project.live ? (
        <a
          href={project.live}
          target="_blank"
          rel="noreferrer"
          className={`${linkCls} border border-ice/40 text-ice hover:bg-ice/10`}
          aria-label={`${project.title} live demo (opens in a new tab)`}
        >
          <ExternalLink size={15} /> LIVE PREVIEW
        </a>
      ) : (
        <span className={`${linkCls} cursor-not-allowed border border-white/10 text-muted`} aria-disabled="true" title="Live link will be added to src/data/portfolio.ts">
          <Lock size={14} /> LIVE — COMING SOON
        </span>
      )}
    </div>
  );
}

function ProjectCard({ project, flip }: { project: Project; flip: boolean }) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const detailsId = `project-details-${project.id}`;

  return (
    <article className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12" aria-labelledby={`project-title-${project.id}`}>
      <Reveal className={`lg:col-span-6 ${flip ? 'lg:order-2' : ''}`}>
        <ProjectVisual project={project} />
      </Reveal>

      <div className={`lg:col-span-6 ${flip ? 'lg:order-1' : ''}`}>
        <Reveal>
          <p className="flex flex-wrap items-center gap-4 text-[11px] font-semibold uppercase tracking-[0.3em] text-muted">
            <span className="font-display text-ice">{project.index}</span>
            <span className="h-px w-8 bg-white/20" aria-hidden="true" />
            {project.category}
            <span className="rounded-full border border-ice/35 px-2.5 py-1 text-[9px] font-semibold normal-case tracking-[0.12em] text-ice">
              {project.status}
            </span>
          </p>
          <h3
            id={`project-title-${project.id}`}
            className="mt-4 font-display text-3xl font-bold tracking-tight text-primary sm:text-4xl xl:text-5xl"
          >
            {project.title}
          </h3>
          <p className="mt-3 font-display text-lg text-white/85">{project.tagline}</p>
          <p className="mt-4 max-w-xl leading-relaxed text-muted">{project.description}</p>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-6 flex flex-wrap gap-2" aria-label="Technology stack">
            {project.stack.length > 0 ? (
              project.stack.map((tech) => (
                <span key={tech} className="rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 text-xs font-medium text-primary">
                  {tech}
                </span>
              ))
            ) : (
              <span className="rounded-full border border-dashed border-white/15 px-3.5 py-1.5 text-xs italic text-muted">
                Stack details — see repository
              </span>
            )}
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <div className="mt-8">
            <ProjectLinks project={project} />
          </div>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={detailsId}
            className="group mt-6 inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.22em] text-ice transition-colors hover:text-primary"
          >
            {open ? 'HIDE DETAILS' : 'VIEW DETAILS'}
            <ChevronDown size={15} className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
          </button>
        </Reveal>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              id={detailsId}
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: reduced ? 0.01 : 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="mt-6 space-y-6 rounded-3xl border border-white/[0.08] bg-surface/60 p-6 sm:p-8">
                {project.image && (
                  <figure>
                    <img
                      src={project.image}
                      alt={`${project.title} — full interface screenshot`}
                      loading="lazy"
                      className="w-full rounded-2xl border border-white/10 object-cover object-top"
                    />
                    <figcaption className="mt-2.5 text-xs text-muted">
                      {project.title} — interface screenshot
                    </figcaption>
                  </figure>
                )}
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-ice">The problem</h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-primary/85">{project.problem}</p>
                </div>
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-ice">Approach &amp; solution</h4>
                  <p className="mt-2.5 text-sm leading-relaxed text-primary/85">{project.approach}</p>
                </div>
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-ice">My contribution</h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-primary/85">{project.contribution}</p>
                  </div>
                  <div>
                    <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-ice">Status</h4>
                    <p className="mt-2.5 text-sm leading-relaxed text-primary/85">{project.status}</p>
                  </div>
                </div>
                <div>
                  <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-ice">Key features</h4>
                  <ul className="mt-2.5 space-y-2">
                    {project.features.map((f) => (
                      <li key={f} className="flex gap-2.5 text-sm text-primary/85">
                        <Check size={15} className="mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
                <blockquote className="border-l-2 border-acc pl-4">
                  <h4 className="text-[11px] font-bold uppercase tracking-[0.3em] text-ice">Challenges &amp; learnings</h4>
                  <p className="mt-2 text-sm italic leading-relaxed text-primary/85">{project.learnings}</p>
                </blockquote>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </article>
  );
}

export function Projects() {
  const [groupFilter, setGroupFilter] = useState<string>('All');
  const groups = ['All', ...Array.from(new Set(projects.map((p) => p.group)))];
  const visibleProjects =
    groupFilter === 'All' ? projects : projects.filter((p) => p.group === groupFilter);

  return (
    <section id="projects" className="relative overflow-hidden py-28 md:py-36" aria-label="Projects">
      <div className="pointer-events-none absolute right-0 top-40 h-[460px] w-[460px] rounded-full bg-ice/[0.06] blur-[150px]" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="03"
          eyebrow="Project Cinema"
          title={
            <>
              SELECTED <span className="gradient-text">WORK</span>
            </>
          }
          description="Real projects, documented honestly — the problem, the approach, and what each one taught me. Expand any project for the full story."
        />

        <Reveal>
          <div className="mb-14 flex flex-wrap gap-2" role="group" aria-label="Filter projects by type">
            {groups.map((group) => {
              const count =
                group === 'All' ? projects.length : projects.filter((p) => p.group === group).length;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setGroupFilter(group)}
                  aria-pressed={groupFilter === group}
                  className={`rounded-full px-4 py-2 text-[11px] font-bold tracking-[0.18em] transition-all duration-300 ${
                    groupFilter === group
                      ? 'bg-gradient-to-r from-acc to-ice text-[#0b0618]'
                      : 'border border-white/12 text-muted hover:border-white/30 hover:text-primary'
                  }`}
                >
                  {group.toUpperCase()} ({count})
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="space-y-24 md:space-y-32">
          {visibleProjects.map((project, i) => (
            <ProjectCard key={project.id} project={project} flip={i % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  );
}
