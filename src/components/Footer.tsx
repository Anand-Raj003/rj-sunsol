import React from 'react';
import { Sun, Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin } from 'lucide-react';

export default function Footer() {
  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // Header height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const quickLinks = [
    { name: 'About Us', id: 'excellence' },
    { name: 'Our Projects', id: 'services' },
    { name: 'Sustainability', id: 'impact' },
    { name: 'Careers', id: 'top' },
    { name: 'Contact Us', id: 'top' },
  ];

  const servicesLinks = [
    { name: 'Utility Scale EPC', id: 'services' },
    { name: 'Rooftop Solar', id: 'services' },
    { name: 'O&M Services', id: 'services' },
    { name: 'Open Access', id: 'services' },
    { name: 'Solar Pumping', id: 'services' },
  ];

  return (
    <footer className="bg-slate-900 text-white pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-16 mb-20">
          {/* Company Info */}
          <div className="flex flex-col gap-8">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center overflow-hidden p-1.5 shadow-lg shadow-white/5">
                <img 
                  src="/logo.png" 
                  alt="RJ Sunsol" 
                  className="w-full h-full object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
              <span className="font-bold text-2xl tracking-tight">RJ SUNSOL</span>
            </div>
            <p className="text-slate-400 leading-relaxed text-base">
              Leading the transition to sustainable energy through innovative solar EPC solutions. Powering India's future, one project at a time.
            </p>
            <div className="flex gap-5">
              {[
                { Icon: Facebook, label: 'Facebook' },
                { Icon: Twitter, label: 'Twitter' },
                { Icon: Linkedin, label: 'LinkedIn' },
                { Icon: Instagram, label: 'Instagram' }
              ].map(({ Icon, label }, i) => (
                <a key={i} href="#top" onClick={(e) => scrollToSection(e, 'top')} aria-label={label} className="w-11 h-11 rounded-xl bg-white/5 flex items-center justify-center hover:bg-primary hover:scale-110 transition-all duration-300 border border-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:pl-8">
            <h4 className="text-xl font-bold mb-8 relative inline-block">
              Quick Links
              <div className="absolute -bottom-2 left-0 w-12 h-1 bg-primary rounded-full" />
            </h4>
            <ul className="space-y-5 text-slate-400">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a href={`#${link.id}`} onClick={(e) => scrollToSection(e, link.id)} className="hover:text-primary hover:translate-x-2 inline-block transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm px-1 -mx-1">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:pl-4">
            <h4 className="text-xl font-bold mb-8 relative inline-block">
              Our Services
              <div className="absolute -bottom-2 left-0 w-12 h-1 bg-primary rounded-full" />
            </h4>
            <ul className="space-y-5 text-slate-400">
              {servicesLinks.map((link) => (
                <li key={link.name}>
                  <a href={`#${link.id}`} onClick={(e) => scrollToSection(e, link.id)} className="hover:text-primary hover:translate-x-2 inline-block transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm px-1 -mx-1">{link.name}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-bold mb-8 relative inline-block">
              Contact Us
              <div className="absolute -bottom-2 left-0 w-12 h-1 bg-primary rounded-full" />
            </h4>
            <ul className="space-y-7 text-slate-400">
              <li className="flex gap-5 items-start">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-primary" />
                </div>
                <span className="pt-1">123 Solar Plaza, Energy District, Mumbai, Maharashtra 400001</span>
              </li>
              <li className="flex gap-5 items-center">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <span>+91 123 456 7890</span>
              </li>
              <li className="flex gap-5 items-center">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <span>info@rjsunsol.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-slate-500">
          <p>© 2026 RJ Sunsol Green Energy. All rights reserved.</p>
          <div className="flex gap-10">
            <a href="#top" onClick={(e) => scrollToSection(e, 'top')} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm px-1 -mx-1">Privacy Policy</a>
            <a href="#top" onClick={(e) => scrollToSection(e, 'top')} className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm px-1 -mx-1">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
