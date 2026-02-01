import React from 'react';
import { Button } from './ui/Button';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
interface HeroProps {
  title: string;
  subtitle: string;
  primaryCTA?: {
    text: string;
    link: string;
  };
  secondaryCTA?: {
    text: string;
    link: string;
  };
  alignment?: 'center' | 'left';
  showPattern?: boolean;
}
export function Hero({
  title,
  subtitle,
  primaryCTA,
  secondaryCTA,
  alignment = 'center',
  showPattern = true
}: HeroProps) {
  return (
    <div className="relative min-h-[80vh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 bg-slate-900 z-0">
        {/* Gradient Mesh */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-30">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600 blur-[120px] animate-pulse" />
          <div className="absolute top-[20%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600 blur-[120px] animate-pulse delay-1000" />
          <div className="absolute bottom-[-10%] left-[20%] w-[40%] h-[40%] rounded-full bg-cyan-600 blur-[120px] animate-pulse delay-2000" />
        </div>

        {/* Grid Pattern */}
        {showPattern &&
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-soft-light"></div>
        }
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div
          className={`max-w-4xl ${alignment === 'center' ? 'mx-auto text-center' : ''}`}>

          <h1 className="text-5xl md:text-7xl font-bold font-poppins leading-tight mb-6 tracking-tight">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-200 to-slate-400">
              {title}
            </span>
          </h1>

          <p className="text-lg md:text-xl text-slate-400 mb-10 leading-relaxed max-w-2xl mx-auto">
            {subtitle}
          </p>

          <div
            className={`flex flex-col sm:flex-row gap-4 ${alignment === 'center' ? 'justify-center' : ''}`}>

            {primaryCTA &&
            <Link to={primaryCTA.link}>
                <Button
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
                icon={<ArrowRight className="w-5 h-5" />}>

                  {primaryCTA.text}
                </Button>
              </Link>
            }

            {secondaryCTA &&
            <Link to={secondaryCTA.link}>
                <Button variant="glass" size="lg" className="w-full sm:w-auto">
                  {secondaryCTA.text}
                </Button>
              </Link>
            }
          </div>
        </div>
      </div>
    </div>);

}