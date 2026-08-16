import { useState, type FormEvent } from 'react';
import { Mail, Github, Linkedin, Send, Check, AlertCircle, ArrowUpRight } from 'lucide-react';
import { Reveal } from '@/components/Reveal';
import { socials } from '@/data/content';

type Status = 'idle' | 'sending' | 'success' | 'error';
type Errors = { name?: string; email?: string; message?: string };

const socialIcons: Record<string, typeof Mail> = {
  mail: Mail,
  github: Github,
  linkedin: Linkedin,
  telegram: Send,
};

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>('idle');

  const validate = (): boolean => {
    const next: Errors = {};
    if (!form.name.trim()) next.name = 'Please enter your name';
    if (!form.email.trim()) {
      next.email = 'Please enter your email';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'Please enter a valid email address';
    }
    if (!form.message.trim()) {
      next.message = 'Please enter a message';
    } else if (form.message.trim().length < 10) {
      next.message = 'Message should be at least 10 characters';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setStatus('sending');
    // Simulated send — this is a portfolio demo
    await new Promise((r) => setTimeout(r, 1200));
    setStatus('success');
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setStatus('idle'), 4000);
  };

  return (
    <section id="contact" className="relative py-28 sm:py-36">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-500/8 blur-[150px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left: CTA + socials */}
          <div>
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-accent-400/60" />
                <span className="font-mono text-xs uppercase tracking-[0.25em] text-accent-300/80">
                  Contact
                </span>
              </div>
              <h2 className="mt-5 font-display text-4xl font-semibold leading-[1.05] tracking-tighter-2 text-white sm:text-5xl md:text-6xl">
                Have an idea?
                <br />
                Let's <span className="text-accent-gradient">build it</span>.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-white/50">
                I'm currently available for new projects. Whether it's a full
                product, a landing page, or an interactive experience — let's
                talk.
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {socials.map((s) => {
                  const Icon = socialIcons[s.icon] ?? Mail;
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target={s.href.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="group flex flex-col items-center gap-2 rounded-2xl border border-white/5 bg-ink-900/40 p-4 transition-all duration-300 hover:border-accent-400/20 hover:bg-ink-800/50"
                    >
                      <Icon size={20} className="text-white/60 transition-colors group-hover:text-accent-300" strokeWidth={1.75} />
                      <span className="text-xs font-medium text-white/50 group-hover:text-white">
                        {s.label}
                      </span>
                    </a>
                  );
                })}
              </div>
            </Reveal>
          </div>

          {/* Right: form */}
          <Reveal delay={0.15}>
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl glass-strong p-6 shadow-2xl shadow-black/40 sm:p-8"
              noValidate
            >
              <div className="space-y-5">
                <Field
                  label="Name"
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                  error={errors.name}
                  placeholder="Your name"
                />
                <Field
                  label="Email"
                  type="email"
                  value={form.email}
                  onChange={(v) => setForm({ ...form, email: v })}
                  error={errors.email}
                  placeholder="you@example.com"
                />
                <div>
                  <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/40">
                    Message
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="Tell me about your project..."
                    rows={4}
                    className={`w-full resize-none rounded-xl border bg-ink-950/60 px-4 py-3 text-sm text-white placeholder-white/25 transition-colors focus:outline-none focus:ring-1 ${
                      errors.message
                        ? 'border-red-400/40 focus:ring-red-400/40'
                        : 'border-white/10 focus:border-accent-400/40 focus:ring-accent-400/40'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
                      <AlertCircle size={12} /> {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-ink-950 transition-all duration-300 hover:bg-accent-300 disabled:opacity-70"
                >
                  {status === 'sending' && (
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-ink-950/30 border-t-ink-950" />
                  )}
                  {status === 'success' && <Check size={18} />}
                  {status === 'idle' && <Send size={16} className="transition-transform group-hover:translate-x-0.5" />}
                  {status === 'sending' ? 'Sending...' : status === 'success' ? 'Message sent' : 'Send Message'}
                </button>

                {status === 'success' && (
                  <div className="flex items-center gap-2 rounded-xl border border-signal-500/20 bg-signal-500/5 px-4 py-3 text-sm text-signal-400">
                    <Check size={16} />
                    Thanks — I'll get back to you within 24 hours.
                  </div>
                )}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  placeholder,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-2 block font-mono text-xs uppercase tracking-wider text-white/40">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full rounded-xl border bg-ink-950/60 px-4 py-3 text-sm text-white placeholder-white/25 transition-colors focus:outline-none focus:ring-1 ${
          error
            ? 'border-red-400/40 focus:ring-red-400/40'
            : 'border-white/10 focus:border-accent-400/40 focus:ring-accent-400/40'
        }`}
      />
      {error && (
        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-400">
          <AlertCircle size={12} /> {error}
        </p>
      )}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col items-center justify-between gap-6 sm:flex-row">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-accent-400/20 to-signal-400/10 ring-1 ring-white/10">
              <svg width="14" height="14" viewBox="0 0 32 32" fill="none">
                <path
                  d="M9 22V10l14 12V10"
                  stroke="#22d3ee"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
            <span className="font-display text-base font-semibold tracking-tight text-white">
              NEXORA
            </span>
          </a>

          <p className="text-xs text-white/30">© 2026 NEXORA. All rights reserved.</p>

          <div className="flex items-center gap-1">
            {socials.map((s) => {
              const Icon = socialIcons[s.icon] ?? Mail;
              return (
                <a
                  key={s.label}
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-white/40 transition-colors hover:bg-white/5 hover:text-accent-300"
                >
                  <Icon size={16} strokeWidth={1.75} />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}
