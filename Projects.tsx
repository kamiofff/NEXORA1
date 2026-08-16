import { useEffect, useState } from 'react';
import { ArrowUpRight, X, Calendar, User, Clock } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { projects, type Project } from '@/data/content';

export function Projects() {
  const [active, setActive] = useState<Project | null>(null);

  useEffect(() => {
    if (active) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [active]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActive(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <section id="projects" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Projects"
            title={
              <>
                Selected <span className="text-accent-gradient">work</span>.
              </>
            }
            description="A few products I've designed and built end-to-end. Tap any project to explore the case study."
          />
        </Reveal>

        <div className="mt-16 grid gap-5 lg:grid-cols-12">
          {projects.map((project, i) => (
            <Reveal
              key={project.id}
              delay={i * 0.08}
              className={
                project.layout === 'wide'
                  ? 'lg:col-span-7'
                  : project.layout === 'tall'
                    ? 'lg:col-span-5 lg:row-span-2'
                    : 'lg:col-span-6'
              }
            >
              <ProjectCard project={project} onOpen={() => setActive(project)} />
            </Reveal>
          ))}
        </div>
      </div>

      {active && <CaseStudyModal project={active} onClose={() => setActive(null)} />}
    </section>
  );
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  const [ref, setRef] = useState<HTMLDivElement | null>(null);

  const handleMove = (e: React.MouseEvent) => {
    const el = ref;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.transform = `perspective(1000px) rotateX(${-y * 3}deg) rotateY(${x * 3}deg)`;
  };

  const reset = () => {
    if (ref) ref.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
  };

  return (
    <div
      ref={setRef}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      onClick={onOpen}
      data-cursor="hover"
      className="group relative h-full min-h-[340px] cursor-none overflow-hidden rounded-3xl border border-white/5 bg-ink-900/40 p-1 transition-[border-color,transform] duration-500 hover:border-white/15 lg:min-h-[420px]"
      style={{ transition: 'transform 0.4s cubic-bezier(0.16,1,0.3,1), border-color 0.4s' }}
    >
      <div className="relative h-full overflow-hidden rounded-[20px]">
        <ProjectVisual project={project} />

        <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8">
          <div className="flex items-center gap-3">
            <span className="font-mono text-xs text-white/40">{project.index}</span>
            <span className="rounded-full bg-white/5 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-white/50 ring-1 ring-white/10">
              {project.category}
            </span>
          </div>
          <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            {project.title}
          </h3>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-white/50">
            {project.description}
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-2">
            {project.tech.slice(0, 3).map((t) => (
              <span
                key={t}
                className="rounded-md bg-white/5 px-2 py-1 font-mono text-[10px] text-white/40 ring-1 ring-white/5"
              >
                {t}
              </span>
            ))}
          </div>

          <button
            className="mt-5 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-white/70 transition-colors hover:text-accent-300"
          >
            View Case Study
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}

function ProjectVisual({ project }: { project: Project }) {
  const color = project.accent;
  return (
    <div className="absolute inset-0 overflow-hidden">
      {/* Base gradient */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 70% 20%, ${color}18, transparent 60%), linear-gradient(135deg, #0a0a0f, #12121b)`,
        }}
      />
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      {/* Abstract shapes per project */}
      {project.id === 'ai-saas' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            <div className="h-40 w-40 rounded-full border border-white/10 animate-spin-slow" />
            <div className="absolute inset-4 rounded-full border border-white/5" />
            <div
              className="absolute inset-8 rounded-full"
              style={{ background: `radial-gradient(circle, ${color}30, transparent 70%)` }}
            />
            <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-lg" style={{ boxShadow: `0 0 20px ${color}` }} />
          </div>
        </div>
      )}
      {project.id === 'ecommerce' && (
        <div className="absolute inset-0 flex items-center justify-center gap-3 p-8">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="h-32 w-20 rounded-xl border border-white/10 bg-white/5 backdrop-blur-sm transition-transform duration-500 group-hover:scale-105"
              style={{ transform: `translateY(${i * 8}px)`, transitionDelay: `${i * 60}ms` }}
            >
              <div className="h-12 rounded-t-xl" style={{ background: `linear-gradient(135deg, ${color}40, transparent)` }} />
              <div className="space-y-1.5 p-2">
                <div className="h-1.5 w-full rounded bg-white/10" />
                <div className="h-1.5 w-2/3 rounded bg-white/10" />
              </div>
            </div>
          ))}
        </div>
      )}
      {project.id === 'crypto-dashboard' && (
        <div className="absolute inset-0 flex items-end justify-center p-6">
          <svg viewBox="0 0 200 100" className="h-32 w-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id={`grad-${project.id}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity="0.4" />
                <stop offset="100%" stopColor={color} stopOpacity="0" />
              </linearGradient>
            </defs>
            <path
              d="M0,70 L20,60 L40,65 L60,40 L80,50 L100,30 L120,45 L140,20 L160,35 L180,15 L200,25 L200,100 L0,100 Z"
              fill={`url(#grad-${project.id})`}
            />
            <path
              d="M0,70 L20,60 L40,65 L60,40 L80,50 L100,30 L120,45 L140,20 L160,35 L180,15 L200,25"
              fill="none"
              stroke={color}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      )}
      {project.id === 'creative-agency' && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex gap-2">
            <div className="h-24 w-6 rounded-full bg-white/5" />
            <div className="h-32 w-6 rounded-full" style={{ background: `linear-gradient(to top, ${color}60, transparent)` }} />
            <div className="h-20 w-6 rounded-full bg-white/5" />
            <div className="h-28 w-6 rounded-full" style={{ background: `linear-gradient(to top, ${color}30, transparent)` }} />
          </div>
        </div>
      )}
    </div>
  );
}

