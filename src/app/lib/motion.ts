/** Shared scroll-triggered fade-up preset used across all sections. */
export function fadeUp(delay = 0) {
  return {
    initial:     { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport:    { once: true, margin: '-80px' },
    transition:  { duration: 0.55, delay, ease: 'easeOut' },
  } as const;
}
