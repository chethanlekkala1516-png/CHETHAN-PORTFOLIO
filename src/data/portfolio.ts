/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  LCKR — CENTRAL PORTFOLIO DATA
 *  Every piece of personal content on the site lives in this one file.
 *  Edit here only — components never hard-code names, links or projects.
 *
 *  Rules (keep the portfolio honest):
 *  • Never invent employment, awards, certifications, testimonials or stats.
 *  • Skill entries use status labels only — no percentages / proficiency.
 *  • Project `github` / `live` may be null → the UI shows an elegant
 *    "link coming soon" state instead of a fake URL.
 *  • Journey milestones carry no dates unless they are verified.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const profile = {
  brand: 'LCKR',
  displayName: 'CHETHAN',
  fullName: 'Lekkala Chethan Kumar Reddy',
  role: 'B.Tech — IoT and Blockchain Technology',
  institution: 'NIAT at Annamacharya University',
  batch: '2026–2030',
  tagline: 'ENGINEERING IDEAS INTO DIGITAL EXPERIENCES.',
  heroTagline: 'Aspiring Software Developer | AI & IoT Enthusiast',
  heroIntro:
    "I'm exploring technology, developing digital products and transforming ideas into meaningful experiences.",
  positioning:
    'A technology student exploring software development, IoT, blockchain and creative digital experiences.',
  /**
   * TODO(owner): add a real contact email here to enable the mailto fallback
   * in the contact form. Leave empty to show the LinkedIn / GitHub notice.
   */
  email: '',
  /**
   * Portrait shown in the About section.
   * Drop your photo at `public/profile.jpg` (or .png/.webp — update this path)
   * and refresh. Until the file exists, the section renders without it.
   */
  photo: '/profile.jpg',
  photoAlt: 'Portrait of Lekkala Chethan Kumar Reddy',
};

export const socials = {
  github: 'https://github.com/chethanlekkala1516-png',
  linkedin: 'https://linkedin.com/in/chethan-kumar-reddy-lekkala-42320b430',
};

/**
 * Verified public repositories shown in the GitHub section.
 * Only repos that really exist on the profile — no invented projects.
 */
export const githubRepos = [
  {
    name: 'Lost-Found',
    title: 'FINDIT AI',
    description:
      'AI-powered campus lost & found platform — report items, smart matching, ownership verification, notifications and an admin dashboard.',
    stack: 'React · Supabase · Node.js · Express · Gemini AI',
    href: 'https://github.com/chethanlekkala1516-png/Lost-Found',
  },
  {
    name: 'CHETHAN-PORTFOLIO',
    title: 'LCKR Portfolio',
    description:
      'This website — interactive WebGL hero, cinematic GSAP/Motion choreography and accessible, server-delivered contact form.',
    stack: 'React · TypeScript · Three.js · GSAP · Motion · Tailwind CSS',
    href: 'https://github.com/chethanlekkala1516-png/CHETHAN-PORTFOLIO',
  },
];

export const navLinks = [
  { id: 'home', label: 'HOME' },
  { id: 'about', label: 'ABOUT' },
  { id: 'skills', label: 'SKILLS' },
  { id: 'projects', label: 'PROJECTS' },
  { id: 'github', label: 'GITHUB' },
  { id: 'journey', label: 'JOURNEY' },
  { id: 'contact', label: 'CONTACT' },
] as const;

export type NavId = (typeof navLinks)[number]['id'];

/* ─── About ──────────────────────────────────────────────────────────────── */

export const about = {
  headlineTop: 'MORE THAN',
  headlineAccent: 'JUST CODE.',
  paragraphs: [
    "I'm Chethan Kumar Reddy — a first-year B.Tech student in IoT and Blockchain Technology at NIAT, Annamacharya University (batch of 2026–2030). I care about how software, connected devices and emerging technology come together to solve real, everyday problems.",
    'My work sits at the intersection of building and exploring: designing web experiences, experimenting with intelligent systems, and learning how blockchain and connected devices might reshape the products we use daily.',
    'This portfolio is where that journey is recorded honestly — what I am learning, what I am building, and where I am headed next. No inflated titles, no borrowed achievements. Just the process, in public.',
  ],
  facts: [
    { label: 'Name', value: 'Lekkala Chethan Kumar Reddy' },
    { label: 'Degree', value: 'B.Tech — IoT and Blockchain Technology' },
    { label: 'Institution', value: 'NIAT at Annamacharya University' },
    { label: 'Batch', value: '2026–2030' },
    { label: 'Focus', value: 'Software · IoT · Blockchain · Creative web' },
  ],
  interests: ['Software Development', 'Internet of Things', 'Blockchain', 'Creative Digital Experiences', 'AI-assisted Products'],
  currently: [
    'Building practical web applications and documenting the process',
    'Deepening fundamentals in JavaScript, React and backend development',
    'Exploring how IoT and blockchain connect to real-world problems',
  ],
  goals: [
    'Deepen JavaScript, React and backend fundamentals through shipped projects',
    'Keep building practical applications that solve real student problems',
    'Explore IoT, blockchain and AI-assisted development hands-on',
  ],
};

