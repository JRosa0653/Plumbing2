import React from 'react';
import { Phone, Mail, MapPin, Clock, ShieldCheck, Heart, ExternalLink, MessageCircle } from 'lucide-react';
import { CompanyInfo } from '../types';

interface FooterProps {
  setCurrentPage: (page: string) => void;
  companyInfo: CompanyInfo;
}

export default function Footer({ setCurrentPage, companyInfo }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (pageId: string) => {
    setCurrentPage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Structured Data Schema markup for LocalBusiness SEO
  const schemaMarkup = {
    "@context": "https://schema.org",
    "@type": "PlumbingService",
    "name": companyInfo.name,
    "image": "https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=600",
    "@id": "https://apexplumbinglocal.com/#plumbing-service",
    "url": "https://apexplumbinglocal.com",
    "telephone": companyInfo.phone,
    "priceRange": "$$",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "1420 Hydrant Lane, Suite A",
      "addressLocality": "Metro City",
      "addressRegion": "MC",
      "postalCode": "90210",
      "addressCountry": "US"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 34.0522,
      "longitude": -118.2437
    },
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        "opens": "07:00",
        "closes": "19:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Saturday"],
        "opens": "08:00",
        "closes": "17:00"
      },
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Sunday"],
        "opens": "09:00",
        "closes": "15:00"
      }
    ],
    "areaServed": companyInfo.serviceAreas.map(area => ({
      "@type": "AdministrativeArea",
      "name": area.city
    }))
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t-4 border-primary-600">
      {/* Injecting LocalBusiness Schema.org Script dynamically for search engines */}
      <script 
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaMarkup) }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* About & Trust Columns */}
        <div className="space-y-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNavClick('home')}>
            <div className="bg-primary-600 text-white p-2.5 rounded-xl">
              <span className="font-display font-black text-lg tracking-tight">
                A<span className="text-accent-500">P</span>EX
              </span>
            </div>
            <div>
              <span className="font-display text-xl font-bold tracking-tight text-white block leading-tight">
                APEX <span className="text-gray-400 font-light">PLUMBING</span>
              </span>
              <span className="text-xs font-mono text-slate-400 tracking-wider uppercase block mt-0.5">
                &amp; Drain Services
              </span>
            </div>
          </div>
          
          <p className="text-sm text-slate-400 leading-relaxed">
            Professional, conversion-driven home and commercial plumbing solutions. Family-owned, locally operated, and dedicated to fast response times and upfront pricing.
          </p>

          <div className="pt-2">
            <span className="text-xs font-bold text-slate-400 block uppercase tracking-wider mb-2">Our Credentials</span>
            <div className="flex flex-wrap gap-2">
              <span className="bg-slate-800 text-xs px-2.5 py-1 rounded-sm border border-slate-700 text-slate-200 font-medium">
                {companyInfo.licenseNumber}
              </span>
              <span className="bg-slate-800 text-xs px-2.5 py-1 rounded-sm border border-slate-700 text-slate-200 font-medium flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5 text-accent-500" /> Fully Insured ($2M)
              </span>
            </div>
          </div>
        </div>

        {/* Quick Links Column */}
        <div>
          <h3 className="font-display text-white font-bold text-md tracking-wider uppercase mb-5 pb-2 border-b border-slate-800">
            Quick Navigation
          </h3>
          <ul className="space-y-3.5 text-sm">
            <li>
              <button 
                onClick={() => handleNavClick('home')} 
                className="hover:text-primary-500 transition-colors flex items-center gap-1.5"
              >
                Homepage &amp; Live Emergency
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('services')} 
                className="hover:text-primary-500 transition-colors flex items-center gap-1.5"
              >
                Our 10 Specialized Services
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('about')} 
                className="hover:text-primary-500 transition-colors flex items-center gap-1.5"
              >
                About Our Expert Plumbers
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('testimonials')} 
                className="hover:text-primary-500 transition-colors flex items-center gap-1.5"
              >
                Customer Before/After Reviews
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('contact')} 
                className="hover:text-primary-500 transition-colors flex items-center gap-1.5"
              >
                Contact &amp; Request Callback
              </button>
            </li>
            <li>
              <button 
                onClick={() => handleNavClick('quote')} 
                className="text-accent-500 font-bold hover:text-accent-600 transition-colors flex items-center gap-1.5"
              >
                Get a Free Price Estimate
              </button>
            </li>
          </ul>
        </div>

        {/* Core Services Column */}
        <div>
          <h3 className="font-display text-white font-bold text-md tracking-wider uppercase mb-5 pb-2 border-b border-slate-800">
            Featured Services
          </h3>
          <ul className="space-y-3.5 text-sm text-slate-400">
            <li className="hover:text-white transition-colors cursor-pointer" onClick={() => handleNavClick('services')}>
              • 24/7 Burst &amp; Flood Emergency
            </li>
            <li className="hover:text-white transition-colors cursor-pointer" onClick={() => handleNavClick('services')}>
              • High-Pressure Hydro Drain Cleaning
            </li>
            <li className="hover:text-white transition-colors cursor-pointer" onClick={() => handleNavClick('services')}>
              • Acoustic Slab Leak Detection
            </li>
            <li className="hover:text-white transition-colors cursor-pointer" onClick={() => handleNavClick('services')}>
              • Tankless Water Heater Installs
            </li>
            <li className="hover:text-white transition-colors cursor-pointer" onClick={() => handleNavClick('services')}>
              • No-Dig Trenchless Sewer Liners
            </li>
            <li className="hover:text-white transition-colors cursor-pointer" onClick={() => handleNavClick('services')}>
              • High-Volume Grease Trap Servicing
            </li>
          </ul>
        </div>

        {/* Contact and Social Column */}
        <div className="space-y-5">
          <h3 className="font-display text-white font-bold text-md tracking-wider uppercase mb-2 pb-2 border-b border-slate-800">
            Contact Local Dispatch
          </h3>
          <ul className="space-y-3.5 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" />
              <span className="text-slate-400 text-xs leading-relaxed">
                {companyInfo.address}
              </span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-5 h-5 text-primary-500 shrink-0" />
              <a href={`tel:${companyInfo.phone}`} className="hover:text-white transition-colors font-semibold font-mono">
                {companyInfo.phone} (Office)
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-5 h-5 text-red-500 shrink-0 animate-pulse" />
              <a href={`tel:${companyInfo.emergencyPhone}`} className="text-red-400 hover:text-red-500 transition-colors font-bold font-mono">
                {companyInfo.emergencyPhone} (24/7 Hotline)
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-5 h-5 text-primary-500 shrink-0" />
              <a href={`mailto:${companyInfo.email}`} className="hover:text-white transition-colors text-xs font-mono">
                {companyInfo.email}
              </a>
            </li>
            <li className="flex items-start gap-2.5">
              <Clock className="w-5 h-5 text-primary-500 shrink-0 mt-0.5" />
              <div className="text-slate-400 text-xs leading-relaxed space-y-0.5">
                <p>Mon-Fri: {companyInfo.hours.weekdays}</p>
                <p>Sat: {companyInfo.hours.saturday}</p>
                <p>Sun: {companyInfo.hours.sunday}</p>
              </div>
            </li>
          </ul>

          {/* Quick WhatsApp Connect */}
          <div className="pt-2">
            <a 
              href={`https://wa.me/${companyInfo.phone.replace(/[^0-9]/g, '')}`} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-sans font-bold text-xs px-4 py-2.5 rounded-lg shadow-md transition-all w-full justify-center"
              id="whatsapp-footer-link"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              WhatsApp Instant Chat
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="flex items-center justify-center gap-1.5">
          &copy; {currentYear} {companyInfo.name}. All rights reserved. Made with <Heart className="w-3 h-3 text-accent-500 fill-accent-500" /> for the community.
        </p>
        <div className="flex gap-4">
          <a href="#privacy" className="hover:text-slate-300 transition-colors">Privacy Policy</a>
          <a href="#terms" className="hover:text-slate-300 transition-colors">Terms of Service</a>
          <button onClick={() => handleNavClick('admin')} className="text-slate-500 hover:text-slate-300 flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-slate-500" /> Authorized Plumber Log In <ExternalLink className="w-3 h-3" />
          </button>
        </div>
      </div>
    </footer>
  );
}
