import { Download, Settings, Zap, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import type { LucideIcon } from 'lucide-react';
import { fadeUp } from '../lib/motion';

interface Step {
  icon: LucideIcon;
  title: string;
  description: string;
}

const STEPS: Step[] = [
  {
    icon: Download,
    title: 'Ingestão de Dados',
    description: 'Integração com APIs externas para extração de estatísticas, performance e histórico de jogadores em tempo real.',
  },
  {
    icon: Settings,
    title: 'Processamento & Normalização',
    description: 'Tratamento, limpeza e padronização para garantir consistência e qualidade nas análises subsequentes.',
  },
  {
    icon: Zap,
    title: 'Cálculo de Métricas',
    description: 'Algoritmos próprios calculam Overall, potencial, consistência e fit tático com base em múltiplos fatores.',
  },
  {
    icon: FileText,
    title: 'Geração de Insights',
    description: 'Relatórios executivos com análises comparativas e recomendações estratégicas para tomada de decisão.',
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="container mx-auto px-6 py-24">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div {...fadeUp()} className="text-center mb-14">
          <span className="text-blue-400 uppercase tracking-widest text-xs font-semibold">
            Arquitetura do sistema
          </span>
          <h2 className="text-4xl mt-4 mb-4 font-medium">Como funciona a plataforma</h2>
          <p className="text-white/55 text-lg max-w-xl mx-auto leading-relaxed">
            De dados brutos a insights estratégicos em quatro etapas
          </p>
        </motion.div>

        {/* Steps — contained in a card */}
        <motion.div
          {...fadeUp(0.1)}
          className="relative bg-gradient-to-br from-white/[0.03] to-transparent border border-white/8 rounded-3xl p-10 md:p-14 overflow-hidden"
        >
          {/* Ambient glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/[0.04] to-transparent pointer-events-none" />

          {/* Connector line (desktop only) — animated data-flow pulse */}
          <div className="hidden md:block absolute top-[5.5rem] left-[calc(12.5%+1.75rem)] right-[calc(12.5%+1.75rem)] h-px pointer-events-none overflow-hidden">
            {/* static base */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
            {/* moving light */}
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-400/70 to-transparent"
              style={{ animation: 'slide-x 2.8s linear infinite' }}
            />
          </div>

          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6">
            {STEPS.map((step, i) => (
              <motion.div
                key={i}
                {...fadeUp(0.15 + i * 0.1)}
                className="group flex flex-col md:items-center md:text-center gap-4"
              >
                {/* Icon + step badge */}
                <div className="relative flex-shrink-0">
                  <div className="w-14 h-14 rounded-2xl bg-blue-600/12 border border-blue-500/20 flex items-center justify-center group-hover:bg-blue-600/22 group-hover:border-blue-400/35 transition-all duration-300">
                    <step.icon className="w-5 h-5 text-blue-400 group-hover:text-blue-300 transition-colors" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center shadow-lg shadow-blue-900/40">
                    {i + 1}
                  </span>
                </div>

                {/* Text */}
                <div>
                  <h3 className="text-white font-medium mb-2">{step.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{step.description}</p>
                </div>

                {/* Mobile connector */}
                {i < STEPS.length - 1 && (
                  <div className="md:hidden w-px h-8 bg-gradient-to-b from-blue-500/30 to-transparent mx-auto" />
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
