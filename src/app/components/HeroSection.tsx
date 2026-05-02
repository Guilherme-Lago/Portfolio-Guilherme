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
    <section className="relative container mx-auto px-6 py-24 md:py-40">
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[480px] h-[480px] bg-blue-600/15 blur-[140px] rounded-full pointer-events-none" />

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="text-5xl md:text-7xl mb-7 bg-gradient-to-r from-white via-blue-100 to-blue-400 bg-clip-text text-transparent leading-tight"
        >
          Construo sistemas inteligentes que transformam dados em decisões estratégicas
        </motion.h1>

        {/* Subtitle — value proposition */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.18, ease: 'easeOut' }}
          className="text-lg md:text-xl text-white/65 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Building data-driven platforms that reduce uncertainty in critical decision-making
        </motion.p>

        {/* CTAs */}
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

        {/* Feature pillars card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
          className="relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-purple-600/10 to-blue-600/10 blur-2xl" />
          <div className="relative bg-gradient-to-br from-white/5 to-white/0 border border-white/15 rounded-2xl p-10 backdrop-blur-sm shadow-2xl">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {PILLARS.map(({ Icon, label }, i) => (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="group flex flex-col items-center cursor-default"
                >
                  <div className="w-14 h-14 rounded-2xl bg-blue-600/15 border border-blue-500/20 flex items-center justify-center mb-4 group-hover:bg-blue-600/25 transition-colors">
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