/* ─── Skills ─────────────────────────────────────────────────────────────── */

export type SkillStatus = 'Learning' | 'Exploring' | 'Used in projects';
export type SkillCategory =
  | 'Programming'
  | 'Frontend'
  | 'Backend'
  | 'Databases'
  | 'Tools'
  | 'Emerging Technologies';

export interface Skill {
  name: string;
  category: SkillCategory;
  status: SkillStatus;
}

/** Honest status labels only — update a status as real experience grows. */
export const skills: Skill[] = [
  { name: 'Python', category: 'Programming', status: 'Exploring' },
  { name: 'JavaScript', category: 'Programming', status: 'Learning' },
  { name: 'HTML', category: 'Frontend', status: 'Used in projects' },
  { name: 'CSS', category: 'Frontend', status: 'Used in projects' },
  { name: 'Bootstrap', category: 'Frontend', status: 'Exploring' },
  { name: 'React', category: 'Frontend', status: 'Learning' },
  { name: 'Node.js', category: 'Backend', status: 'Exploring' },
  { name: 'Express', category: 'Backend', status: 'Exploring' },
  { name: 'SQLite', category: 'Databases', status: 'Exploring' },
  { name: 'Git', category: 'Tools', status: 'Used in projects' },
  { name: 'GitHub', category: 'Tools', status: 'Used in projects' },
  { name: 'Google Antigravity', category: 'Tools', status: 'Exploring' },
  { name: 'Internet of Things', category: 'Emerging Technologies', status: 'Exploring' },
  { name: 'Blockchain', category: 'Emerging Technologies', status: 'Exploring' },
];

/* ─── Projects ───────────────────────────────────────────────────────────── */

export interface Project {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  tagline: string;
  description: string;
  problem: string;
  approach: string;
  features: string[];
  learnings: string;
  /** Actual stack only. Leave empty until verified — UI falls back gracefully. */
  stack: string[];
  /** Designed placeholder artwork (replace `visual` with a screenshot later). */
  visual: { from: string; to: string; glyph: string; blocks: string[] };
  /**
   * Real screenshot path under public/ — e.g. '/projects/findit.webp'.
   * Drop the file in and set this; the panel + detail gallery switch
   * automatically. Leave null/omitted to keep the designed preview panel.
   */
  image?: string | null;
  /** Honest development status — never claim "complete/live" unless verified. */
  status: string;
  /** What Chethan personally did on this project. */
  contribution: string;
  /** Filter group used by the Projects filter UI. */
  group: 'AI' | 'Productivity' | 'Creative';
  github: string | null;
  live: string | null;
}

