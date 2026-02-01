import React from 'react';
import { Hero } from '../components/Hero';
import { CTABand } from '../components/CTABand';
import { GlassCard } from '../components/GlassCard';
import { BarChart, CheckCircle, Bug, LineChart } from 'lucide-react';
export function AnalyticsQAPage() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      <Hero
        title="Analytics & QA"
        subtitle="Ensure quality and measure success with our comprehensive QA and analytics services. Data-driven insights for better decision making."
        primaryCTA={{
          text: 'Start Your Project',
          link: '/contact'
        }} />


      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full -mt-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-12">
            <GlassCard className="p-8 md:p-12">
              <h2 className="text-2xl md:text-3xl font-bold font-poppins text-white mb-6">
                Quality & Insights You Can Trust
              </h2>
              <p className="text-slate-400 leading-relaxed mb-6">
                Delivering a bug-free product is crucial for user satisfaction.
                Our QA team employs rigorous testing methodologies to ensure
                your software performs flawlessly. Simultaneously, our analytics
                services help you understand user behavior and track key
                performance indicators.
              </p>
              <p className="text-slate-400 leading-relaxed">
                We use advanced tools to monitor performance, detect issues
                before they impact users, and provide actionable insights that
                drive continuous improvement.
              </p>
            </GlassCard>

            <div>
              <h3 className="text-2xl font-bold font-poppins text-white mb-8">
                Our Approach
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                {
                  icon: <CheckCircle className="w-6 h-6" />,
                  title: 'Manual Testing',
                  desc: 'Detailed human verification of UI and functionality.'
                },
                {
                  icon: <Bug className="w-6 h-6" />,
                  title: 'Automated Testing',
                  desc: 'Scripts for regression and load testing.'
                },
                {
                  icon: <BarChart className="w-6 h-6" />,
                  title: 'Data Analytics',
                  desc: 'Setup and analysis of Google Analytics and custom dashboards.'
                },
                {
                  icon: <LineChart className="w-6 h-6" />,
                  title: 'Performance Monitoring',
                  desc: 'Tracking speed, uptime, and resource usage.'
                }].
                map((feature, idx) =>
                <GlassCard key={idx} className="p-6">
                    <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center text-green-400 mb-4">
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