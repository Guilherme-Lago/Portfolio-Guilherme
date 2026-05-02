import { Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'motion/react';
import { HeroSection }         from './components/HeroSection';
import { MainProjectSection }  from './components/MainProjectSection';
import { HowItWorksSection }   from './components/HowItWorksSection';
import { SecuritySection }     from './components/SecuritySection';
import { OtherProjectsSection } from './components/OtherProjectsSection';
import { TechStackSection }    from './components/TechStackSection';

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.55, delay, ease: 'easeOut' },
  } as const;
}

const CONTACT_LINKS = [
  { href: 'https://github.com/Zontek',                Icon: Github,   label: 'GitHub' },
  { href: 'https://linkedin.com/in/guilherme-zontek', Icon: Linkedin, label: 'LinkedIn' },
  { href: 'mailto:johnny.goncalves01@gmail.com',      Icon: Mail,     label: 'Email' },
] as const;

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white">

      <HeroSection />

      <MainProjectSection />

      <HowItWorksSection />

      <SecuritySection />

      <OtherProjectsSection />

      <TechStackSection />

      {/* About */}
      <section className="container mx-auto px-6 py-24">
        <div className="max-w-4xl mx-auto">
          <motion.div
            {...fadeUp()}
            className="bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-2xl p-12 text-center backdrop-blur-sm"
          >
            <h2 className="text-4xl mb-7 font-medium">Sobre</h2>
            <p className="text-lg text-white/70 leading-relaxed max-w-3xl mx-auto">
              Desenvolvedor em formação focado na construção de sistemas escaláveis e orientados a dados.
              Atualmente desenvolvendo soluções voltadas à análise esportiva, com foco em reduzir incertezas
              e melhorar a tomada de decisão através de dados.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="container mx-auto px-6 py-24 pb-32">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div {...fadeUp()}>
            <h2 className="text-4xl mb-5 font-medium">Contato</h2>
            <p className="text-white/55 mb-12 text-lg">
              Entre em contato para discutir projetos ou oportunidades
            </p>
          </motion.div>

          <motion.div
            {...fadeUp(0.15)}
            className="flex flex-wrap gap-4 justify-center"
          >
            {CONTACT_LINKS.map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('mailto') ? undefined : '_blank'}
                rel="noopener noreferrer"
                className="group flex items-center gap-3 px-7 py-4 bg-white/5 border border-white/10 rounded-xl hover:bg-blue-600/15 hover:border-blue-500/35 transition-all duration-300 hover:scale-[1.03] hover:shadow-xl hover:shadow-blue-950/40"
              >
                <Icon className="w-5 h-5 text-blue-400 group-hover:text-blue-300 transition-colors" />
                <span className="text-base">{label}</span>
              </a>
            ))}
          </motion.div>
        </div>
      </section>

      <footer className="border-t border-white/8 py-8">
        <div className="container mx-auto px-6 text-center text-white/35 text-sm">
          <p>© 2026 — Desenvolvedor Backend &amp; Data Analytics</p>
        </div>
      </footer>

    </div>
  );
}
