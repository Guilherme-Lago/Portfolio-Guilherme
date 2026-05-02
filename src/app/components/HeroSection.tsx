import { Github, PlayCircle, BarChart3, Code2, Target } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from './Button';

const PILLARS = [
  { Icon: BarChart3, label: 'Análise de dados para tomada de decisão' },
  { Icon: Code2,     label: 'Arquitetura backend escalável' },
  { Icon: Target,    label: 'Soluções com impacto real' },
] as const;

export function HeroSection() {
  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section className="relative container mx-auto px-6 py-24 md:py-40 overflow-hidden">

      {/* ── Dot grid background — fades out downward ── */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.055) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage:
            'radial-gradient(ellipse 85% 65% at 50% 0%, black 30%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 85% 65% at 50% 0%, black 30%, transparent 100%)',
        }}
      />

      {/* ── Central bloom ── */}
      <div
        aria-hidden="true"
        className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[520px] h-[520px] bg-blue-600/15 blur-[150px] rounded-full pointer-events-none"
      />

      <div className="relative max-w-4xl mx-auto text-center">

        {/* ── Availability badge ── */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border border-emerald-500/20 bg-emerald-500/8 mb-10 cursor-default select-none"
        >
          {/* ping dot */}
          <span className="relative flex h-2 w-2 flex-shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-emerald-400 text-xs font-medium tracking-wide">
            Disponível para novos projetos
          </span>
        </motion.div>

        {/* ── Heading with animated gradient ── */}
        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="text-5xl md:text-7xl mb-7 bg-clip-text text-transparent leading-tight font-semibold"
          style={{
            backgroundImage:
              'linear-gradient(90deg, #ffffff 0%, #dbeafe 20%, #93c5fd 40%, #60a5fa 50%, #93c5fd 60%, #dbeafe 80%, #ffffff 100%)',
            backgroundSize: '300% auto',
            animation: 'gradient-shift 8s ease infinite',
          }}
        >
          Construo sistemas inteligentes que transformam dados em decisões estratégicas
        </motion.h1>

        {/* ── Subtitle ── */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18, ease: 'easeOut' }}
          className="text-lg md:text-xl text-white/60 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Building data-driven platforms that reduce uncertainty in critical decision-making
        </motion.p>

        {/* ── CTAs ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.34, ease: 'easeOut' }}
          className="flex flex-wrap gap-3 justify-center mb-20"
        >
          <Button variant="primary" onClick={() => scrollTo('projects')}>
            Ver Projetos
          </Button>
          <Button variant="demo" onClick={() => scrollTo('showcase')}>
            <PlayCircle className="w-4 h-4" />
            Ver Demo
          </Button>
          <Button variant="secondary" href="https://github.com/Guilherme-Lago">
            <Github className="w-4 h-4" />
            GitHub
          </Button>
          <Button variant="outline" onClick={() => scrollTo('contact')}>
            Contato
          </Button>
        </motion.div>

        {/* ── Feature pillars card ── */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
          className="relative"
        >
          {/* outer bloom */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-blue-600/10 blur-2xl"
          />

          {/* card */}
          <div className="relative bg-gradient-to-br from-white/[0.06] to-white/[0.01] border border-white/12 rounded-2xl p-10 backdrop-blur-sm shadow-2xl overflow-hidden">
            {/* shimmer line at top */}
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-px overflow-hidden"
            >
              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/50 to-transparent"
                style={{ animation: 'slide-x 4s ease-in-out infinite' }}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {PILLARS.map(({ Icon, label }, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="group flex flex-col items-center cursor-default"
                >
                  <div className="w-14 h-14 rounded-2xl bg-blue-600/15 border border-blue-500/20 flex items-center justify-center mb-4 group-hover:bg-blue-600/28 group-hover:border-blue-400/35 transition-all duration-300 group-hover:shadow-lg group-hover:shadow-blue-600/20">
                    <Icon className="w-6 h-6 text-blue-400 group-hover:text-blue-300 transition-colors" />
                  </div>
                  <p className="text-sm text-white/55 group-hover:text-white/80 transition-colors text-center leading-snug">
                    {label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
