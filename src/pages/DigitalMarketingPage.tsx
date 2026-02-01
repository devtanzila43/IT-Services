import React from 'react';
import { Hero } from '../components/Hero';
import { CTABand } from '../components/CTABand';
import { GlassCard } from '../components/GlassCard';
import { Megaphone, Search, Share2, TrendingUp } from 'lucide-react';
export function DigitalMarketingPage() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      <Hero
        title="Digital Marketing"
        subtitle="Data-driven strategies to grow your online presence. We help you reach your target audience and convert leads into loyal customers."
        primaryCTA={{
          text: 'Start Your Project',
          link: '/contact'
        }} />


      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full -mt-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-12">
            <GlassCard className="p-8 md:p-12">
              <h2 className="text-2xl md:text-3xl font-bold font-poppins text-white mb-6">
                Amplify Your Brand Reach
              </h2>
              <p className="text-slate-400 leading-relaxed mb-6">
                In a crowded digital landscape, standing out is essential. Our
                digital marketing services are designed to increase your
                visibility, drive traffic, and generate leads. We take a
                holistic approach, combining SEO, content marketing, social
                media, and paid advertising to create comprehensive campaigns.
              </p>
              <p className="text-slate-400 leading-relaxed">
                We believe in data-driven decision making. We constantly monitor
                and analyze campaign performance to optimize results and ensure
                you get the best possible ROI.
              </p>
            </GlassCard>

            <div>
              <h3 className="text-2xl font-bold font-poppins text-white mb-8">
                Our Strategies
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                {
                  icon: <Search className="w-6 h-6" />,
                  title: 'SEO',
                  desc: 'Rank higher on search engines and get organic traffic.'
                },
                {
                  icon: <Megaphone className="w-6 h-6" />,
                  title: 'PPC Advertising',
                  desc: 'Targeted ad campaigns on Google and social media.'
                },
                {
                  icon: <Share2 className="w-6 h-6" />,
                  title: 'Social Media',
                  desc: 'Engage with your audience on platforms they love.'
                },
                {
                  icon: <TrendingUp className="w-6 h-6" />,
                  title: 'Content Marketing',
                  desc: 'Valuable content that attracts and retains customers.'
                }].
                map((feature, idx) =>
                <GlassCard key={idx} className="p-6">
                    <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 mb-4">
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
              <h3 className="text-xl font-bold text-white mb-6">Platforms</h3>
              <div className="flex flex-wrap gap-3">
                {[
                'Google Ads',
                'Facebook',
                'Instagram',
                'LinkedIn',
                'Twitter',
                'TikTok',
                'YouTube',
                'Email'].
                map((platform) =>
                <span
                  key={platform}
                  className="px-3 py-1 rounded-full bg-white/5 text-sm text-purple-400 border border-white/10">

                    {platform}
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