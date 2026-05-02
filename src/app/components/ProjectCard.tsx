import { ExternalLink } from 'lucide-react';
import { Badge } from './Badge';

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  link?: string;
}

export function ProjectCard({ title, description, technologies, link }: ProjectCardProps) {
  return (
    <div className="group bg-white/5 border border-white/10 rounded-xl p-6 hover:bg-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-xl text-white">{title}</h3>
        {link && (
          <ExternalLink className="w-5 h-5 text-white/40 group-hover:text-blue-400 transition-colors" />
        )}
      </div>

      <p className="text-white/60 mb-4">{description}</p>

      <div className="flex flex-wrap gap-2">
        {technologies.map((tech) => (
          <Badge key={tech}>{tech}</Badge>
        ))}
      </div>
    </div>
  );
}
