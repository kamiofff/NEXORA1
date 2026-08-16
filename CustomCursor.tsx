import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const [variant, setVariant] = useState<'default' | 'hover' | 'text'>('default');
  const [hidden, setHidden] = useState(true);

  useEffect(() => {
    if (window.matchMedia('(max-width: 1024px)').matches) return;

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setHidden(false);
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${mouseX - 4}px, ${mouseY - 4}px, 0)`;
      }
      const target = e.target as HTMLElement;
      if (target.closest('a, button, [data-cursor="hover"]')) {
        setVariant('hover');
      } else if (target.closest('input, textarea, [data-cursor="text"]')) {
        setVariant('text');
      } else {
        setVariant('default');
      }
    };

    const onLeave = () => setHidden(true);

    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX - 18}px, ${ringY - 18}px, 0)`;
      }
      raf = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseleave', onLeave);
    raf = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (typeof window !== 'undefined' && window.matchMedia('(max-width: 1024px)').matches) {
    return null;
  }

  return (
    <>
      <div
        ref={cursorRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden lg:block"
        style={{ opacity: hidden ? 0 : 1, transition: 'opacity 0.3s' }}
      >
        <div
          className="rounded-full bg-accent-400"
          style={{
            width: variant === 'hover' ? 10 : 8,
            height: variant === 'hover' ? 10 : 8,
            transition: 'width 0.2s, height 0.2s',
          }}
        />
      </div>
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden lg:block"
        style={{ opacity: hidden ? 0 : 0.6, transition: 'opacity 0.3s' }}
      >
        <div
          className="rounded-full border border-accent-300/50"
          style={{
            width: variant === 'hover' ? 56 : 36,
            height: variant === 'hover' ? 56 : 36,
            transition: 'width 0.25s cubic-bezier(0.16,1,0.3,1), height 0.25s cubic-bezier(0.16,1,0.3,1), border-color 0.2s',
            borderColor: variant === 'hover' ? 'rgba(34,211,238,0.7)' : 'rgba(103,232,249,0.4)',
          }}
        />
      </div>
    </>
  );
}
