import { motion } from 'motion/react';
import { fadeUp } from '../lib/motion';

export function AboutSection() {
  return (
    <section id="about" className="container mx-auto px-6 py-24">
      <div className="max-w-4xl mx-auto">
        <motion.div
          {...fadeUp()}
          className="relative bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-2xl p-12 text-center backdrop-blur-sm overflow-hidden"
        >
          {/* ambient glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-blue-600/10 blur-3xl pointer-events-none" />

          {/* Avatar */}
          <div className="relative w-20 h-20 mx-auto mb-8">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center text-xl font-semibold text-white shadow-xl shadow-blue-900/40">
              GL
            </div>
            {/* outer ring */}
            <span className="absolute inset-0 rounded-full ring-1 ring-blue-400/25 ring-offset-2 ring-offset-transparent" />
          </div>

          <h2 className="text-4xl mb-5 font-medium">Guilherme Lago</h2>

          <p className="text-blue-400 text-sm font-medium tracking-wide mb-8">
            Backend Engineer · Data Systems
          </p>

          <p className="text-lg text-white/65 leading-relaxed max-w-2xl mx-auto">
            Desenvolvedor backend especializado em sistemas orientados a dados.
            Construo plataformas que transformam dados brutos em inteligência acionável —
            de pipelines de ingestão a interfaces de análise estratégica.
            Atualmente focado em análise esportiva, reduzindo incerteza em decisões de alto impacto.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
