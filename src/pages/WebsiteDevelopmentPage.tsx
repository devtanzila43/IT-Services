import React from 'react';
import { Hero } from '../components/Hero';
import { CTABand } from '../components/CTABand';
import { GlassCard } from '../components/GlassCard';
import { CheckCircle2, Code, Smartphone, Globe, Database } from 'lucide-react';
export function WebsiteDevelopmentPage() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      <Hero
        title="Website Development"
        subtitle="Custom, high-performance websites built with the latest technologies. We create digital experiences that convert visitors into customers."
        primaryCTA={{
          text: 'Start Your Project',
          link: '/contact'
        }} />


      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full -mt-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-12">
            <GlassCard className="p-8 md:p-12">
              <h2 className="text-2xl md:text-3xl font-bold font-poppins text-white mb-6">
                Building the Foundation of Your Digital Presence
              </h2>
              <p className="text-slate-400 leading-relaxed mb-6">
                In today's digital-first world, your website is your most
                important asset. At Excellence Code, we don't just build
                websites; we build comprehensive digital solutions tailored to
                your specific business goals. Whether you need a simple
                corporate site or a complex web application, our team has the
                expertise to deliver.
              </p>
              <p className="text-slate-400 leading-relaxed">
                We utilize modern frameworks like React, Next.js, and Tailwind
                CSS to ensure your site is fast, responsive, and SEO-friendly.
                Our development process focuses on clean code, scalability, and
                security.
              </p>
            </GlassCard>

            <div>
              <h3 className="text-2xl font-bold font-poppins text-white mb-8">
                Key Features
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                {
                  icon: <Smartphone className="w-6 h-6" />,
                  title: 'Responsive Design',
                  desc: 'Looks perfect on all devices, from mobile to desktop.'
                },
                {
                  icon: <Globe className="w-6 h-6" />,
                  title: 'SEO Optimized',
                  desc: 'Built with search engines in mind to improve visibility.'
                },
                {
                  icon: <Code className="w-6 h-6" />,
                  title: 'Clean Code',
                  desc: 'Maintainable, scalable, and high-performance architecture.'
                },
                {
                  icon: <Database className="w-6 h-6" />,
                  title: 'CMS Integration',
                  desc: 'Easy content management for your team.'
                }].
                map((feature, idx) =>
                <GlassCard key={idx} className="p-6">
                    <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 mb-4">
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
                Our Tech Stack
              </h3>
              <div className="flex flex-wrap gap-3">
                {[
                'React',
                'Next.js',
                'TypeScript',
                'Tailwind CSS',
                'Node.js',
                'PostgreSQL',
                'AWS',
                'Vercel'].
                map((tech) =>
                <span
                  key={tech}
                  className="px-3 py-1 rounded-full bg-white/5 text-sm text-cyan-400 border border-white/10">

                    {tech}
                  </span>
                )}
              </div>
            </GlassCard>

            <GlassCard className="p-8 bg-gradient-to-br from-blue-900/40 to-cyan-900/40 border-blue-500/30">
              <h3 className="text-xl font-bold text-white mb-4">
                Need a Custom Solution?
              </h3>
              <p className="text-slate-300 text-sm mb-6">
                We specialize in solving complex problems with custom software.
                Let's discuss your unique requirements.
              </p>
              <a
                href="/contact"
                className="text-cyan-400 font-semibold hover:text-white transition-colors flex items-center">

                Contact Us <CheckCircle2 className="w-4 h-4 ml-2" />
              </a>
            </GlassCard>
          </div>
        </div>
      </section>

      <CTABand />
    </div>);

}