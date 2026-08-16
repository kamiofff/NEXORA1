import { useRef, useState, type ReactNode, type MouseEvent } from 'react';

type Props = {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'ghost' | 'outline';
  className?: string;
  href?: string;
  strength?: number;
};

export function MagneticButton({
  children,
  onClick,
  variant = 'primary',
  className = '',
  href,
  strength = 0.35,
}: Props) {
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    setOffset({ x: x * strength, y: y * strength });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const base =
    'group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium tracking-tight transition-colors duration-300 will-change-transform';
  const variants = {
    primary: 'bg-white text-ink-950 hover:bg-accent-300',
    ghost: 'text-white/70 hover:text-white',
    outline:
      'border border-white/15 text-white hover:border-accent-300/50 hover:text-accent-200',
  };

  const content = (
    <span className="relative z-10 flex items-center gap-2">{children}</span>
  );

  const inner = (
    <button
      ref={ref}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={`${base} ${variants[variant]} ${className}`}
    >
      {variant === 'primary' && (
        <span className="absolute inset-0 rounded-full bg-accent-300/30 blur-xl opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      )}
      {content}
    </button>
  );

  if (href) {
    return (
      <a href={href} className="inline-block">
        {inner}
      </a>
    );
  }
  return inner;
}
