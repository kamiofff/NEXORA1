import { SectionHeading } from '@/components/SectionHeading';
import { Reveal } from '@/components/Reveal';
import { experience } from '@/data/content';

export function Experience() {
  return (
    <section id="experience" className="relative py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title={
              <>
                The <span className="text-accent-gradient">journey</span> so far.
              </>
            }
            description="Milestones that shaped how I build for the web."
          />
        </Reveal>

        <div className="mt-16 lg:mt-20">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 top-0 h-full w-px bg-gradient-to-b from-accent-400/40 via-white/10 to-transparent lg:left-1/2" />

            <div className="space-y-12 lg:space-y-0">
              {experience.map((item, i) => (
                <Reveal key={item.period} delay={i * 0.1}>
                  <div
                    className={`relative flex flex-col gap-4 pb-12 lg:flex-row lg:items-center lg:pb-16 ${
                      i % 2 === 0 ? 'lg:flex-row-reverse' : ''
                    }`}
                  >
                    {/* Node */}
                    <div className="absolute left-4 top-1.5 -translate-x-1/2 lg:left-1/2">
                      <span className="relative flex h-3 w-3">
                        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400/40" />
                        <span className="relative inline-flex h-3 w-3 rounded-full bg-accent-400 ring-4 ring-ink-950" />
                      </span>
                    </div>

                    {/* Spacer for desktop alternating layout */}
                    <div className="hidden lg:block lg:w-1/2" />

                    {/* Card */}
                    <div className="ml-10 lg:ml-0 lg:w-1/2 lg:px-10">
                      <div className="group rounded-2xl border border-white/5 bg-ink-900/40 p-6 transition-all duration-500 hover:border-accent-400/20 hover:bg-ink-800/50 sm:p-7">
                        <span className="font-mono text-xs uppercase tracking-[0.2em] text-accent-300/70">
                          {item.period}
                        </span>
                        <h3 className="mt-3 text-xl font-semibold text-white">
                          {item.title}
                        </h3>
                        <div className="mt-1 text-sm font-medium text-white/40">
                          {item.org}
                        </div>
                        <p className="mt-4 text-sm leading-relaxed text-white/50">
                          {item.description}
                        </p>
                        <div className="mt-5 flex flex-wrap gap-2">
                          {item.tags.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-md bg-white/5 px-2 py-1 font-mono text-[10px] text-white/40 ring-1 ring-white/5"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
