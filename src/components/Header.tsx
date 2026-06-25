import React, { useState } from 'react';
import { Phone, Menu, X, ShieldAlert, Settings, Calendar, MapPin } from 'lucide-react';
import { CompanyInfo } from '../types';

interface HeaderProps {
  currentPage: string;
  setCurrentPage: (page: string) => void;
  companyInfo: CompanyInfo;
}

export default function Header({ currentPage, setCurrentPage, companyInfo }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services' },
    { id: 'about', label: 'About Us' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'contact', label: 'Contact Us' }
  ];

  const handleNavClick = (pageId: string) => {
    setCurrentPage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="w-full z-50">
      {/* 24/7 Live Emergency Bar */}
      <div className="bg-primary-600 text-white py-2 px-4 sm:px-8 text-xs sm:text-sm font-medium tracking-wide flex justify-between items-center shadow-xs relative overflow-hidden">
        <div className="absolute inset-0 bg-primary-700 opacity-25 bg-linear-to-r from-transparent via-white/10 to-transparent animate-pulse pointer-events-none" />
        <div className="max-w-7xl mx-auto w-full flex flex-col sm:flex-row justify-between items-center gap-2 z-10">
          <div className="flex items-center gap-2">
            <span className="flex h-2.5 w-2.5 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-500 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent-500"></span>
            </span>
            <span className="flex items-center gap-1 font-sans">
              <ShieldAlert className="w-4 h-4 text-accent-500" />
              <strong>Emergency Services Available 24/7</strong>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden md:inline text-blue-100 flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5" /> Metro City Dispatch Center
            </span>
            <a 
              href={`tel:${companyInfo.emergencyPhone}`} 
              className="bg-accent-500 text-white hover:bg-accent-600 transition px-3.5 py-1 rounded-full text-xs font-bold flex items-center gap-1 shadow-sm"
              id="emergency-top-bar-call"
            >
              <Phone className="w-3 h-3 fill-current" /> {companyInfo.emergencyPhone}
            </a>
          </div>
        </div>
      </div>

      {/* Main Branding Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          {/* Logo */}
          <div 
            onClick={() => handleNavClick('home')} 
            className="flex items-center gap-2 cursor-pointer group"
            id="brand-logo"
          >
            <div className="bg-primary-600 text-white p-2.5 rounded-xl shadow-md group-hover:bg-primary-500 transition-colors">
              <span className="font-display font-black text-xl tracking-tight flex items-center gap-1">
                A<span className="text-accent-500">P</span>EX
              </span>
            </div>
            <div>
              <span className="font-display text-xl font-bold tracking-tight text-primary-600 block leading-tight">
                APEX <span className="text-gray-500 font-light">PLUMBING</span>
              </span>
              <span className="text-xs font-mono text-slate-500 tracking-wider uppercase block leading-none mt-0.5">
                &amp; Drain Services
              </span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8 font-semibold text-gray-600">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`font-sans text-sm transition-colors py-2 relative ${
                  currentPage === item.id 
                    ? 'text-primary-600' 
                    : 'text-gray-600 hover:text-primary-600'
                }`}
                id={`nav-${item.id}`}
              >
                {item.label}
                {currentPage === item.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-600 rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Desktop CTA / Contact Box */}
          <div className="hidden lg:flex items-center gap-5">
            <div className="text-right">
              <span className="text-xs text-slate-500 font-medium block">Talk to a Master Plumber</span>
              <a 
                href={`tel:${companyInfo.phone}`} 
                className="font-display text-lg font-bold text-primary-600 hover:text-primary-500 flex items-center gap-1 justify-end leading-none"
                id="header-phone-link"
              >
                <Phone className="w-4 h-4 fill-primary-600 text-primary-600" />
                {companyInfo.phone}
              </a>
            </div>
            
            <button
              onClick={() => handleNavClick('quote')}
              className="bg-accent-500 hover:bg-accent-600 text-white px-6 py-2.5 rounded-full font-bold transition-colors shadow-sm cursor-pointer"
              id="header-quote-cta"
            >
              <Calendar className="w-4 h-4 inline-block mr-1.5 align-text-bottom" />
              Request Quote
            </button>
          </div>

          {/* Mobile Right Bar */}
          <div className="flex items-center gap-2 lg:hidden">
            {/* Emergency fast call for mobile */}
            <a 
              href={`tel:${companyInfo.emergencyPhone}`} 
              className="bg-red-600 hover:bg-red-700 text-white p-2 rounded-lg shadow-md flex items-center justify-center"
              title="Emergency Call"
              id="mobile-header-emergency-call"
            >
              <Phone className="w-4 h-4 fill-current" />
            </a>

            {/* Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-slate-700 hover:text-slate-900 focus:outline-none"
              id="mobile-menu-toggler"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Panel */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-slate-200 shadow-lg px-4 py-6 space-y-4 animate-fadeIn absolute left-0 right-0 z-50">
          <div className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`p-3 rounded-lg text-sm font-semibold transition-colors text-left ${
                  currentPage === item.id 
                    ? 'bg-primary-50 text-primary-600 font-bold' 
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
                id={`mobile-nav-${item.id}`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col gap-3">
            <div className="flex justify-between items-center bg-slate-50 p-3 rounded-lg">
              <div>
                <span className="text-xs text-slate-500 font-medium block">Standard Services</span>
                <span className="font-display font-bold text-slate-950 text-sm">{companyInfo.phone}</span>
              </div>
              <a 
                href={`tel:${companyInfo.phone}`} 
                className="bg-primary-600 text-white p-2.5 rounded-full hover:bg-primary-500"
                id="mobile-nav-call-standard"
              >
                <Phone className="w-4 h-4 fill-current" />
              </a>
            </div>

            <button
              onClick={() => handleNavClick('quote')}
              className="w-full bg-accent-500 hover:bg-accent-600 text-white py-3.5 rounded-lg font-bold text-center text-sm shadow-md block"
              id="mobile-nav-quote-cta"
            >
              Book Free Estimate &amp; Save $50
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
