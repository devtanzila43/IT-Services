import React from 'react';
interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  onClick?: () => void;
}
export function GlassCard({
  children,
  className = '',
  hoverEffect = false,
  onClick
}: GlassCardProps) {
  return (
    <div
      className={`
        relative overflow-hidden rounded-2xl 
        bg-white/5 backdrop-blur-xl border border-white/10
        ${hoverEffect ? 'transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-500/10 hover:bg-white/10 hover:border-white/20 cursor-pointer' : ''}
        ${className}
      `}
      onClick={onClick}>

      {/* Subtle gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>);

}