export const projects: Project[] = [
  {
    id: 'findit-ai',
    index: '01',
    title: 'FINDIT AI',
    shortTitle: 'FINDIT',
    category: 'AI · Campus Utility',
    tagline: 'An AI-powered campus lost & found detective.',
    description:
      'A full-stack platform that helps campus communities report, browse and recover lost and found items — with matching, notifications and ownership verification built in.',
    problem:
      'Lost items on a busy campus disappear into group chats and notice boards. Without a structured system, owners and finders rarely connect in time.',
    approach:
      'Built a complete reporting flow — lost and found reports with photos and details, smart matching between reports, claim and ownership-verification steps, notifications, recovery history and an admin dashboard to keep the system trustworthy.',
    features: [
      'Report lost & found items with structured details',
      'Browse and search campus reports',
      'AI-assisted matching between lost and found reports',
      'Ownership verification & claim workflow',
      'Notifications and recovery history',
      'Admin dashboard for moderation',
    ],
    learnings:
      'End-to-end product thinking: frontend UX, a Node.js/Express API, database design, authentication, and integrating an AI API into a real user flow.',
    stack: ['React', 'Vite', 'Supabase', 'Node.js', 'Express', 'Google Gemini AI'],
    visual: { from: '#9875FF', to: '#68D8FF', glyph: 'F1', blocks: ['Report', 'Match', 'Verify', 'Recover'] },
    // Real screenshot captured from the running FINDIT AI app (1440×1000).
    image: '/projects/findit.jpg',
    status: 'Built · Source on GitHub',
    contribution: 'Solo build — product design, frontend, backend API and AI integration',
    group: 'AI',
    // Verified from the existing workspace repository (git remote).
    github: 'https://github.com/chethanlekkala1516-png/Lost-Found',
    live: null,
  },
  {
    id: 'smart-bill-manager',
    index: '02',
    title: 'SMART BILL MANAGER',
    shortTitle: 'BILL·MGR',
    category: 'Productivity · Finance',
    tagline: 'Every bill, tracked without the spreadsheet chaos.',
    description:
      'A bill-tracking app concept that helps students keep recurring expenses organised — what is due, when it is due, and what has already been paid.',
    problem:
      'Students juggle fees, subscriptions, shared expenses and personal bills across notes and memory. Missed due dates and duplicated payments are easy.',
    approach:
      'Designed a simple record-and-remind flow: add a bill once, see upcoming dues at a glance, mark payments, and review spending summaries.',
    features: ['Add and categorise bills', 'Upcoming due-date overview', 'Paid / pending tracking', 'Simple spending summaries'],
    learnings: 'Structuring everyday data into a calm, glanceable interface.',
    stack: [],
    visual: { from: '#68D8FF', to: '#7CFFC4', glyph: '₹', blocks: ['Due', 'Paid', 'Summary', 'Remind'] },
    status: 'In progress — link coming soon',
    contribution: 'Designed & built by Chethan Kumar Reddy',
    group: 'Productivity',
    github: null,
    live: null,
  },
  {
    id: 'studytrack',
    index: '03',
    title: 'STUDENT DAILY PLANNER',
    shortTitle: 'STUDYTRACK',
    category: 'Productivity · Study',
    tagline: 'A daily planner built around real study habits.',
    description:
      'StudyTrack — a student daily planner for organising tasks, study sessions and progress across the semester.',
    problem:
      'Study plans fail when they live in five different apps. Students need one calm place for today\'s tasks and long-term consistency.',
    approach:
      'A day-first planner: plan tasks, schedule study blocks, tick off progress, and see the week at a glance without clutter.',
    features: ['Daily task planning', 'Study session scheduling', 'Progress tracking', 'Weekly overview'],
    learnings: 'Designing for habit loops — small daily wins over big complex systems.',
    stack: [],
    visual: { from: '#FFB86B', to: '#FF6B9D', glyph: 'S/', blocks: ['Today', 'Sessions', 'Streak', 'Week'] },
    status: 'In progress — link coming soon',
    contribution: 'Designed & built by Chethan Kumar Reddy',
    group: 'Productivity',
    github: null,
    live: null,
  },
  {
    id: 'deadline-buddy',
    index: '04',
    title: 'STUDENT DEADLINE BUDDY',
    shortTitle: 'DEADLINE',
    category: 'Productivity · Academic',
    tagline: 'Never miss an assignment deadline again.',
    description:
      'A deadline companion that collects assignments, exams and submissions into one clear timeline with reminders.',
    problem:
      'Deadlines are scattered across portals, chats and classroom announcements. The result: last-minute rushes and missed submissions.',
    approach:
      'One timeline for everything academic — add a deadline in seconds, get reminded before it lands, and keep upcoming work sorted by urgency.',
    features: ['Assignment & exam deadlines in one timeline', 'Urgency-based sorting', 'Reminder-friendly views', 'Subject-wise organisation'],
    learnings: 'Prioritisation UX — surfacing what matters next without overwhelming the student.',
    stack: [],
    visual: { from: '#FF6B9D', to: '#9875FF', glyph: 'D!', blocks: ['Timeline', 'Urgent', 'Remind', 'Done'] },
    status: 'In progress — link coming soon',
    contribution: 'Designed & built by Chethan Kumar Reddy',
    group: 'Productivity',
    github: null,
    live: null,
  },
  {
    id: 'lckr-portfolio',
    index: '05',
    title: 'PERSONAL PORTFOLIO',
    shortTitle: 'LCKR',
    category: 'Creative Development',
    tagline: 'This site — a digital signature rebuilt in WebGL & motion.',
    description:
      'A cinematic personal portfolio built with React, TypeScript, Three.js and GSAP — a metallic 3D centrepiece, editorial typography, and scroll-driven storytelling.',
    problem:
      'A default template says nothing about the person. The goal was a memorable identity that still loads fast, reads clearly and works without WebGL.',
    approach:
      'Centralised content in a single data file, lazy-loaded a Three.js chrome-orb hero scene, gated smooth scrolling behind reduced-motion preferences, and kept every navigation path and form state functional.',
    features: [
      'Interactive WebGL chrome orb with mouse-reactive lighting',
      'Cinematic intro that can be skipped and never repeats',
      'Scroll-triggered editorial reveals (GSAP + Motion)',
      'Fully responsive, keyboard-accessible, reduced-motion aware',
    ],
    learnings: 'Shipping a production build: bundle splitting, lazy 3D, accessibility passes and honest content discipline.',
    stack: ['React', 'TypeScript', 'Vite', 'Three.js', 'GSAP', 'Motion', 'Tailwind CSS'],
    visual: { from: '#9875FF', to: '#68D8FF', glyph: 'L.', blocks: ['Hero', 'Work', 'Journey', 'Contact'] },
    status: "Live — you're looking at it",
    contribution: 'Designed & built by Chethan Kumar Reddy',
    group: 'Creative',
    github: null,
    live: 'https://lckr-portfolio.vercel.app',
  },
];

