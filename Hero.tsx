import { ArrowUpRight, ArrowDown } from 'lucide-react';
import { MagneticButton } from '@/components/MagneticButton';
import { ParticleField } from '@/components/ParticleField';

export function Hero() {
  const scrollToProjects = () => {
    document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0 grid-bg opacity-60" />
      <div className="absolute inset-0">
        <ParticleField />
      </div>
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[600px] w-[600px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-500/10 blur-[120px]" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-64 w-full bg-gradient-to-t from-ink-950 to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-32 sm:px-8">
        <div className="flex flex-col gap-8">
          {/* Eyebrow */}
          <div
            className="flex items-center gap-3 animate-slide-up"
            style={{ animationDelay: '0.2s', opacity: 0 }}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-400" />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.3em] text-white/40">
              Available for work · 2026
            </span>
          </div>

          {/* Headline */}
          <h1
            className="font-display text-[clamp(2.75rem,9vw,8rem)] font-semibold leading-[0.92] tracking-ultra-tight text-white animate-slide-up"
            style={{ animationDelay: '0.35s', opacity: 0 }}
          >
            Crafting
            <br />
            <span className="text-accent-gradient">Digital</span> Experiences.
          </h1>

          {/* Subtitle */}
          <p
            className="max-w-xl text-base leading-relaxed text-white/50 sm:text-lg animate-slide-up"
            style={{ animationDelay: '0.5s', opacity: 0 }}
          >
            Web developer focused on building fast, interactive and visually
            exceptional digital products.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-wrap items-center gap-4 animate-slide-up"
            style={{ animationDelay: '0.65s', opacity: 0 }}
          >
            <MagneticButton onClick={scrollToProjects} variant="primary">
              View Projects
              <ArrowUpRight size={18} strokeWidth={2} />
            </MagneticButton>
            <MagneticButton onClick={scrollToContact} variant="outline">
              Let's Work Together
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <button
        onClick={scrollToProjects}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-white/30 transition-colors hover:text-white/60 sm:flex"
        style={{ animation: 'fadeIn 1s ease-out 1s forwards', opacity: 0 }}
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em]">Scroll</span>
        <ArrowDown size={16} className="animate-bounce" />
      </button>
    </section>
  );
}
