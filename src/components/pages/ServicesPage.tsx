import React, { useState } from 'react';
import * as Lucide from 'lucide-react';
import { Service } from '../../types';

interface ServicesPageProps {
  services: Service[];
  activeServiceSlug: string;
  setActiveServiceSlug: (slug: string) => void;
  setCurrentPage: (page: string) => void;
  setPreselectedService: (serviceName: string) => void;
}

export default function ServicesPage({ 
  services, 
  activeServiceSlug, 
  setActiveServiceSlug, 
  setCurrentPage,
  setPreselectedService
}: ServicesPageProps) {
  
  // Find currently active service or default to first one
  const activeService = services.find(s => s.slug === activeServiceSlug) || services[0];

  const getIcon = (iconName: string) => {
    const IconComponent = (Lucide as any)[iconName];
    return IconComponent ? <IconComponent className="w-5 h-5" /> : <Lucide.Wrench className="w-5 h-5" />;
  };

  const handleBookService = (serviceName: string) => {
    setPreselectedService(serviceName);
    setCurrentPage('quote');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 sm:py-16 animate-fadeIn text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title */}
        <div className="mb-10 text-left max-w-2xl">
          <span className="text-xs font-bold text-primary-600 uppercase tracking-widest bg-primary-50 px-3 py-1 rounded-full">
            Specialized Solutions Catalogue
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-black text-slate-900 mt-3 leading-tight">
            Our 10 Core Services &amp; Upfront Flat Rates
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm mt-2 leading-relaxed">
            Click on any plumbing service below to explore deep diagnostics, benefits, licensing details, and starting rate guarantees.
          </p>
        </div>

        {/* Master-Detail Split Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* MASTER PANEL: Left Column Navigation List */}
          <div className="lg:col-span-4 bg-white rounded-2xl border border-slate-150 shadow-xs overflow-hidden">
            <span className="block px-5 py-4.5 bg-slate-50 border-b border-slate-150 font-display text-xs font-black uppercase tracking-wider text-slate-700">
              📋 Services Explorer (10 Active)
            </span>
            <div className="divide-y divide-slate-100 max-h-[500px] overflow-y-auto no-scrollbar">
              {services.map((service) => {
                const isActive = service.slug === activeService.slug;
                return (
                  <button
                    key={service.id}
                    onClick={() => {
                      setActiveServiceSlug(service.slug);
                      window.scrollTo({ top: 120, behavior: 'smooth' });
                    }}
                    className={`w-full px-5 py-4 text-left flex items-center justify-between transition-colors focus:outline-none cursor-pointer ${
                      isActive 
                        ? 'bg-primary-50/50 text-primary-600 font-bold border-l-4 border-primary-600' 
                        : 'hover:bg-slate-50 text-slate-700'
                    }`}
                    id={`master-service-btn-${service.slug}`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-1.5 rounded-lg border ${isActive ? 'bg-primary-100 border-primary-200 text-primary-600' : 'bg-slate-50 border-slate-200 text-slate-500'}`}>
                        {getIcon(service.iconName)}
                      </div>
                      <span className="text-xs sm:text-sm tracking-tight">{service.name}</span>
                    </div>
                    {service.emergencyAvailable && (
                      <span className="bg-red-50 text-red-600 font-extrabold text-[9px] uppercase px-1.5 py-0.5 rounded-sm">
                        24/7
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* DETAIL PANEL: Right Column Active Service Overview */}
          <div className="lg:col-span-8 bg-white rounded-2xl border border-slate-150 p-6 sm:p-8 shadow-xs space-y-6">
            
            {/* Detail Header */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-4 pb-5 border-b border-slate-100">
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-primary-600 uppercase tracking-widest bg-primary-50 px-2.5 py-1 rounded-sm">
                    {activeService.category} Service
                  </span>
                  {activeService.emergencyAvailable && (
                    <span className="text-[10px] font-bold text-red-600 uppercase tracking-widest bg-red-50 border border-red-100 px-2.5 py-1 rounded-sm flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-emergency-pulse" />
                      24/7 On-Call
                    </span>
                  )}
                </div>
                <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900 leading-tight">
                  {activeService.name}
                </h2>
              </div>

              {/* Price Callout */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-150/50 text-left shrink-0 sm:text-right">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Est. Dispatch / Base Rate</span>
                <span className="text-xl font-extrabold text-slate-900 block mt-0.5">{activeService.startingPrice}</span>
                <span className="text-[10px] text-emerald-600 font-medium block mt-0.5">✓ No Flat Hidden Fees</span>
              </div>
            </div>

            {/* Description Text */}
            <div className="space-y-4">
              <h3 className="font-display text-sm font-bold text-slate-900 uppercase tracking-wider">
                🛠️ Deep Service Overview &amp; Process
              </h3>
              <p className="text-slate-600 text-xs sm:text-sm leading-relaxed whitespace-pre-line">
                {activeService.fullDescription}
              </p>
            </div>

            {/* Key Service Benefits Checklist */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-slate-50">
              <div className="space-y-3.5">
                <h3 className="font-display text-sm font-bold text-slate-900 uppercase tracking-wider">
                  ✓ Core Benefits You Receive
                </h3>
                <div className="space-y-2.5">
                  {activeService.benefits.map((benefit, bIdx) => (
                    <div key={bIdx} className="flex items-center gap-2.5 text-xs text-slate-700 font-medium">
                      <div className="bg-emerald-50 text-emerald-600 p-0.5 rounded-full">
                        <Lucide.Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                      <span>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3.5 bg-slate-50 p-5 rounded-xl border border-slate-150/50">
                <h3 className="font-display text-sm font-bold text-slate-900 uppercase tracking-wider">
                  📋 The Apex Dispatch Checklist
                </h3>
                <div className="space-y-2.5 text-slate-600 text-xs">
                  <p className="flex items-start gap-1.5">
                    <span className="text-primary-600 font-bold font-mono">1.</span>
                    <span>Clean boot protective covers placed before foot entry.</span>
                  </p>
                  <p className="flex items-start gap-1.5">
                    <span className="text-primary-600 font-bold font-mono">2.</span>
                    <span>Electronic HD camera review to locate precise choke point.</span>
                  </p>
                  <p className="flex items-start gap-1.5">
                    <span className="text-primary-600 font-bold font-mono">3.</span>
                    <span>Complete, upfront written fixed quote presented for approval.</span>
                  </p>
                  <p className="flex items-start gap-1.5">
                    <span className="text-primary-600 font-bold font-mono">4.</span>
                    <span>Execution with water-tight structural parts &amp; complete cleanup.</span>
                  </p>
                </div>
              </div>
            </div>

            {/* Booking Callout */}
            <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4">
              <div className="text-left">
                <span className="text-xs text-slate-500 font-medium block">Ready to book this service?</span>
                <span className="text-xs font-bold text-primary-600">Save $50 instantly on whole-job bookings today!</span>
              </div>
              <button 
                onClick={() => handleBookService(activeService.name)}
                className="w-full sm:w-auto bg-accent-500 hover:bg-accent-600 text-white font-sans font-bold text-sm px-8 py-3.5 rounded-lg shadow-md transition-all text-center flex items-center justify-center gap-2 cursor-pointer"
                id="service-detail-book-btn"
              >
                <Lucide.CalendarDays className="w-4 h-4" />
                Book {activeService.name}
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
