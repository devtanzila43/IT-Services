import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { GlassCard } from './GlassCard';
interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  link: string;
}
export function ServiceCard({
  title,
  description,
  icon,
  link
}: ServiceCardProps) {
  return (
    <Link to={link} className="block h-full">
      <GlassCard hoverEffect className="h-full p-8 flex flex-col group">
        <div className="mb-6">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-500/20 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform duration-300 border border-white/5">
            {icon}
          </div>
        </div>

        <h3 className="text-xl font-bold font-poppins text-white mb-3 group-hover:text-cyan-400 transition-colors">
          {title}
        </h3>

        <p className="text-slate-400 text-sm leading-relaxed mb-6 flex-grow">
          {description}
        </p>

        <div className="flex items-center text-sm font-semibold text-cyan-400 group-hover:translate-x-2 transition-transform duration-300">
          Learn More <ArrowRight className="w-4 h-4 ml-2" />
        </div>
      </GlassCard>
    </Link>);

}