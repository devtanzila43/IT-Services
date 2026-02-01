import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Menu,
  X,
  ChevronDown,
  Code,
  Monitor,
  Palette,
  Megaphone,
  Calendar,
  BarChart } from
'lucide-react';
import { Button } from './ui/Button';
export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsServicesOpen(false);
  }, [location]);
  const services = [
  {
    name: 'Website Development',
    icon: <Code className="w-5 h-5" />,
    path: '/services/website-development',
    desc: 'Custom high-performance websites'
  },
  {
    name: 'Designing Services',
    icon: <Palette className="w-5 h-5" />,
    path: '/services/designing',
    desc: 'UI/UX and brand identity'
  },
  {
    name: 'Digital Marketing',
    icon: <Megaphone className="w-5 h-5" />,
    path: '/services/digital-marketing',
    desc: 'SEO, SEM, and social growth'
  },
  {
    name: 'Events & Consulting',
    icon: <Calendar className="w-5 h-5" />,
    path: '/services/events-consulting',
    desc: 'Strategic planning and execution'
  },
  {
    name: 'Analytics & QA',
    icon: <BarChart className="w-5 h-5" />,
    path: '/services/analytics-qa',
    desc: 'Data insights and quality assurance'
  }];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/80 backdrop-blur-xl border-b border-white/10 py-4' : 'bg-transparent py-6'}`}>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:shadow-blue-500/50 transition-all">
              E
            </div>
            <span className="text-xl font-bold font-poppins tracking-tight text-white">
              Excellence<span className="text-cyan-400">Code</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors">

              Home
            </Link>
            <Link
              to="/why-choose-us"
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors">

              Why Choose Us
            </Link>

            {/* Services Dropdown */}
            <div className="relative group">
              <button className="flex items-center space-x-1 text-sm font-medium text-slate-300 hover:text-white transition-colors py-2">
                <span>Services</span>
                <ChevronDown className="w-4 h-4 group-hover:rotate-180 transition-transform" />
              </button>

              {/* Mega Menu */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-[600px] pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top">
                <div className="bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 shadow-2xl grid grid-cols-2 gap-4">
                  {services.map((service) =>
                  <Link
                    key={service.path}
                    to={service.path}
                    className="flex items-start space-x-4 p-3 rounded-xl hover:bg-white/5 transition-colors group/item">

                      <div className="p-2 rounded-lg bg-white/5 text-cyan-400 group-hover/item:bg-cyan-500/20 transition-colors">
                        {service.icon}
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white group-hover/item:text-cyan-400 transition-colors">
                          {service.name}
                        </h4>
                        <p className="text-xs text-slate-400 mt-1">
                          {service.desc}
                        </p>
                      </div>
                    </Link>
                  )}
                  <Link
                    to="/services"
                    className="col-span-2 mt-2 text-center text-sm font-medium text-cyan-400 hover:text-cyan-300 py-2 border-t border-white/10">

                    View All Services →
                  </Link>
                </div>
              </div>
            </div>

            <Link
              to="/contact"
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors">

              Contact
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link to="/contact">
              <Button variant="primary" size="sm">
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-slate-300 hover:text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>

            {isMobileMenuOpen ?
            <X className="w-6 h-6" /> :

            <Menu className="w-6 h-6" />
            }
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen &&
      <div className="md:hidden absolute top-full left-0 right-0 bg-slate-900 border-b border-white/10 p-4 shadow-2xl animate-in slide-in-from-top-5">
          <div className="flex flex-col space-y-4">
            <Link
            to="/"
            className="text-base font-medium text-slate-300 hover:text-white p-2">

              Home
            </Link>
            <Link
            to="/why-choose-us"
            className="text-base font-medium text-slate-300 hover:text-white p-2">

              Why Choose Us
            </Link>

            <div>
              <button
              onClick={() => setIsServicesOpen(!isServicesOpen)}
              className="flex items-center justify-between w-full text-base font-medium text-slate-300 hover:text-white p-2">

                <span>Services</span>
                <ChevronDown
                className={`w-4 h-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />

              </button>

              {isServicesOpen &&
            <div className="pl-4 mt-2 space-y-2 border-l border-white/10 ml-2">
                  {services.map((service) =>
              <Link
                key={service.path}
                to={service.path}
                className="block text-sm text-slate-400 hover:text-cyan-400 py-2">

                      {service.name}
                    </Link>
              )}
                  <Link
                to="/services"
                className="block text-sm text-cyan-400 py-2 font-medium">

                    View All Services
                  </Link>
                </div>
            }
            </div>

            <Link
            to="/contact"
            className="text-base font-medium text-slate-300 hover:text-white p-2">

              Contact
            </Link>

            <div className="pt-4">
              <Link to="/contact" className="block w-full">
                <Button variant="primary" className="w-full">
                  Get Started
                </Button>
              </Link>
            </div>
          </div>
        </div>
      }
    </header>);

}