/* ─── Journey (verified milestones — no invented dates) ──────────────────── */

export interface Milestone {
  step: string;
  title: string;
  description: string;
  tag: string;
}

export const journey: Milestone[] = [
  {
    step: '01',
    title: 'The B.Tech Journey Begins',
    description:
      'Starting a B.Tech in IoT and Blockchain Technology at NIAT, Annamacharya University — with a curiosity for how connected, intelligent systems are built.',
    tag: '2026 – 2030 · NIAT',
  },
  {
    step: '02',
    title: 'Learning to Code',
    description:
      'Building programming foundations — Python and JavaScript — and understanding how software goes from an idea to something you can actually run.',
    tag: 'Foundations',
  },
  {
    step: '03',
    title: 'First Projects',
    description:
      'Creating initial applications like the Smart Bill Manager and Student Daily Planner — learning by shipping small, useful things.',
    tag: 'Building',
  },
  {
    step: '04',
    title: 'Hackathons & Community',
    description:
      'Participating in hackathons and campus tech culture — fast collaboration, quick prototypes, and ideas stress-tested in a weekend.',
    tag: 'Collaboration',
  },
  {
    step: '05',
    title: 'Practical Applications',
    description:
      'Building complete products like FINDIT AI and the Student Deadline Buddy — full-stack flows from database to interface.',
    tag: 'Full-stack',
  },
  {
    step: '06',
    title: 'Exploring Emerging Tech',
    description:
      'Going deeper on IoT, blockchain and creative digital experiences — and documenting the journey honestly, project by project.',
    tag: 'Next horizon',
  },
  {
    step: '07',
    title: "Next — Deeper, Better, Shipped",
    description:
      'Current goals: deepen fundamentals in JavaScript, React and backend development, keep shipping practical applications, and explore IoT, blockchain and AI-assisted tools — documented honestly, project by project.',
    tag: 'Future goals',
  },
];

/* ─── Achievements (verified entries only) ──────────────────────────────── */

export interface Achievement {
  title: string;
  issuer: string;
  year: string;
  /** Path under /public (e.g. /achievements/cert.png) or null for a designed tile. */
  image: string | null;
  summary: string;
}

/**
 * Intentionally empty until genuine certificates are added.
 * Add entries here and the gallery renders automatically.
 * Example shape is documented in the README.
 */
export const achievements: Achievement[] = [];

/* ─── Contact ────────────────────────────────────────────────────────────── */

export const contact = {
  headline: "HAVE AN IDEA?",
  headlineAccent: "LET'S BUILD SOMETHING EXTRAORDINARY.",
  intro:
    'Questions, ideas, collaborations or just a good conversation about technology — my inbox (and my LinkedIn) are open.',
  /** Set VITE_CONTACT_ENDPOINT in .env.local to wire a real form service. */
  endpoint: (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined) ?? '',
  /**
   * Effective contact email: VITE_CONTACT_EMAIL env var wins, else profile.email.
   * When set (and no endpoint), the form falls back to the visitor's mail app.
   */
  email:
    (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) ||
    profile.email ||
    '',
};
