import { Github, Linkedin, Mail, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import type { LucideIcon } from 'lucide-react';
import { fadeUp } from '../lib/motion';

interface ContactLink {
  Icon: LucideIcon;
  label: string;
  description: string;
  href: string;
  isEmail?: boolean;
}

const LINKS: ContactLink[] = [
  {
    Icon: Github,
    label: 'GitHub — Projetos Profissionais',
    description: 'Projetos reais, plataformas e portfólio técnico',
    href: 'https://github.com/Guilherme-Lago',
  },
  {
    Icon: Github,
    label: 'GitHub — Labs & Experimentos',
    description: 'Protótipos, estudos e explorações técnicas',
    href: 'https://github.com/ZontekServicos',
  },
  {
    Icon: Linkedin,
    label: 'LinkedIn',
    description: 'Perfil profissional e oportunidades de carreira',
    href: 'https://www.linkedin.com/in/guilherme-lago-72b221297/',
  },
  {
    Icon: Mail,
    label: 'Email',
    description: 'guilhermelagosantana@gmail.com',
    href: 'mailto:guilhermelagosantana@gmail.com',
    isEmail: true,
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="container mx-auto px-6 py-24 pb-32">
      <div className="max-w-3xl mx-auto">

        {/* Heading */}
        <motion.div {...fadeUp()} className="text-center mb-14">
          <span className="text-blue-400 uppercase tracking-widest text-xs font-semibold">
            Vamos conversar
          </span>
          <h2 className="text-4xl mt-4 mb-4 font-medium">Contato</h2>
          <p className="text-white/50 text-lg max-w-md mx-auto leading-relaxed">
            Aberto a projetos, colaborações e oportunidades de carreira.
          </p>
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {LINKS.map(({ Icon, label, description, href, isEmail }, i) => (
            <motion.a
              key={href}
              href={href}
              target={isEmail ? undefined : '_blank'}
              rel={isEmail ? undefined : 'noopener noreferrer'}
              aria-label={label}
              {...fadeUp(i * 0.08)}
              whileHover={{ scale: 1.03, y: -4 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="group relative flex items-start gap-4 p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl hover:bg-white/8 hover:border-blue-500/30 hover:shadow-xl hover:shadow-blue-950/30 transition-colors duration-300 overflow-hidden"
            >
              {/* corner glow */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/0 group-hover:bg-blue-600/10 blur-2xl rounded-full pointer-events-none transition-all duration-500" />

              {/* Icon */}
              <div className="flex-shrink-0 w-11 h-11 rounded-xl bg-blue-600/12 border border-blue-500/20 flex items-center justify-center group-hover:bg-blue-600/22 group-hover:border-blue-400/35 transition-all duration-300">
                <Icon className="w-5 h-5 text-blue-400 group-hover:text-blue-300 transition-colors" />
              </div>

              {/* Text */}
              <div className="flex-1 min-w-0">
                <p className="text-white font-medium leading-snug mb-1 group-hover:text-white transition-colors">
                  {label}
                </p>
                <p className="text-white/45 text-sm leading-relaxed group-hover:text-white/65 transition-colors truncate">
                  {description}
                </p>
              </div>

              {/* External arrow */}
              <ArrowUpRight className="flex-shrink-0 w-4 h-4 text-white/20 group-hover:text-blue-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 mt-0.5" />
            </motion.a>
          ))}
        </div>

        {/* Availability note */}
        <motion.p
          {...fadeUp(0.4)}
          className="text-center text-white/30 text-sm mt-10"
        >
          Resposta em até 48h · Disponível para projetos freelance e oportunidades full-time
        </motion.p>
      </div>
    </section>
  );
}
