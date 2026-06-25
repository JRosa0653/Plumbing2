import React, { useState } from 'react';
import * as Lucide from 'lucide-react';
import { Service, CompanyInfo } from '../types';

interface FeaturedServicesProps {
  services: Service[];
  onSelectService: (serviceSlug: string) => void;
  setCurrentPage: (page: string) => void;
  companyInfo: CompanyInfo;
}

export default function FeaturedServices({ services, onSelectService, setCurrentPage, companyInfo }: FeaturedServicesProps) {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Emergency', 'Maintenance', 'Diagnostics', 'Installation', 'Repairs', 'Commercial', 'Residential'];

  const filteredServices = activeCategory === 'All' 
    ? services 
    : services.filter(s => s.category === activeCategory);

  // Helper to lookup Lucide icons dynamically
  const getIcon = (iconName: string) => {
    const IconComponent = (Lucide as any)[iconName];
    return IconComponent ? <IconComponent className="w-6 h-6 text-primary-600" /> : <Lucide.Wrench className="w-6 h-6 text-primary-600" />;
  };

  return (
    <section className="py-20 bg-gray-50 border-b border-gray-100" id="services-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-4">
          <span className="text-xs font-bold text-primary-600 uppercase tracking-widest bg-primary-50 px-3 py-1 rounded-full">
            Specialized Plumbing Excellence
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-950 leading-tight">
            Our 10 Core Plumbing &amp; Drain Services
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            From acoustic diagnostic leak detection to high-volume commercial grease trap clearing, our local master plumbers handle it all with upfront fixed quotes and lifetime craftsmanship guarantees.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap gap-2 justify-center mb-10 overflow-x-auto pb-2 no-scrollbar">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(cat)}
              className={`px-4.5 py-2.5 rounded-full text-xs font-bold transition-all border whitespace-nowrap cursor-pointer ${
                activeCategory === cat
                  ? 'bg-primary-600 border-primary-600 text-white shadow-md'
                  : 'bg-white border-gray-200 text-gray-600 hover:border-gray-300'
              }`}
              id={`service-filter-${cat.toLowerCase()}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredServices.map((service) => (
            <div 
              key={service.id}
              className="bg-white rounded-2xl border border-gray-100 p-6 flex flex-col justify-between hover:shadow-xl hover:border-gray-200 transition-all duration-300 relative"
              id={`service-card-${service.slug}`}
            >
              {/* Emergency Ribbon */}
              {service.emergencyAvailable && (
                <span className="absolute top-4 right-4 bg-red-50 text-red-600 border border-red-200 text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-sm flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-emergency-pulse" />
                  24/7 Live
                </span>
              )}

              <div className="space-y-4">
                {/* Icon Circle */}
                <div className="bg-primary-50 w-12 h-12 rounded-xl flex items-center justify-center border border-primary-100">
                  {getIcon(service.iconName)}
                </div>

                <div className="space-y-2">
                  <h3 className="font-display text-lg font-bold text-gray-900 hover:text-primary-600 transition-colors cursor-pointer" onClick={() => onSelectService(service.slug)}>
                    {service.name}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">
                    {service.shortDescription}
                  </p>
                </div>

                {/* Key Benefits Bulletpoints */}
                <ul className="space-y-1.5 pt-2 border-t border-gray-50">
                  {service.benefits.slice(0, 3).map((benefit, bIdx) => (
                    <li key={bIdx} className="text-xs text-gray-600 flex items-center gap-2 font-medium">
                      <Lucide.CheckCircle2 className="w-3.5 h-3.5 text-accent-500 shrink-0" />
                      <span className="truncate">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Price & Booking Trigger */}
              <div className="pt-5 mt-5 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Est. Pricing</span>
                  <span className="text-sm font-extrabold text-gray-900">{service.startingPrice}</span>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => onSelectService(service.slug)}
                    className="px-3.5 py-2.5 rounded-lg text-xs font-semibold text-primary-600 hover:bg-primary-50 transition-colors cursor-pointer"
                  >
                    Read Details
                  </button>
                  <button 
                    onClick={() => {
                      setCurrentPage('quote');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="bg-primary-600 hover:bg-primary-700 text-white font-bold text-xs px-4 py-2.5 rounded-lg shadow-sm transition-colors flex items-center gap-1 cursor-pointer"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dynamic CTA box below services */}
        <div className="bg-primary-600 text-white rounded-2xl mt-16 p-8 md:p-12 text-left relative overflow-hidden border-none shadow-xl">
          <div className="absolute inset-0 bg-cover bg-center opacity-10 bg-[url('https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=600')]" />
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-3">
              <span className="text-xs font-bold text-accent-500 uppercase tracking-widest font-mono">
                ✓ Commercial &amp; Residential Projects Covered
              </span>
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                Don&apos;t See Your Specific Plumbing Issue Listed Above?
              </h3>
              <p className="text-blue-100 text-xs sm:text-sm max-w-2xl leading-relaxed">
                No worries! We handle custom remodeling installations, commercial medical-gas certified system fit-outs, heavy-duty boiler maintenance, and storm drainage layouts. Contact our local master plumbers for a custom walkthrough.
              </p>
            </div>
            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3.5 lg:justify-end">
              <button 
                onClick={() => setCurrentPage('contact')}
                className="bg-white/10 border border-white/20 hover:bg-white/20 text-white font-bold text-sm px-6 py-3.5 rounded-full transition-all text-center whitespace-nowrap cursor-pointer"
              >
                Inquire Online
              </button>
              <a 
                href={`tel:${companyInfo.phone}`}
                className="bg-accent-500 hover:bg-accent-600 text-white font-bold text-sm px-6 py-3.5 rounded-full shadow-md transition-all text-center whitespace-nowrap flex items-center justify-center gap-1.5"
              >
                <Lucide.Phone className="w-4 h-4 fill-current" />
                Call Office Now
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
