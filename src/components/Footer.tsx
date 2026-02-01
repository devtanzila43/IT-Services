import React from 'react';
import { Link } from 'react-router-dom';
import {
  Facebook,
  Instagram,
  Mail,
  Phone,
  MapPin,
  ArrowRight } from
'lucide-react';
export function Footer() {
  return (
    <footer className="bg-slate-950 pt-20 pb-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Column */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold text-lg">
                E
              </div>
              <span className="text-xl font-bold font-poppins text-white">
                Excellence<span className="text-cyan-400">Code</span>
              </span>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Transforming businesses through innovative digital solutions. We
              build the future of your brand with cutting-edge technology and
              design.
            </p>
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

          {/* Services Column */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Our Services</h3>
            <ul className="space-y-4">
              {[
              {
                name: 'Website Development',
                path: '/services/website-development'
              },
              {
                name: 'Designing Services',
                path: '/services/designing'
              },
              {
                name: 'Digital Marketing',
                path: '/services/digital-marketing'
              },
              {
                name: 'Events & Consulting',
                path: '/services/events-consulting'
              },
              {
                name: 'Analytics & QA',
                path: '/services/analytics-qa'
              }].
              map((item) =>
              <li key={item.path}>
                  <Link
                  to={item.path}
                  className="text-slate-400 hover:text-cyan-400 transition-colors text-sm flex items-center group">

                    <span className="w-0 group-hover:w-2 h-0.5 bg-cyan-400 mr-0 group-hover:mr-2 transition-all duration-300"></span>
                    {item.name}
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Contact Us</h3>
            <ul className="space-y-6">
              <li className="flex items-start space-x-3 text-slate-400 text-sm">
                <MapPin className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                <span>
                  706 Sobha Ivory 2, Alama'al Street,
                  <br />
                  Business Bay, Dubai, UAE
                </span>
              </li>
              <li className="flex items-center space-x-3 text-slate-400 text-sm">
                <Phone className="w-5 h-5 text-cyan-400 shrink-0" />
                <a
                  href="tel:+971552440610"
                  className="hover:text-white transition-colors">

                  +971 55 244 0610
                </a>
              </li>
              <li className="flex items-center space-x-3 text-slate-400 text-sm">
                <Mail className="w-5 h-5 text-cyan-400 shrink-0" />
                <a
                  href="mailto:info@excellencecode.com"
                  className="hover:text-white transition-colors">

                  info@excellencecode.com
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h3 className="text-white font-bold text-lg mb-6">Newsletter</h3>
            <p className="text-slate-400 text-sm mb-4">
              Subscribe to our newsletter for the latest updates and tech
              insights.
            </p>
            <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all" />

              </div>
              <button className="w-full bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-semibold py-3 rounded-lg text-sm hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center">
                Subscribe <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-slate-500 text-sm text-center md:text-left mb-4 md:mb-0">
            © 2026 Excellence Code Marketing Services LLC. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-slate-500">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Sitemap
            </a>
          </div>
        </div>
      </div>
    </footer>);

}