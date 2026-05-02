import type { LucideIcon } from 'lucide-react';

interface HowItWorksStepProps {
  step: number;
  icon: LucideIcon;
  title: string;
  description: string;
  isLast?: boolean;
}

export function HowItWorksStep({ step, icon: Icon, title, description, isLast }: HowItWorksStepProps) {
  return (
    <div className="relative flex gap-5">
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 rounded-xl bg-blue-600/15 border border-blue-500/30 flex items-center justify-center flex-shrink-0">
          <Icon className="w-5 h-5 text-blue-400" />
        </div>
        {!isLast && <div className="w-px flex-1 bg-gradient-to-b from-blue-500/30 to-transparent my-2" />}
      </div>
      <div className={isLast ? 'pb-0' : 'pb-10'}>
        <div className="flex items-center gap-3 mb-2">
          <span className="text-blue-400 text-xs uppercase tracking-widest font-semibold">Passo {step}</span>
        </div>
        <h3 className="text-xl text-white mb-2">{title}</h3>
        <p className="text-white/60 leading-relaxed">{description}</p>
      </div>
    </div>
  );
}
