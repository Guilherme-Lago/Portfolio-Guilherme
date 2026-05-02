import { useEffect, useRef } from 'react';

/**
 * Radial spotlight that follows the cursor.
 * Uses CSS custom properties directly on the DOM node — no React state,
 * no re-renders, smooth at 60 fps.
 */
export function CursorGlow() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (!ref.current) return;
      ref.current.style.setProperty('--cx', `${e.clientX}px`);
      ref.current.style.setProperty('--cy', `${e.clientY}px`);
    };
    window.addEventListener('mousemove', move, { passive: true });
    return () => window.removeEventListener('mousemove', move);
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[60]"
      style={{
        /* starts off-screen until first mousemove */
        background:
          'radial-gradient(650px circle at var(--cx, -999px) var(--cy, -999px), rgba(59,130,246,0.08), transparent 65%)',
      }}
    />
  );
}
