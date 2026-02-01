import React from 'react';
import { Hero } from '../components/Hero';
import { ServiceCard } from '../components/ServiceCard';
import { CTABand } from '../components/CTABand';
import { Code, Palette, Megaphone, Calendar, BarChart } from 'lucide-react';
export function ServicesPage() {
  const services = [
  {
    title: 'Website Development',
    description:
    'Custom, high-performance websites built with the latest technologies to drive your business forward. We specialize in React, Next.js, and modern CMS solutions.',
    icon: <Code className="w-8 h-8" />,
    link: '/services/website-development'
  },
  {
    title: 'Designing Services',
    description:
    'Creative UI/UX design and brand identity solutions that captivate your audience. From logos to full design systems, we craft visual experiences that matter.',
    icon: <Palette className="w-8 h-8" />,
    link: '/services/designing'
  },
  {
    title: 'Digital Marketing',
    description:
    'Data-driven marketing strategies including SEO, SEM, social media management, and content marketing to grow your online presence and convert leads.',
    icon: <Megaphone className="w-8 h-8" />,
    link: '/services/digital-marketing'
  },
  {
    title: 'Events & Consulting',
    description:
    'Strategic event planning and business consulting to help you navigate digital transformation. We help organize tech events and provide expert guidance.',
    icon: <Calendar className="w-8 h-8" />,
    link: '/services/events-consulting'
  },
  {
    title: 'Analytics & QA',
    description:
    'Comprehensive data analytics to track performance and rigorous quality assurance testing to ensure your software is bug-free and optimized.',
    icon: <BarChart className="w-8 h-8" />,
    link: '/services/analytics-qa'
  }];

  return (
    <div className="flex flex-col gap-20 pb-20">
      <Hero
        title="Our Services"
        subtitle="Comprehensive digital solutions tailored to your business needs. We combine creativity with technology to deliver exceptional results."
        primaryCTA={{
          text: 'Get a Quote',
          link: '/contact'
        }} />


      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full -mt-20 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) =>
          <ServiceCard key={idx} {...service} />
          )}
        </div>
      </section>

      <CTABand />
    </div>);

}