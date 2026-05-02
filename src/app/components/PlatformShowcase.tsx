interface ShowcaseImageProps {
  src: string;
  alt: string;
  title: string;
  caption: string;
  variant?: 'primary' | 'secondary';
}

export function ShowcaseImage({ src, alt, title, caption, variant = 'secondary' }: ShowcaseImageProps) {
  const isPrimary = variant === 'primary';

  return (
    <div className={`group ${isPrimary ? 'mb-6' : ''}`}>
      <div className="mb-3">
        <h4 className="text-white/90 text-sm font-medium">{title}</h4>
      </div>

      <div className={`relative ${isPrimary ? 'aspect-video' : 'aspect-video'} rounded-xl overflow-hidden border border-white/20 transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:shadow-blue-600/20 hover:border-blue-400/40 cursor-pointer`}>
        {isPrimary && (
          <div className="absolute inset-0 bg-blue-600/10 blur-2xl group-hover:bg-blue-600/20 transition-all duration-500"></div>
        )}

        <img
          src={src}
          alt={alt}
          className="relative w-full h-full object-cover"
        />

        <div className={`absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`}></div>
      </div>

      <div className="mt-3">
        <p className="text-white/50 text-xs leading-relaxed">{caption}</p>
      </div>
    </div>
  );
}
