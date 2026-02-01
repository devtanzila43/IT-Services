import React, { useEffect, useState } from 'react';
import { GlassCard } from './GlassCard';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
const testimonials = [
{
  id: 1,
  quote:
  'Excellence Code transformed our digital presence completely. Their attention to detail and technical expertise is unmatched in the region.',
  author: 'Ahmed Al-Mansouri',
  role: 'CEO',
  company: 'Future Tech Dubai',
  initials: 'AM'
},
{
  id: 2,
  quote:
  'The team delivered our custom software project ahead of schedule and with better features than we initially scoped. Truly excellent service.',
  author: 'Sarah Johnson',
  role: 'Marketing Director',
  company: 'Global Innovations',
  initials: 'SJ'
},
{
  id: 3,
  quote:
  'Their design team captured our brand essence perfectly. The new website has increased our conversion rates by over 150% in just two months.',
  author: 'Mohammed Rashid',
  role: 'Founder',
  company: 'Rashid Enterprises',
  initials: 'MR'
}];

export function TestimonialSection() {
  const [current, setCurrent] = useState(0);
  const next = () => setCurrent((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
  setCurrent((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, []);
  return (
    <div className="relative max-w-4xl mx-auto">
      <div className="overflow-hidden">
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{
            transform: `translateX(-${current * 100}%)`
          }}>

          {testimonials.map((testimonial) =>
          <div key={testimonial.id} className="w-full flex-shrink-0 px-4">
              <GlassCard className="p-8 md:p-12 text-center relative">
                <Quote className="w-12 h-12 text-blue-500/20 absolute top-8 left-8" />

                <p className="text-xl md:text-2xl text-slate-200 font-medium leading-relaxed mb-8 relative z-10">
                  "{testimonial.quote}"
                </p>

                <div className="flex items-center justify-center space-x-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-white font-bold text-lg">
                    {testimonial.initials}
                  </div>
                  <div className="text-left">
                    <h4 className="text-white font-bold">
                      {testimonial.author}
                    </h4>
                    <p className="text-sm text-cyan-400">
                      {testimonial.role}, {testimonial.company}
                    </p>
                  </div>
                </div>
              </GlassCard>
            </div>
          )}
        </div>
      </div>

      <div className="flex justify-center mt-8 space-x-2">
        {testimonials.map((_, idx) =>
        <button
          key={idx}
          onClick={() => setCurrent(idx)}
          className={`w-2 h-2 rounded-full transition-all duration-300 ${current === idx ? 'w-8 bg-cyan-400' : 'bg-slate-600 hover:bg-slate-500'}`} />

        )}
      </div>
    </div>);

}