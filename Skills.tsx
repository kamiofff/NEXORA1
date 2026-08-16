import { useRef, type MouseEvent } from 'react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { skills } from '@/data/content';
import { techIcons } from '@/components/TechIcons';

const categories = ['Frontend', 'Backend', 'Tools'] as const;

export function Skills() {
  return (
    <section id="skills" className="relative py-28 sm:py-36">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-accent-500/5 blur-[140px]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Skills"
            title={
              <>
                Tools of the <span className="text-accent-gradient">craft</span>.
              </>
            }
            description="A focused stack I reach for daily — chosen for performance, developer experience, and longevity."
          />
        </Reveal>

        <div className="mt-16 space-y-12">
          {categories.map((cat) => (
            <Reveal key={cat} delay={0.05}>
              <div>
                <div className="mb-5 flex items-center gap-3">
                  <span className="font-mono text-xs uppercase tracking-[0.25em] text-white/30">
                    {cat}
                  </span>
                  <span className="h-px flex-1 bg-white/5" />
                </div>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                  {skills
                    .filter((s) => s.category === cat)
                    .map((skill) => (
                      <SkillCard key={skill.name} name={skill.name} iconKey={skill.icon} />
                    ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function SkillCard({ name, iconKey }: { name: string; iconKey: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const Icon = techIcons[iconKey];

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.transform = `perspective(600px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateZ(0)`;
    el.style.setProperty('--mx', `${(e.clientX - rect.left) / rect.width * 100}%`);
    el.style.setProperty('--my', `${(e.clientY - rect.top) / rect.height * 100}%`);
  };

  const reset = () => {
    if (ref.current) {
      ref.current.style.transform = 'perspective(600px) rotateX(0) rotateY(0)';
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      data-cursor="hover"
      className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-white/5 bg-ink-900/40 p-5 transition-colors duration-300 hover:border-accent-400/20"
      style={{
        transition: 'transform 0.3s cubic-bezier(0.16,1,0.3,1), border-color 0.3s, background-color 0.3s',
      }}
    >
      <div
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background:
            'radial-gradient(180px circle at var(--mx,50%) var(--my,50%), rgba(34,211,238,0.12), transparent 70%)',
        }}
      />
      <div className="relative flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-accent-400/10 group-hover:ring-accent-400/30">
        {Icon && <Icon className="h-6 w-6 text-white/70 transition-colors duration-300 group-hover:text-accent-300" />}
      </div>
      <div className="relative">
        <div className="text-sm font-semibold text-white">{name}</div>
        <div className="mt-0.5 font-mono text-[10px] uppercase tracking-wider text-white/30">
          {name.toLowerCase().replace(/\s/g, '')}
        </div>
      </div>
    </div>
  );
}
