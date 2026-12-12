import { useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import { AlertCircle, ArrowUpRight, CheckCircle2, Github, Linkedin, Loader2, Mail, Send } from 'lucide-react';
import { contact, socials } from '../data/portfolio';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Reveal } from '../components/ui/Reveal';

type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error' | 'unconfigured';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL: FormState = { name: '', email: '', subject: '', message: '' };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const inputCls =
  'w-full rounded-2xl border border-white/10 bg-ink/60 px-5 py-3.5 text-sm text-primary placeholder:text-muted/60 transition-colors focus:border-ice/60 focus:outline-none';
const labelCls = 'mb-2 block text-[11px] font-bold uppercase tracking-[0.25em] text-muted';

export function Contact() {
  const [form, setForm] = useState<FormState>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = useState<Status>('idle');
  /** Honeypot — humans never see/fill this; bots that do get a fake success. */
  const [honeypot, setHoneypot] = useState('');

  const validate = (data: FormState): Partial<Record<keyof FormState, string>> => {
    const next: Partial<Record<keyof FormState, string>> = {};
    if (data.name.trim().length < 2) next.name = 'Please enter your name.';
    if (!EMAIL_RE.test(data.email.trim())) next.email = 'Please enter a valid email address.';
    if (data.subject.trim().length < 3) next.subject = 'Please add a short subject.';
    if (data.message.trim().length < 10) next.message = 'Tell me a little more (at least 10 characters).';
    return next;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus('idle');
      return;
    }

    if (honeypot) {
      setForm(INITIAL);
      setStatus('sent');
      return;
    }

    const openMailApp = (): boolean => {
      if (!contact.email) return false;
      const subject = encodeURIComponent(form.subject.trim() || `Portfolio enquiry from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
      window.location.href = `mailto:${contact.email}?subject=${subject}&body=${body}`;
      return true;
    };

    setStatus('sending');

    // 1) Explicit external endpoint (Formspree, Web3Forms, …) if configured.
    if (contact.endpoint) {
      try {
        const res = await fetch(contact.endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        });
        if (!res.ok) throw new Error(`Request failed: ${res.status}`);
        setStatus('sent');
        setForm(INITIAL);
      } catch {
        setStatus('error');
      }
      return;
    }

    // 2) Built-in serverless delivery (/api/contact → Resend, key server-side).
    //    A 503 means the owner hasn't added the delivery key yet — in that
    //    case (and on any other failure) fall through to the mail app below
    //    instead of pretending the message was sent.
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, company: honeypot }),
      });
      if (res.ok) {
        setStatus('sent');
        setForm(INITIAL);
        return;
      }
    } catch {
      // No API reachable (e.g. plain `vite dev`) — fall through to mailto.
    }

    // 3) Fallback: compose the message in the visitor's own mail app.
    //    Honest status — the visitor still has to press send there.
    if (openMailApp()) {
      setStatus('mailto');
      return;
    }

    // Nothing configured at all — say so plainly instead of faking success.
    setStatus('unconfigured');
  };

  const field = (
    name: keyof FormState,
    label: string,
    props: React.InputHTMLAttributes<HTMLInputElement> | React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    textarea = false,
  ) => (
    <div>
      <label htmlFor={`contact-${name}`} className={labelCls}>
        {label} <span className="text-acc" aria-hidden="true">*</span>
      </label>
      {textarea ? (
        <textarea
          id={`contact-${name}`}
          name={name}
          value={form[name]}
          onChange={(e) => setForm((f) => ({ ...f, [name]: e.target.value }))}
          aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? `contact-${name}-error` : undefined}
          className={`${inputCls} min-h-[140px] resize-y`}
          {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
        />
      ) : (
        <input
          id={`contact-${name}`}
          name={name}
          value={form[name]}
          onChange={(e) => setForm((f) => ({ ...f, [name]: e.target.value }))}
          aria-invalid={Boolean(errors[name])}
          aria-describedby={errors[name] ? `contact-${name}-error` : undefined}
          className={inputCls}
          {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
        />
      )}
      {errors[name] && (
        <p id={`contact-${name}-error`} role="alert" className="mt-2 flex items-center gap-1.5 text-xs text-red-300">
          <AlertCircle size={13} aria-hidden="true" /> {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <section id="contact" className="relative overflow-hidden bg-coal/60 py-28 md:py-36" aria-label="Contact">
      <div className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-acc/10 blur-[140px]" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-32 top-10 h-[380px] w-[380px] rounded-full bg-ice/[0.07] blur-[140px]" aria-hidden="true" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          index="06"
          eyebrow="Contact"
          title={
            <>
              {contact.headline}
              <br />
              <span className="gradient-text">{contact.headlineAccent}</span>
            </>
          }
          description={contact.intro}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Direct channels */}
          <div className="space-y-4 lg:col-span-5">
            <Reveal>
              <a
                href={socials.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-5 rounded-3xl border border-white/[0.08] bg-surface/70 p-6 transition-all duration-300 hover:border-ice/40 hover:bg-surface"
                aria-label="Connect on LinkedIn (opens in a new tab)"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-ice/15 text-ice">
                  <Linkedin size={22} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.3em] text-muted">LinkedIn</span>
                  <span className="block truncate font-display text-base font-semibold text-primary">
                    Chethan Kumar Reddy Lekkala
                  </span>
                </span>
                <ArrowUpRight size={18} className="shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ice" />
              </a>
            </Reveal>

            <Reveal delay={0.08}>
              <a
                href={socials.github}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center gap-5 rounded-3xl border border-white/[0.08] bg-surface/70 p-6 transition-all duration-300 hover:border-acc/40 hover:bg-surface"
                aria-label="View GitHub profile (opens in a new tab)"
              >
                <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-acc/15 text-acc">
                  <Github size={22} />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] font-bold uppercase tracking-[0.3em] text-muted">GitHub</span>
                  <span className="block truncate font-display text-base font-semibold text-primary">
                    @chethanlekkala1516-png
                  </span>
                </span>
                <ArrowUpRight size={18} className="shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-acc" />
              </a>
            </Reveal>

            <Reveal delay={0.16}>
              <div className="rounded-3xl border border-dashed border-white/15 p-6">
                <p className="flex items-center gap-2.5 text-sm font-semibold text-primary">
                  <Mail size={16} className="text-ice" aria-hidden="true" />
                  Prefer email?
                </p>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {contact.email ? (
                    <>Write to <span className="text-primary">{contact.email}</span> — or use the form.</>
                  ) : (
                    <>Use the form, or reach me instantly on LinkedIn and GitHub above.</>
                  )}
                </p>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass rounded-[2rem] p-7 sm:p-10"
              aria-label="Contact form"
            >
              {/* Honeypot field (off-screen, removed from tab order) */}
              <div className="sr-only" aria-hidden="true">
                <label>
                  Company
                  <input
                    type="text"
                    name="company"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </label>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                {field('name', 'Your name', { type: 'text', autoComplete: 'name', placeholder: 'Jane Smith', required: true })}
                {field('email', 'Email address', { type: 'email', autoComplete: 'email', placeholder: 'jane@example.com', required: true })}
              </div>
              <div className="mt-6">
                {field('subject', 'Subject', { type: 'text', placeholder: 'Collaboration, question, opportunity…', required: true })}
              </div>
              <div className="mt-6">
                {field('message', 'Message', { placeholder: 'Tell me about your idea…', required: true, rows: 5 }, true)}
              </div>

              <div aria-live="polite" className="mt-6">
                {status === 'sent' && (
                  <p className="flex items-center gap-2 rounded-2xl border border-emerald-400/30 bg-emerald-400/10 px-5 py-3.5 text-sm text-emerald-200">
                    <CheckCircle2 size={17} aria-hidden="true" />
                    Message sent — thank you. I will get back to you soon.
                  </p>
                )}
                {status === 'mailto' && (
                  <p className="flex items-start gap-2 rounded-2xl border border-ice/30 bg-ice/10 px-5 py-3.5 text-sm leading-relaxed text-ice">
                    <Mail size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>
                      Direct sending isn&apos;t available right now, so your email app should have opened
                      with your message ready — just press <strong>send</strong> there and I&apos;ll receive
                      it.{' '}
                      {contact.email && (
                        <>
                          No email app? Write to{' '}
                          <a href={`mailto:${contact.email}`} className="font-semibold underline underline-offset-2">
                            {contact.email}
                          </a>{' '}
                          directly.
                        </>
                      )}
                    </span>
                  </p>
                )}
                {status === 'error' && (
                  <p className="flex items-center gap-2 rounded-2xl border border-red-400/30 bg-red-400/10 px-5 py-3.5 text-sm text-red-200">
                    <AlertCircle size={17} aria-hidden="true" />
                    Something went wrong sending your message. Please try again, or reach me on LinkedIn.
                  </p>
                )}
                {status === 'unconfigured' && (
                  <p className="flex items-start gap-2 rounded-2xl border border-ice/30 bg-ice/10 px-5 py-3.5 text-sm leading-relaxed text-ice">
                    <Mail size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
                    <span>
                      This form isn&apos;t fully connected just yet — LinkedIn above is the fastest way to
                      reach me right now, and your message there will land for sure.
                    </span>
                  </p>
                )}
              </div>

              <motion.button
                type="submit"
                disabled={status === 'sending'}
                whileTap={{ scale: 0.97 }}
                className="group mt-7 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-acc to-ice px-8 py-4 text-xs font-bold tracking-[0.2em] text-[#0b0618] shadow-[0_0_36px_rgba(152,117,255,0.3)] transition-shadow hover:shadow-[0_0_52px_rgba(104,216,255,0.4)] disabled:cursor-wait disabled:opacity-70 sm:w-auto"
              >
                {status === 'sending' ? (
                  <>
                    <Loader2 size={16} className="animate-spin" aria-hidden="true" /> SENDING…
                  </>
                ) : (
                  <>
                    SEND MESSAGE
                    <Send size={15} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </>
                )}
              </motion.button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
