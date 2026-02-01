import React from 'react';
import { Hero } from '../components/Hero';
import { ServiceCard } from '../components/ServiceCard';
import { KPICounter } from '../components/KPICounter';
import { TestimonialSection } from '../components/TestimonialSection';
import { CTABand } from '../components/CTABand';
import { GlassCard } from '../components/GlassCard';
import {
  Code,
  Palette,
  Megaphone,
  Calendar,
  BarChart,
  Zap,
  Shield,
  Rocket,
  Users,
  ArrowRight } from
'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../components/ui/Button';
export function HomePage() {
  const services = [
  {
    title: 'Website Development',
    description:
    'Custom, high-performance websites built with the latest technologies to drive your business forward.',
    icon: <Code className="w-8 h-8" />,
    link: '/services/website-development'
  },
  {
    title: 'Designing Services',
    description:
    'Creative UI/UX design and brand identity solutions that captivate your audience and tell your story.',
    icon: <Palette className="w-8 h-8" />,
    link: '/services/designing'
  },
  {
    title: 'Digital Marketing',
    description:
    'Data-driven marketing strategies including SEO, SEM, and social media to grow your online presence.',
    icon: <Megaphone className="w-8 h-8" />,
    link: '/services/digital-marketing'
  },
  {
    title: 'Events & Consulting',
    description:
    'Strategic event planning and business consulting to help you navigate digital transformation.',
    icon: <Calendar className="w-8 h-8" />,
    link: '/services/events-consulting'
  },
  {
    title: 'Analytics & QA',
    description:
    'Comprehensive data analytics and quality assurance testing to ensure peak performance.',
    icon: <BarChart className="w-8 h-8" />,
    link: '/services/analytics-qa'
  }];

  const features = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Innovation',
    desc: 'Cutting-edge tech solutions'
  },
  {
    icon: <Shield className="w-6 h-6" />,
    title: 'Quality',
    desc: 'Enterprise-grade security'
  },
  {
    icon: <Rocket className="w-6 h-6" />,
    title: 'Speed',
    desc: 'Fast delivery & performance'
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: 'Support',
    desc: '24/7 dedicated assistance'
  }];

  return (
    <div className="flex flex-col gap-20 md:gap-32 pb-20">
      {/* Hero Section */}
      <Hero
        title="Transform Your Digital Presence"
        subtitle="We are a Dubai-based IT services agency specializing in custom software, digital transformation, and creative marketing solutions for forward-thinking businesses."
        primaryCTA={{
          text: 'Talk to an Expert',
          link: '/contact'
        }}
        secondaryCTA={{
          text: 'View Services',
          link: '/services'
        }} />


      {/* Features Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full -mt-20 relative z-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, idx) =>
          <GlassCard
            key={idx}
            className="p-6 flex items-center space-x-4"
            hoverEffect>

              <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center text-cyan-400">
                {feature.icon}
              </div>
              <div>
                <h3 className="font-bold text-white">{feature.title}</h3>
                <p className="text-sm text-slate-400">{feature.desc}</p>
              </div>
            </GlassCard>
          )}
        </div>
      </section>

      {/* Services Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-bold font-poppins text-white mb-6">
            Our{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
              Services
            </span>
          </h2>
          <p className="text-lg text-slate-400">
            Comprehensive digital solutions tailored to your business needs.
            From development to marketing, we cover it all.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) =>
          <ServiceCard key={idx} {...service} />
          )}

          {/* View All Card */}
          <Link to="/services" className="block h-full">
            <GlassCard
              hoverEffect
              className="h-full p-8 flex flex-col items-center justify-center text-center group border-dashed border-2 border-white/10 bg-transparent">

              <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center text-white mb-4 group-hover:bg-cyan-500 group-hover:text-white transition-all duration-300">
                <ArrowRight className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">
                View All Services
              </h3>
              <p className="text-slate-400 text-sm">
                Explore our full range of capabilities
              </p>
            </GlassCard>
          </Link>
        </div>
      </section>

      {/* Why Choose Us Preview */}
      <section className="relative py-20">
        <div className="absolute inset-0 bg-slate-950/50 skew-y-3 transform origin-top-left scale-110" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-bold font-poppins text-white mb-6">
                Why Choose{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">
                  Excellence Code?
                </span>
              </h2>
              <p className="text-lg text-slate-400 mb-8 leading-relaxed">
                We combine technical expertise with creative innovation to
                deliver results that matter. Our team is dedicated to your
                success, providing personalized solutions that scale with your
                business.
              </p>
              <ul className="space-y-4 mb-10">
                {[
                'Proven track record of success',
                'Expert team of developers and designers',
                'Agile methodology for faster delivery',
                'Transparent communication and reporting'].
                map((item, idx) =>
                <li
                  key={idx}
                  className="flex items-center space-x-3 text-slate-300">

                    <div className="w-6 h-6 rounded-full bg-green-500/20 flex items-center justify-center text-green-400 shrink-0">
                      <svg
                      className="w-4 h-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor">

                        <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7" />

                      </svg>
                    </div>
                    <span>{item}</span>
                  </li>
                )}
              </ul>
              <Link to="/why-choose-us">
                <Button variant="secondary">Learn More About Us</Button>
              </Link>
            </div>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl blur-2xl opacity-20 animate-pulse" />
              <GlassCard className="p-2 relative z-10 rotate-2 hover:rotate-0 transition-transform duration-500">
                <img
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Team collaboration"
                  className="rounded-xl w-full h-auto object-cover" />

              </GlassCard>
            </div>
          </div>
        </div>
      </section>

      {/* KPI Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <GlassCard className="p-12 md:p-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <KPICounter end={240} label="Finished Projects" suffix="+" />
            <KPICounter end={12} label="Countries Served" />
            <KPICounter end={234} label="Happy Clients" />
            <KPICounter end={199} label="Returning Customers" />
          </div>
        </GlassCard>
      </section>

      {/* Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <h2 className="text-3xl md:text-5xl font-bold font-poppins text-white mb-16">
          Client{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
            Testimonials
          </span>
        </h2>
        <TestimonialSection />
      </section>

      {/* CTA Band */}
      <CTABand />
    </div>);

}