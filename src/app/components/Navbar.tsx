import { useState, useEffect } from 'react';
import { Github } from 'lucide-react';
import { motion } from 'motion/react';

const NAV_LINKS = [
  { id: 'projects',     label: 'Projeto' },
  { id: 'how-it-works', label: 'Processo' },
  { id: 'security',     label: 'Segurança' },
  { id: 'stack',        label: 'Stack' },
  { id: 'contact',      label: 'Contato' },
] as const;

type SectionId = (typeof NAV_LINKS)[number]['id'];

export function Navbar() {
  const [scrolled, setScrolled]   = useState(false);
  const [active, setActive]       = useState<SectionId | ''>('');

  /* ── scroll-aware background ── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── active section via IntersectionObserver ── */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id as SectionId);
      },
      { rootMargin: '-20% 0px -70% 0px' },
    );

    NAV_LINKS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
      className={[
        'fixed top-0 left-0 right-0 z-50 h-16 transition-all duration-300',
        scrolled
          ? 'bg-black/85 backdrop-blur-xl border-b border-white/8 shadow-2xl shadow-black/30'
          : 'bg-transparent',
      ].join(' ')}
    >
      <div className="container mx-auto px-6 h-full flex items-center justify-between gap-4">

        {/* ── Logo ── */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center gap-2.5 group flex-shrink-0"
          aria-label="Voltar ao topo"
        >
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center text-white text-xs font-bold shadow-lg shadow-blue-900/40 group-hover:bg-blue-500 transition-colors duration-200">
            GL
          </div>
          <span className="hidden sm:block text-white/80 font-medium text-sm group-hover:text-white transition-colors">
            Guilherme Lago
          </span>
        </button>

        {/* ── Nav links (desktop) ── */}
        <nav className="hidden md:flex items-center gap-0.5" aria-label="Navegação principal">
          {NAV_LINKS.map(({ id, label }) => (
            <button
              key={id}
              onClick={() => scrollTo(id)}
              className={[
                'relative px-3.5 py-1.5 rounded-lg text-sm transition-colors duration-200',
                active === id ? 'text-white' : 'text-white/45 hover:text-white/80',
              ].join(' ')}
            >
              {/* animated pill shared across active items */}
              {active === id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-lg bg-white/8"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
                />
              )}
              <span className="relative">{label}</span>
            </button>
          ))}
        </nav>

        {/* ── GitHub CTA ── */}
        <a
          href="https://github.com/Guilherme-Lago"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Abrir GitHub"
          className="flex-shrink-0 flex items-center gap-2 px-3.5 py-2 rounded-lg border border-white/12 text-white/55 text-sm hover:border-blue-500/40 hover:text-white hover:bg-blue-600/10 transition-all duration-200"
        >
          <Github className="w-3.5 h-3.5" />
          <span className="hidden sm:block">GitHub</span>
        </a>
      </div>
    </motion.header>
  );
}
