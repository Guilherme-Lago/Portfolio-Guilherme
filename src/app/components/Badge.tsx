interface BadgeProps {
  children: React.ReactNode;
}

export function Badge({ children }: BadgeProps) {
  return (
    <span className="px-3 py-1 rounded-full bg-blue-600/10 text-blue-400 border border-blue-600/20 text-sm">
      {children}
    </span>
  );
}