function CaseStudyModal({ project, onClose }: { project: Project; onClose: () => void }) {
  const color = project.accent;

  return (
    <div className="fixed inset-0 z-[150] flex items-start justify-center overflow-y-auto p-4 sm:p-8">
      <div
        className="fixed inset-0 bg-ink-950/80 backdrop-blur-md"
        onClick={onClose}
        style={{ animation: 'fadeIn 0.3s ease-out' }}
      />
      <div
        className="relative my-auto w-full max-w-3xl overflow-hidden rounded-3xl glass-strong shadow-2xl"
        style={{ animation: 'slideUp 0.5s cubic-bezier(0.16,1,0.3,1)' }}
      >
        {/* Header visual */}
        <div className="relative h-44 overflow-hidden sm:h-56">
          <ProjectVisual project={project} />
          <button
            onClick={onClose}
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-ink-950/60 text-white/70 ring-1 ring-white/10 backdrop-blur-md transition-colors hover:bg-ink-950 hover:text-white"
          >
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="max-h-[60vh] overflow-y-auto p-6 sm:p-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-white/40">{project.index}</span>
            <span className="rounded-full bg-white/5 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-white/50 ring-1 ring-white/10">
              {project.category}
            </span>
            <span className="text-xs text-white/30">·</span>
            <span className="text-xs text-white/40">{project.year}</span>
          </div>

          <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {project.title}
          </h3>
          <p className="mt-4 text-base leading-relaxed text-white/55">
            {project.longDescription}
          </p>

          {/* Meta */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { icon: User, label: 'Role', value: project.role },
              { icon: Clock, label: 'Duration', value: project.duration },
              { icon: Calendar, label: 'Year', value: project.year },
            ].map((m) => {
              const Icon = m.icon;
              return (
                <div key={m.label} className="rounded-xl border border-white/5 bg-ink-900/40 p-4">
                  <div className="flex items-center gap-2 text-white/30">
                    <Icon size={14} />
                    <span className="font-mono text-[10px] uppercase tracking-wider">{m.label}</span>
                  </div>
                  <div className="mt-1.5 text-sm font-medium text-white">{m.value}</div>
                </div>
              );
            })}
          </div>

          {/* Highlights */}
          <div className="mt-8">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">Highlights</h4>
            <div className="mt-4 space-y-3">
              {project.highlights.map((h) => (
                <div key={h.label} className="flex gap-3 rounded-xl border border-white/5 bg-ink-900/40 p-4">
                  <div className="mt-0.5 h-2 w-2 shrink-0 rounded-full" style={{ background: color }} />
                  <div>
                    <div className="text-sm font-semibold text-white">{h.label}</div>
                    <div className="mt-0.5 text-sm text-white/45">{h.value}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Metrics */}
          <div className="mt-8">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">Impact</h4>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {project.metrics.map((m) => (
                <div key={m.label} className="rounded-xl border border-white/5 bg-ink-900/40 p-4 text-center">
                  <div className="font-display text-2xl font-semibold tracking-tight text-white">{m.value}</div>
                  <div className="mt-1 text-[11px] uppercase tracking-wider text-white/40">{m.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Tech */}
          <div className="mt-8">
            <h4 className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">Stack</h4>
            <div className="mt-4 flex flex-wrap gap-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-lg bg-white/5 px-3 py-1.5 font-mono text-xs text-white/60 ring-1 ring-white/10"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
