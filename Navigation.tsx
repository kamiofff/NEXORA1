import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { navLinks } from '@/data/content';

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = ['about', 'skills', 'projects', 'experience', 'contact'];
      let current = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 120) current = id;
      }
      setActive(current);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNav = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-[90] transition-all duration-500 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <nav
            className={`flex items-center justify-between rounded-2xl px-4 py-3 transition-all duration-500 sm:px-6 ${
              scrolled ? 'glass-strong shadow-2xl shadow-black/40' : 'bg-transparent'
            }`}
          >
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2.5"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-accent-400/20 to-signal-400/10 ring-1 ring-white/10">
                <svg width="16" height="16" viewBox="0 0 32 32" fill="none">
                  <path
                    d="M9 22V10l14 12V10"
                    stroke="#22d3ee"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <span className="font-display text-lg font-semibold tracking-tight text-white">
                NEXORA
              </span>
            </a>

            <div className="hidden items-center gap-1 md:flex">
              {navLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNav(link.href)}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                    active === link.href.slice(1)
                      ? 'text-white'
                      : 'text-white/50 hover:text-white'
                  }`}
                >
                  {active === link.href.slice(1) && (
                    <span className="absolute inset-0 rounded-full bg-white/5 ring-1 ring-white/10" />
                  )}
                  <span className="relative">{link.label}</span>
                </button>
              ))}
            </div>

            <div className="hidden md:block">
              <button
                onClick={() => handleNav('#contact')}
                className="rounded-full bg-white px-5 py-2 text-sm font-medium text-ink-950 transition-all duration-300 hover:bg-accent-300 hover:shadow-lg hover:shadow-accent-400/20"
              >
                Let's talk
              </button>
            </div>

            <button
              onClick={() => setOpen(!open)}
              className="flex h-9 w-9 items-center justify-center rounded-lg text-white md:hidden"
              aria-label="Toggle menu"
            >
              {open ? <X size={20} /> : <Menu size={20} />}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile menu */}
      <div
        className={`fixed inset-0 z-[80] md:hidden ${open ? 'pointer-events-none' : 'pointer-events-none'}`}
      >
        <div
          className={`absolute inset-0 bg-ink-950/80 backdrop-blur-xl transition-opacity duration-500 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
          onClick={() => setOpen(false)}
        />
        <div
          className={`absolute right-0 top-0 h-full w-72 max-w-[80vw] glass-strong p-6 pt-24 transition-transform duration-500 ${
            open ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => handleNav(link.href)}
                className="rounded-xl px-4 py-3 text-left text-lg font-medium text-white/70 transition-colors hover:bg-white/5 hover:text-white"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => handleNav('#contact')}
              className="mt-4 rounded-xl bg-white px-4 py-3 text-center text-base font-semibold text-ink-950"
            >
              Let's talk
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
