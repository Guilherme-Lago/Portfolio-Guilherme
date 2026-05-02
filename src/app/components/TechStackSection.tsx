import { Code2, Database, Layout, Wrench } from 'lucide-react';
import { motion } from 'motion/react';
import { Badge } from './Badge';

const CORE = ['Node.js', 'PostgreSQL', 'Prisma'];

const ADDITIONAL = [
  { label: 'Backend',       Icon: Code2,     items: ['Python', 'Express', 'FastAPI'] },
  { label: 'Banco de Dados', Icon: Database,  items: ['MongoDB', 'Redis', 'MySQL'] },
  { label: 'Frontend',      Icon: Layout,    items: ['React', 'Next.js', 'Tailwind'] },
  { label: 'Ferramentas',   Icon: Wrench,    items: ['Docker', 'Git', 'Postman'] },
] as const;

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.55, delay, ease: 'easeOut' },
  } as const;
}

export function TechStackSection() {
  return (
    <section className="container mx-auto px-6 py-24">
      <div className="max-w-6xl mx-auto">

        <motion.div {...fadeUp()} className="mb-16">
          <span className="text-blue-400 uppercase tracking-widest text-xs font-semibold">
            Tecnologias
          </span>
          <h2 className="text-4xl mt-4 mb-3 font-medium">Stack Tecnológica</h2>
          <p className="text-white/55 text-lg">
            Ferramentas que utilizo para construir sistemas escaláveis e orientados a dados.
          </p>
        </motion.div>

        {/* Core */}
        <motion.div {...fadeUp(0.1)} className="mb-12">
          <h3 className="text-blue-400 text-xs uppercase tracking-wider mb-5 font-semibold">
            Core Technologies
          </h3>
          <div className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-2xl p-8">
            <div className="flex flex-wrap gap-3">
              {CORE.map((tech) => (
                <span
                  key={tech}
                  className="px-5 py-2.5 rounded-full bg-blue-600/20 text-blue-300 border border-blue-600/35 text-sm font-medium shadow-lg hover:bg-blue-600/30 hover:border-blue-500/60 transition-all duration-200 cursor-default"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Additional */}
        <motion.div {...fadeUp(0.2)}>
          <h3 className="text-blue-400 text-xs uppercase tracking-wider mb-5 font-semibold">
            Additional Stack
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ADDITIONAL.map(({ label, Icon, items }, i) => (
              <motion.div key={label} {...fadeUp(0.25 + i * 0.07)}>
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-600/15 p-2 rounded-lg border border-blue-500/15">
                    <Icon className="w-4 h-4 text-blue-400" />
                  </div>
                  <h4 className="text-white font-medium">{label}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((tech) => (
                    <Badge key={tech}>{tech}</Badge>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
