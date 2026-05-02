import { TrendingUp, Users, Target, BarChart3 } from 'lucide-react';
import { motion } from 'motion/react';
import { Badge } from './Badge';
import { fadeUp } from '../lib/motion';
import imagePrimary   from '../../imports/image-1.png';
import imageSecondary from '../../imports/image.png';
import imageTertiary  from '../../imports/image-3.png';

const FEATURES = [
  { Icon: TrendingUp, text: 'Modelo próprio de avaliação para geração de Overall inteligente' },
  { Icon: Users,      text: 'Comparação avançada entre jogadores baseada em múltiplos dados' },
  { Icon: Target,     text: 'Análise de compatibilidade tática para decisões estratégicas' },
  { Icon: BarChart3,  text: 'Relatórios executivos para suporte à contratação' },
] as const;

const STACK = ['Node.js', 'Prisma', 'PostgreSQL', 'APIs Externas', 'TypeScript'];

export function MainProjectSection() {
  return (
    <section id="projects" className="container mx-auto px-6 py-24">
      <div className="max-w-7xl mx-auto">

        {/* Section label */}
        <motion.div {...fadeUp()} className="mb-10">
          <span className="text-blue-400 uppercase tracking-widest text-xs font-semibold">
            Projeto em Destaque
          </span>
          <div className="mt-3 w-12 h-px bg-blue-500/50" />
        </motion.div>

        {/* ── Gradient border wrapper ── */}
        <motion.div {...fadeUp(0.1)} className="relative p-px rounded-3xl shadow-2xl shadow-blue-950/25">

          {/* the gradient border layer */}
          <div
            aria-hidden="true"
            className="absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/45 via-purple-500/12 to-white/8"
          />

          {/* card body — sits 1px inside the gradient */}
          <div className="relative rounded-3xl overflow-hidden bg-[#040407]">

            {/* ── Shimmer sweep at top edge ── */}
            <div
              aria-hidden="true"
              className="absolute top-0 inset-x-0 h-px z-10 overflow-hidden"
            >
              <div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/70 to-transparent"
                style={{ animation: 'slide-x 3.5s ease-in-out infinite' }}
              />
            </div>

            <div className="grid lg:grid-cols-2 min-h-[680px]">

              {/* ── Left — Content ── */}
              <div className="flex flex-col justify-between p-10 md:p-14 border-b lg:border-b-0 lg:border-r border-white/8">
                <div>
                  {/* Live badge */}
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-blue-600/15 border border-blue-500/30 rounded-full mb-8">
                    <div className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
                    <span className="text-blue-300 text-xs font-medium tracking-wide">
                      Plataforma real em construção
                    </span>
                  </div>

                  <h2 className="text-3xl md:text-4xl xl:text-[2.6rem] mb-10 leading-tight text-white font-medium">
                    Plataforma de Análise e Scouting de Jogadores de Futebol
                  </h2>

                  {/* Problem / Solution */}
                  <div className="space-y-3 mb-10">
                    <div className="rounded-xl border border-white/8 bg-white/[0.03] p-5">
                      <p className="text-blue-400 text-[10px] uppercase tracking-widest font-semibold mb-1.5">
                        Problema
                      </p>
                      <p className="text-white/65 leading-relaxed text-sm">
                        Clubes tomam decisões com base limitada em dados, sem visão estratégica
                        completa sobre performance e fit tático.
                      </p>
                    </div>
                    <div className="rounded-xl border border-blue-500/20 bg-blue-600/5 p-5">
                      <p className="text-blue-400 text-[10px] uppercase tracking-widest font-semibold mb-1.5">
                        Solução
                      </p>
                      <p className="text-white/65 leading-relaxed text-sm">
                        Plataforma que utiliza múltiplos fatores para gerar análises inteligentes e
                        suportar decisões estratégicas baseadas em dados.
                      </p>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="mb-10">
                    <p className="text-white/35 text-[10px] uppercase tracking-widest font-medium mb-4">
                      Features principais
                    </p>
                    <ul className="space-y-3">
                      {FEATURES.map(({ Icon, text }, i) => (
                        <li key={i} className="flex items-start gap-3 text-white/65 text-sm">
                          <div className="mt-0.5 flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-lg bg-blue-600/15 border border-blue-500/20">
                            <Icon className="w-3.5 h-3.5 text-blue-400" />
                          </div>
                          <span className="leading-snug pt-0.5">{text}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Stack */}
                <div className="pt-6 border-t border-white/8">
                  <p className="text-white/30 text-[10px] uppercase tracking-widest mb-3">Stack</p>
                  <div className="flex flex-wrap gap-2">
                    {STACK.map((tech) => (
                      <Badge key={tech}>{tech}</Badge>
                    ))}
                  </div>
                </div>
              </div>

              {/* ── Right — Visual Showcase ── */}
              <div id="showcase" className="flex flex-col gap-6 p-10 md:p-14 bg-white/[0.01]">

                {/* Primary image */}
                <motion.figure
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  className="group relative"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -inset-4 bg-blue-600/12 blur-3xl rounded-full opacity-50 group-hover:opacity-90 transition-opacity duration-500 pointer-events-none"
                  />
                  <motion.div
                    whileHover={{ scale: 1.03, y: -3 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="relative rounded-2xl overflow-hidden border border-white/10 bg-white/[0.02] shadow-2xl shadow-blue-950/40 group-hover:border-blue-500/30 group-hover:shadow-blue-600/20 transition-[border-color,box-shadow] duration-400"
                  >
                    <img
                      src={imagePrimary}
                      alt="Comparação multidimensional de jogadores com radar chart"
                      className="w-full h-auto block"
                    />
                  </motion.div>
                  <figcaption className="mt-3 space-y-0.5">
                    <p className="text-white/80 text-sm font-medium">
                      Comparação multidimensional de jogadores
                    </p>
                    <p className="text-white/40 text-xs">
                      Análise baseada em múltiplos atributos de performance
                    </p>
                  </figcaption>
                </motion.figure>

                {/* Secondary grid */}
                <div className="grid grid-cols-2 gap-5">
                  {[
                    {
                      src: imageSecondary,
                      alt: 'Player Profile com Target Now',
                      title: 'Análise de decisão com recomendação automática',
                      delay: 0.25,
                    },
                    {
                      src: imageTertiary,
                      alt: 'Ranking Inteligente de jogadores',
                      title: 'Identificação de talentos baseada em dados',
                      delay: 0.35,
                    },
                  ].map(({ src, alt, title, delay }) => (
                    <motion.figure
                      key={alt}
                      initial={{ opacity: 0, y: 16 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.55, delay }}
                      className="group relative"
                    >
                      <motion.div
                        whileHover={{ scale: 1.03, y: -3 }}
                        transition={{ duration: 0.3, ease: 'easeOut' }}
                        className="relative rounded-xl overflow-hidden border border-white/10 bg-white/[0.02] shadow-xl shadow-black/40 group-hover:border-blue-500/30 group-hover:shadow-blue-600/20 transition-[border-color,box-shadow] duration-300"
                      >
                        <img src={src} alt={alt} className="w-full h-auto block" />
                      </motion.div>
                      <figcaption className="mt-2.5 text-white/50 text-xs leading-snug">
                        {title}
                      </figcaption>
                    </motion.figure>
                  ))}
                </div>

              </div>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
