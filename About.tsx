import { Code2, Server, Palette, Gauge, Smartphone, Sparkles } from 'lucide-react';
import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { AnimatedCounter } from '@/components/AnimatedCounter';
import { stats } from '@/data/content';

const focusAreas = [
  { icon: Code2, label: 'Frontend Development', desc: 'Component architecture, design systems, state management.' },
  { icon: Server, label: 'Backend Development', desc: 'APIs, realtime channels, data modeling, edge functions.' },
  { icon: Palette, label: 'Modern UI/UX', desc: 'Interface design with a focus on clarity and motion.' },
  { icon: Gauge, label: 'Performance', desc: 'Core Web Vitals, bundle budgets, render optimization.' },
  { icon: Smartphone, label: 'Responsive Design', desc: 'Fluid layouts from mobile to ultra-wide displays.' },
  { icon: Sparkles, label: 'Interactive Experiences', desc: 'Canvas, physics, and scroll-driven storytelling.' },
];

export function About() {
  return (
    <section id="about" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Left: heading + description */}
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading
                eyebrow="About"
                title={
                  <>
                    I build for the web
                    <br />
                    with <span className="text-accent-gradient">precision</span>.
                  </>
                }
              />
            </Reveal>
            <Reveal delay={0.1}>
              <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-white/55">
                <p>
                  I'm a web developer who treats the browser as a first-class
                  platform. My work spans the full stack — from realtime
                  backends to pixel-perfect interfaces — with a constant focus
                  on speed, clarity, and craft.
                </p>
                <p className="text-white/40">
                  I care about the details users feel but never notice: a
                  transition that lands at the right frame, a layout that
                  holds at every breakpoint, a page that loads before it's
                  asked for.
                </p>
              </div>
            </Reveal>
          </div>

          {/* Right: stats */}
          <div className="lg:col-span-5">
            <Reveal delay={0.15}>
              <div className="grid grid-cols-3 gap-px overflow-hidden rounded-2xl glass">
                {stats.map((stat) => (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center gap-2 bg-ink-900/40 px-4 py-8 text-center"
                  >
                    <div className="font-display text-4xl font-semibold tracking-tighter-2 text-white sm:text-5xl">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    </div>
                    <div className="text-xs font-medium uppercase tracking-wider text-white/40">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Focus areas */}
        <div className="mt-20 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area, i) => {
            const Icon = area.icon;
            return (
              <Reveal key={area.label} delay={i * 0.06}>
                <div
                  className="group relative h-full overflow-hidden rounded-2xl border border-white/5 bg-ink-900/40 p-6 transition-all duration-500 hover:border-accent-400/20 hover:bg-ink-800/60"
                >
                  <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-accent-400/0 blur-2xl transition-all duration-500 group-hover:bg-accent-400/10" />
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-white/5 ring-1 ring-white/10 transition-colors duration-300 group-hover:bg-accent-400/10 group-hover:ring-accent-400/30">
                    <Icon size={20} className="text-white/70 transition-colors group-hover:text-accent-300" strokeWidth={1.75} />
                  </div>
                  <h3 className="mb-1.5 text-base font-semibold text-white">
                    {area.label}
                  </h3>
                  <p className="text-sm leading-relaxed text-white/45">
                    {area.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
