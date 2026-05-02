import { motion } from 'motion/react';
import { ProjectCard } from './ProjectCard';

const PROJECTS = [
  {
    title: 'API de Processamento de Dados em Larga Escala',
    description: 'Sistema REST robusto para ingestão, validação e processamento de grandes volumes de dados com filas assíncronas.',
    technologies: ['Node.js', 'Express', 'MongoDB'],
  },
  {
    title: 'Dashboard de Métricas em Tempo Real',
    description: 'Plataforma interativa com visualizações dinâmicas via WebSocket — dados de performance sempre atualizados.',
    technologies: ['React', 'D3.js', 'WebSocket'],
  },
  {
    title: 'Engine de Recomendação Inteligente',
    description: 'Sistema de recomendações com aprendizado contínuo do comportamento do usuário e cache de alta performance.',
    technologies: ['Python', 'FastAPI', 'Redis'],
  },
  {
    title: 'Pipeline ETL Automatizado',
    description: 'Arquitetura escalável para extração, transformação e carga de dados entre múltiplas fontes heterogêneas.',
    technologies: ['Node.js', 'PostgreSQL', 'Docker'],
  },
] as const;

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.55, delay, ease: 'easeOut' },
  } as const;
}

export function OtherProjectsSection() {
  return (
    <section className="container mx-auto px-6 py-24">
      <div className="max-w-6xl mx-auto">

        <motion.div {...fadeUp()} className="mb-12">
          <span className="text-blue-400 uppercase tracking-widest text-xs font-semibold">
            Portfólio
          </span>
          <h2 className="text-4xl mt-4 font-medium">Outros Projetos</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-5">
          {PROJECTS.map((project, i) => (
            <motion.div key={project.title} {...fadeUp(i * 0.08)}>
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
