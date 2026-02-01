import React from 'react';
import { Hero } from '../components/Hero';
import { CTABand } from '../components/CTABand';
import { GlassCard } from '../components/GlassCard';
import { Palette, Layout, PenTool, Layers } from 'lucide-react';
export function DesigningServicesPage() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      <Hero
        title="Designing Services"
        subtitle="Crafting visual experiences that captivate and convert. Our design team brings your brand vision to life."
        primaryCTA={{
          text: 'Start Your Project',
          link: '/contact'
        }} />


      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full -mt-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-12">
            <GlassCard className="p-8 md:p-12">
              <h2 className="text-2xl md:text-3xl font-bold font-poppins text-white mb-6">
                Design That Speaks Volumes
              </h2>
              <p className="text-slate-400 leading-relaxed mb-6">
                Great design is more than just aesthetics; it's about
                communication and problem-solving. Our design services cover
                everything from brand identity and logo design to complex UI/UX
                for web and mobile applications. We focus on creating intuitive,
                user-centric designs that enhance engagement.
              </p>
              <p className="text-slate-400 leading-relaxed">
                We use industry-standard tools like Figma and Adobe Creative
                Suite to deliver high-fidelity mockups, prototypes, and design
                systems that ensure consistency across all your digital
                touchpoints.
              </p>
            </GlassCard>

            <div>
              <h3 className="text-2xl font-bold font-poppins text-white mb-8">
                What We Offer
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                {
                  icon: <Layout className="w-6 h-6" />,
                  title: 'UI/UX Design',
                  desc: 'User interfaces that are beautiful and easy to use.'
                },
                {
                  icon: <PenTool className="w-6 h-6" />,
                  title: 'Brand Identity',
                  desc: 'Logos, color palettes, and brand guidelines.'
                },
                {
                  icon: <Layers className="w-6 h-6" />,
                  title: 'Design Systems',
                  desc: 'Scalable component libraries for consistency.'
                },
                {
                  icon: <Palette className="w-6 h-6" />,
                  title: 'Graphic Design',
                  desc: 'Marketing materials, social media assets, and more.'
                }].
                map((feature, idx) =>
                <GlassCard key={idx} className="p-6">
                    <div className="w-10 h-10 rounded-lg bg-pink-500/20 flex items-center justify-center text-pink-400 mb-4">
                      {feature.icon}
                    </div>
                    <h4 className="text-lg font-bold text-white mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-slate-400">{feature.desc}</p>
                  </GlassCard>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <GlassCard className="p-8">
              <h3 className="text-xl font-bold text-white mb-6">
                Tools We Use
              </h3>
              <div className="flex flex-wrap gap-3">
                {[
                'Figma',
                'Adobe XD',
                'Photoshop',
                'Illustrator',
                'After Effects',
                'Sketch',
                'InVision'].
                map((tool) =>
                <span
                  key={tool}
                  className="px-3 py-1 rounded-full bg-white/5 text-sm text-pink-400 border border-white/10">

                    {tool}
                  </span>
                )}
              </div>
            </GlassCard>
          </div>
        </div>
      </section>

      <CTABand />
    </div>);

}