import { Shield, Lock, CheckCircle, Server } from 'lucide-react';
import { motion } from 'motion/react';
import type { LucideIcon } from 'lucide-react';

interface SecurityCard {
  icon: LucideIcon;
  title: string;
  description: string;
  points: string[];
}

const CARDS: SecurityCard[] = [
  {
    icon: Shield,
    title: 'Proteção de API',
    description: 'Camadas de defesa em cada endpoint público.',
    points: ['Rate limiting por IP e por usuário', 'CORS configurado por ambiente', 'Sanitização de inputs em todas as rotas'],
  },
  {
    icon: Lock,
    title: 'Autenticação & Controle',
    description: 'Acesso controlado e verificado em toda a plataforma.',
    points: ['JWT com expiração e refresh token', 'Controle de acesso baseado em perfil (RBAC)', 'Sessões invalidadas em logout'],
  },
  {
    icon: CheckCircle,
    title: 'Validação de Dados',
    description: 'Nenhum dado não confiável chega à lógica de negócio.',
    points: ['Validação de schema com Zod', 'Rejeição de payloads malformados', 'Erros sem exposição de stack trace'],
  },
  {
    icon: Server,
    title: 'Backend Seguro',
    description: 'Práticas defensivas desde a infraestrutura.',
    points: ['Variáveis sensíveis em variáveis de ambiente', 'HTTPS enforçado em produção', 'Dependências auditadas regularmente'],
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

export function SecuritySection() {
  return (
    <section className="container mx-auto px-6 py-24">
      <div className="max-w-6xl mx-auto">

        {/* Heading */}
        <motion.div {...fadeUp()} className="mb-14">
          <span className="text-blue-400 uppercase tracking-widest text-xs font-semibold">
            Confiabilidade
          </span>
          <h2 className="text-4xl mt-4 mb-4 font-medium">Arquitetura &amp; Segurança</h2>
          <p className="text-white/55 text-lg max-w-xl">
            Cada camada da aplicação é construída com práticas defensivas desde o início.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid md:grid-cols-2 gap-5">
          {CARDS.map((card, i) => (
            <motion.div
              key={card.title}
              {...fadeUp(i * 0.1)}
              className="group relative bg-white/3 border border-white/8 rounded-2xl p-7 hover:border-blue-500/25 hover:bg-white/5 transition-all duration-300 overflow-hidden"
            >
              {/* glow */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/8 blur-3xl rounded-full pointer-events-none group-hover:bg-blue-600/14 transition-all duration-500" />

              <div className="relative flex items-start gap-4">
                <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-blue-600/12 border border-blue-500/20 flex items-center justify-center group-hover:bg-blue-600/20 transition-colors duration-300">
                  <card.icon className="w-5 h-5 text-blue-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white font-medium mb-1">{card.title}</h3>
                  <p className="text-white/50 text-sm mb-4">{card.description}</p>
                  <ul className="space-y-2">
                    {card.points.map((point) => (
                      <li key={point} className="flex items-start gap-2 text-white/55 text-sm">
                        <span className="mt-1.5 w-1 h-1 rounded-full bg-blue-500/60 flex-shrink-0" />
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
