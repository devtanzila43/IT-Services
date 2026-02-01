import React from 'react';
import { Hero } from '../components/Hero';
import { GlassCard } from '../components/GlassCard';
import { CTABand } from '../components/CTABand';
import {
  Shield,
  Zap,
  Users,
  Trophy,
  Target,
  Clock,
  CheckCircle2 } from
'lucide-react';
export function WhyChooseUsPage() {
  const values = [
  {
    icon: <Trophy className="w-8 h-8" />,
    title: 'Expertise',
    description:
    'Our team consists of industry veterans with years of experience in delivering top-tier digital solutions.'
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: 'Innovation',
    description:
    'We stay ahead of the curve, utilizing the latest technologies and trends to keep your business competitive.'
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: 'Quality Assurance',
    description:
    'Rigorous testing and quality control processes ensure that every deliverable meets the highest standards.'
  },
  {
    icon: <Clock className="w-8 h-8" />,
    title: 'Timely Delivery',
    description:
    'We respect your time. Our agile methodology ensures projects are delivered on schedule without compromising quality.'
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: 'Dedicated Support',
    description:
    'Our relationship doesn’t end at launch. We provide ongoing support and maintenance to ensure your success.'
  },
  {
    icon: <Target className="w-8 h-8" />,
    title: 'Results Driven',
    description:
    'We focus on measurable outcomes. Your ROI is our primary metric for success.'
  }];

  return (
    <div className="flex flex-col gap-20 pb-20">
      <Hero
        title="Why Partner With Us?"
        subtitle="We don't just build software; we build partnerships. Discover what makes Excellence Code the preferred choice for businesses in Dubai and beyond."
        primaryCTA={{
          text: 'Start Your Project',
          link: '/contact'
        }}
        showPattern={false} />


      {/* Values Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full -mt-20 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, idx) =>
          <GlassCard key={idx} className="p-8" hoverEffect>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center text-pink-400 mb-6 border border-white/5">
                {value.icon}
              </div>
              <h3 className="text-xl font-bold text-white mb-3">
                {value.title}
              </h3>
              <p className="text-slate-400 leading-relaxed">
                {value.description}
              </p>
            </GlassCard>
          )}
        </div>
      </section>

      {/* Process Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-2xl blur-2xl opacity-20" />
            <img
              src="https://images.unsplash.com/photo-1553877616-15280ed54338?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
              alt="Our Process"
              className="relative z-10 rounded-2xl w-full h-auto object-cover border border-white/10 shadow-2xl" />

          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-3xl md:text-5xl font-bold font-poppins text-white mb-6">
              Our{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
                Process
              </span>
            </h2>
            <p className="text-lg text-slate-400 mb-8">
              We follow a structured yet flexible approach to ensure every
              project is a success. From initial consultation to final
              deployment, you're involved every step of the way.
            </p>
            <div className="space-y-6">
              {[
              {
                title: 'Discovery & Strategy',
                desc: 'Understanding your goals and planning the roadmap.'
              },
              {
                title: 'Design & Prototyping',
                desc: 'Visualizing the solution with high-fidelity mockups.'
              },
              {
                title: 'Development & Testing',
                desc: 'Building robust code with rigorous QA.'
              },
              {
                title: 'Launch & Growth',
                desc: 'Deploying and optimizing for maximum impact.'
              }].
              map((step, idx) =>
              <div key={idx} className="flex items-start space-x-4">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-sm mt-1">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-lg">
                      {step.title}
                    </h4>
                    <p className="text-slate-400 text-sm">{step.desc}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <p className="text-slate-500 font-medium uppercase tracking-widest mb-8">
          Trusted by innovative companies
        </p>
        <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          {[1, 2, 3, 4, 5].map((i) =>
          <div
            key={i}
            className="h-12 w-32 bg-white/10 rounded animate-pulse" />

          )}
        </div>
      </section>

      <CTABand />
    </div>);

}