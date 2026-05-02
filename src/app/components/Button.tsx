import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'demo' | 'secondary' | 'outline';
  href?: string;
  onClick?: () => void;
}

export function Button({ children, variant = 'primary', href, onClick }: ButtonProps) {
  const baseStyles =
    'px-6 py-3 rounded-lg font-medium transition-all duration-200 inline-flex items-center gap-2 text-sm';

  const variants = {
    primary:
      'bg-blue-600 hover:bg-blue-500 text-white shadow-lg hover:shadow-blue-600/30 hover:scale-[1.02]',
    demo:
      'bg-gradient-to-r from-blue-600/20 to-purple-600/20 hover:from-blue-600/30 hover:to-purple-600/30 text-white border border-blue-500/50 hover:border-blue-400 hover:shadow-lg hover:shadow-blue-500/20 hover:scale-[1.02]',
    secondary:
      'bg-white/10 hover:bg-white/15 text-white hover:scale-[1.02]',
    outline:
      'border border-white/20 hover:border-white/40 text-white hover:bg-white/5 hover:scale-[1.02]',
  };

  const className = `${baseStyles} ${variants[variant]}`;

  if (href) {
    return (
      <a href={href} className={className} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={className}>
      {children}
    </button>
  );
}
