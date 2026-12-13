import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Atom,
  Braces,
  Cpu,
  Database,
  FileCode,
  GitBranch,
  Github,
  Globe,
  Layers,
  LayoutGrid,
  Network,
  Palette,
  Rocket,
  Server,
  type LucideIcon,
} from 'lucide-react';
import { skills, type SkillCategory, type SkillStatus } from '../data/portfolio';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';
import { useReducedMotion } from '../hooks/useReducedMotion';

const ICONS: Record<string, LucideIcon> = {
  Python: Braces,
  JavaScript: FileCode,
  HTML: Globe,
  CSS: Palette,
  Bootstrap: LayoutGrid,
  React: Atom,
  'Node.js': Server,
  Express: Layers,
  SQLite: Database,
  Git: GitBranch,
  GitHub: Github,
  'Google Antigravity': Rocket,
  'Internet of Things': Cpu,
  Blockchain: Network,
};

const CATEGORIES: Array<'All' | SkillCategory> = [
  'All',
  'Programming',
  'Frontend',
  'Backend',
  'Databases',
  'Tools',
  'Emerging Technologies',
];

const STATUS_STYLES: Record<SkillStatus, string> = {
  Learning: 'border-acc/50 text-[#c4b0ff]',
  Exploring: 'border-white/15 text-muted',
  'Used in projects': 'border-ice/50 text-ice',
};

function SkillIcon({ name, size = 20 }: { name: string; size?: number }) {
  const Icon = ICONS[name] ?? Braces;
  return <Icon size={size} />;
}

export function Skills() {
  const [filter, setFilter] = useState<'All' | SkillCategory>('All');
  const reduced = useReducedMotion();

  const visible = useMemo(
    () => (filter === 'All' ? skills : skills.filter((s) => s.category === filter)),
    [filter],
  );

  /* Orbital composition positions (desktop) */
  const orbitChips = useMemo(
    () =>
      skills.map((skill, i) => {
        const angle = (i / skills.length) * Math.PI * 2 - Math.PI / 2;
        const radius = i % 2 === 0 ? 38 : 30; // percent of container
        return {
          ...skill,
          left: `${50 + Math.cos(angle) * radius}%`,
          top: `${50 + Math.sin(angle) * radius}%`,
          delay: (i % 5) * 0.7,
        };
      }),
    [],
  );

  return (
    <section id="skills" className="relative overflow-hidden bg-coal/60 py-28 md:py-36" aria-label="Skills and technologies">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-acc/[0.07] blur-[140px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="02"
          eyebrow="Skills Universe"
          title={
            <>
              A UNIVERSE <span className="gradient-text">IN PROGRESS</span>
            </>
          }
          description="No percentages, no inflated ratings — just an honest map of what I am learning, exploring, and have already used in real projects."
        />

        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Orbital composition — desktop ornament, buttons filter the grid */}
          <Reveal className="lg:col-span-5">
            <div className="relative mx-auto hidden aspect-square w-full max-w-[480px] lg:block" aria-label="Interactive technology orbit">
              <div className="absolute inset-[12%] rounded-full border border-white/[0.08] animate-spin-slow" aria-hidden="true" />
              <div className="absolute inset-[24%] rounded-full border border-dashed border-white/[0.1] animate-spin-slower" aria-hidden="true" />
              <div
                className="absolute left-1/2 top-1/2 flex h-28 w-28 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-acc/25 to-ice/15 font-mono text-lg font-extrabold text-primary shadow-[0_0_60px_rgba(152,117,255,0.3)]"
                aria-hidden="true"
              >
                LCKR.
              </div>
              {orbitChips.map((chip) => (
                <button
                  key={chip.name}
                  type="button"
                  onClick={() => setFilter(chip.category)}
                  title={`${chip.name} — ${chip.status}`}
                  aria-label={`${chip.name}, ${chip.status}. Filter by ${chip.category}`}
                  className="glass absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-primary shadow-lg transition-colors hover:border-acc/60 animate-float"
                  style={{ left: chip.left, top: chip.top, animationDelay: `${chip.delay}s` }}
                >
                  <span className="text-ice">
                    <SkillIcon name={chip.name} size={15} />
                  </span>
                  {chip.name}
                </button>
              ))}
            </div>
            <p className="mt-4 hidden text-center text-[11px] uppercase tracking-[0.3em] text-muted lg:block">
              Click an orbit chip to filter
            </p>
          </Reveal>

          {/* Filterable grid */}
          <div className="lg:col-span-7">
            <Reveal>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setFilter(cat)}
                    aria-pressed={filter === cat}
                    className={`rounded-full px-4 py-2 text-[11px] font-bold tracking-[0.18em] transition-all duration-300 ${
                      filter === cat
                        ? 'bg-gradient-to-r from-acc to-ice text-[#0b0618]'
                        : 'border border-white/12 text-muted hover:border-white/30 hover:text-primary'
                    }`}
                  >
                    {cat.toUpperCase()}
                  </button>
                ))}
              </div>
            </Reveal>

            <motion.ul
              className="mt-8 grid gap-3 sm:grid-cols-2"
              initial={false}
              aria-label="Skill list"
            >
              <AnimatePresence mode="popLayout">
                {visible.map((skill) => (
                  <motion.li
                    key={skill.name}
                    layout={!reduced}
                    initial={{ opacity: 0, scale: reduced ? 1 : 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: reduced ? 1 : 0.94 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="group flex items-center gap-4 rounded-2xl border border-white/[0.08] bg-surface/70 p-[18px] transition-colors hover:border-acc/40"
                    data-hover
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-acc/20 to-ice/10 text-ice transition-transform duration-300 group-hover:-translate-y-0.5">
                      <SkillIcon name={skill.name} />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-display text-base font-semibold text-primary">{skill.name}</span>
                      <span className="block text-[11px] uppercase tracking-[0.2em] text-muted">{skill.category}</span>
                    </span>
                    <span className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-wide ${STATUS_STYLES[skill.status]}`}>
                      {skill.status}
                    </span>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>

            <Reveal delay={0.1}>
              <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-[11px] text-muted" aria-label="Status legend">
                <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-acc" aria-hidden="true" /> Learning — actively studying</span>
                <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-white/40" aria-hidden="true" /> Exploring — getting hands-on</span>
                <span className="inline-flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-ice" aria-hidden="true" /> Used in projects — shipped with it</span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
