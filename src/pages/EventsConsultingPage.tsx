import React from 'react';
import { Hero } from '../components/Hero';
import { CTABand } from '../components/CTABand';
import { GlassCard } from '../components/GlassCard';
import { Calendar, Users, Lightbulb, Briefcase } from 'lucide-react';
export function EventsConsultingPage() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      <Hero
        title="Events & Consulting"
        subtitle="Strategic guidance and event management to propel your business forward. We help you navigate the complexities of the digital world."
        primaryCTA={{
          text: 'Start Your Project',
          link: '/contact'
        }} />


      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full -mt-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-12">
            <GlassCard className="p-8 md:p-12">
              <h2 className="text-2xl md:text-3xl font-bold font-poppins text-white mb-6">
                Expert Advice & Memorable Events
              </h2>
              <p className="text-slate-400 leading-relaxed mb-6">
                Whether you're planning a tech conference, a product launch, or
                need strategic advice on digital transformation, Excellence Code
                is your partner. We bring years of industry experience to help
                you make informed decisions and execute flawless events.
              </p>
              <p className="text-slate-400 leading-relaxed">
                Our consulting services focus on identifying opportunities for
                growth and efficiency through technology. Our event management
                team handles everything from logistics to marketing, ensuring a
                successful outcome.
              </p>
            </GlassCard>

            <div>
              <h3 className="text-2xl font-bold font-poppins text-white mb-8">
                Services
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                {
                  icon: <Calendar className="w-6 h-6" />,
                  title: 'Event Management',
                  desc: 'End-to-end planning and execution of corporate events.'
                },
                {
                  icon: <Lightbulb className="w-6 h-6" />,
                  title: 'Digital Strategy',
                  desc: 'Roadmaps for digital transformation and innovation.'
                },
                {
                  icon: <Briefcase className="w-6 h-6" />,
                  title: 'Business Consulting',
                  desc: 'Process optimization and technology adoption.'
                },
                {
                  icon: <Users className="w-6 h-6" />,
                  title: 'Workshops',
                  desc: 'Training and workshops for your team.'
                }].
                map((feature, idx) =>
                <GlassCard key={idx} className="p-6">
                    <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center text-orange-400 mb-4">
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
        </div>
      </section>

      <CTABand />
    </div>);

}