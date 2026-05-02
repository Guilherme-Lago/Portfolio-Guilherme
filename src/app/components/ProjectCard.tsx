import { ExternalLink } from 'lucide-react';
import { motion } from 'motion/react';
import { Badge } from './Badge';

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  link?: string;
}

export function ProjectCard({ title, description, technologies, link }: ProjectCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.01 }}
      transition={{ duration: 0.25, ease: 'easeOut' }}
      className="group relative bg-white/5 border border-white/10 rounded-xl p-6 cursor-pointer overflow-hidden"
    >
      {/* hover glow overlay */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-br from-blue-600/8 via-transparent to-transparent pointer-events-none rounded-xl" />
      {/* hover border glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl ring-1 ring-blue-500/30 pointer-events-none" />

      <div className="relative flex items-start justify-between mb-3">
        <h3 className="text-lg text-white font-medium leading-snug pr-4">{title}</h3>
        {link && (
          <ExternalLink className="w-4 h-4 text-white/30 group-hover:text-blue-400 transition-colors flex-shrink-0 mt-0.5" />
        )}
      </div>

      <p className="relative text-white/55 mb-5 text-sm leading-relaxed">{description}</p>

      <div className="relative flex flex-wrap gap-2">
        {technologies.map((tech) => (
          <Badge key={tech}>{tech}</Badge>
        ))}
      </div>
    </motion.div>
  );
}
