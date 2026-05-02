import { Download, Settings, Zap, FileText } from 'lucide-react';
import { motion } from 'motion/react';
import type { LucideIcon } from 'lucide-react';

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
    description: 'Tratamento, limpeza e padronização dos dados para garantir consistência e qualidade nas análises.',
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

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.55, delay, ease: 'easeOut' },
  } as const;
}

export function HowItWorksSection() {
  return (
    <section className="container mx-auto px-6 py-24">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div {...fadeUp()} className="text-center mb-16">
          <span className="text-blue-400 uppercase tracking-widest text-xs font-semibold">
            Arquitetura do sistema
          </span>
          <h2 className="text-4xl mt-4 mb-4 font-medium">Como funciona a plataforma</h2>
          <p className="text-white/55 text-lg max-w-xl mx-auto">
            De dados brutos a insights estratégicos em quatro etapas
          </p>
        </motion.div>

        {/* Steps — horizontal on md+, vertical on mobile */}
        <div className="relative">

          {/* Connector line (desktop only) */}
          <div className="hidden md:block absolute top-8 left-[calc(12.5%+24px)] right-[calc(12.5%+24px)] h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-6">
            {STEPS.map((step, i) => (
              <motion.div
                key={i}
                {...fadeUp(i * 0.1)}
                className="group flex flex-col md:items-center md:text-center gap-4"
              >
                {/* Icon + step number */}
                <div className="relative flex-shrink-0">
                  <div className="w-16 h-16 rounded-2xl bg-blue-600/12 border border-blue-500/25 flex items-center justify-center group-hover:bg-blue-600/20 group-hover:border-blue-400/40 transition-all duration-300">
                    <step.icon className="w-6 h-6 text-blue-400 group-hover:text-blue-300 transition-colors" />
                  </div>
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-blue-600 text-white text-[10px] font-bold flex items-center justify-center">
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
                  <div className="md:hidden w-px h-8 bg-gradient-to-b from-blue-500/30 to-transparent mx-auto mt-2" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
