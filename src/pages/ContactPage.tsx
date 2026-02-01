import React from 'react';
import { Hero } from '../components/Hero';
import { ContactForm } from '../components/ContactForm';
import { GlassCard } from '../components/GlassCard';
import { MapPin, Phone, Mail, Facebook, Instagram, Clock } from 'lucide-react';
export function ContactPage() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      <Hero
        title="Get in Touch"
        subtitle="Have a project in mind? We'd love to hear from you. Let's discuss how we can help your business grow."
        showPattern={false} />


      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full -mt-20 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div>
            <ContactForm />
          </div>

          {/* Contact Info */}
          <div className="space-y-8">
            <GlassCard className="p-8">
              <h3 className="text-xl font-bold text-white mb-6">
                Contact Information
              </h3>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Visit Us</h4>
                    <p className="text-slate-400 text-sm mt-1">
                      706 Sobha Ivory 2, Alama'al Street,
                      <br />
                      Business Bay, Dubai, UAE
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Call Us</h4>
                    <p className="text-slate-400 text-sm mt-1">
                      <a
                        href="tel:+971552440610"
                        className="hover:text-white transition-colors">

                        +971 55 244 0610
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Email Us</h4>
                    <p className="text-slate-400 text-sm mt-1">
                      <a
                        href="mailto:info@excellencecode.com"
                        className="hover:text-white transition-colors">

                        info@excellencecode.com
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-lg bg-pink-500/20 flex items-center justify-center text-pink-400 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-white font-semibold">Working Hours</h4>
                    <p className="text-slate-400 text-sm mt-1">
                      Monday - Friday: 9:00 AM - 6:00 PM
                      <br />
                      Saturday - Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-8 border-t border-white/10">
                <h4 className="text-white font-semibold mb-4">Follow Us</h4>
                <div className="flex space-x-4">
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-blue-600 hover:text-white transition-all duration-300">

                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-slate-400 hover:bg-pink-600 hover:text-white transition-all duration-300">

                    <Instagram className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </GlassCard>

            {/* Map Placeholder */}
            <GlassCard className="h-64 relative overflow-hidden group">
              <div className="absolute inset-0 bg-slate-800 flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                  <p className="text-slate-500 text-sm">
                    Map Integration Placeholder
                  </p>
                </div>
              </div>
              {/* Overlay to simulate map look */}
              <div className="absolute inset-0 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/World_map_blank_without_borders.svg/2000px-World_map_blank_without_borders.svg.png')] opacity-10 bg-cover bg-center" />
            </GlassCard>
          </div>
        </div>
      </section>
    </div>);

}