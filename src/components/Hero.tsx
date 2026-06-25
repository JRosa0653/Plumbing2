import React, { useState } from 'react';
import { Phone, CheckCircle, Star, ShieldCheck, Clock, Award, Check } from 'lucide-react';
import { CompanyInfo, Lead, PageContent } from '../types';

interface HeroProps {
  companyInfo: CompanyInfo;
  onSubmitLead: (lead: Omit<Lead, 'id' | 'status' | 'dateSubmitted'>) => void;
  setCurrentPage: (page: string) => void;
  pageContent: PageContent;
}

export default function Hero({ companyInfo, onSubmitLead, setCurrentPage, pageContent }: HeroProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('Emergency Plumbing');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const servicesList = [
    'Emergency Plumbing',
    'Drain Cleaning',
    'Leak Detection',
    'Water Heater Repair & Installation',
    'Pipe Repair & Replacement',
    'Sewer Line Services',
    'Commercial Plumbing',
    'Residential Plumbing',
    'Bathroom Plumbing',
    'Kitchen Plumbing'
  ];

  const handleExpressSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!phone.trim()) {
      setErrorMsg('Please enter your phone number.');
      return;
    }
    
    onSubmitLead({
      type: 'quote',
      name,
      phone,
      email: 'not-provided@express.com',
      serviceNeeded: service,
      propertyType: 'Residential',
      description: 'Submitted via 30-second Homepage Express Quote card.',
      preferredContact: 'Phone',
      preferredDate: new Date().toISOString().split('T')[0]
    });

    setSubmitted(true);
    setName('');
    setPhone('');
    setErrorMsg('');
  };

  return (
    <section className="relative bg-primary-600 overflow-hidden pt-12 pb-20 md:py-24 lg:py-28 text-white">
      {/* Background Graphic Accents */}
      <div className="absolute inset-0 bg-cover bg-center opacity-10 bg-[url('https://images.unsplash.com/photo-1581094288338-2314dddb7eed?auto=format&fit=crop&q=80&w=1200')]" />
      <div className="absolute inset-0 bg-gradient-to-r from-primary-600 via-primary-600/95 to-transparent z-10 pointer-events-none" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500 rounded-full filter blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary-400 rounded-full filter blur-3xl opacity-15 transform -translate-x-1/3 translate-y-1/3" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline and Value Proposition */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-left">
            {/* Google review star rating badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-xs border border-white/20 py-1.5 px-4 rounded-full text-xs text-white">
              <div className="flex gap-0.5 text-accent-500">
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
                <Star className="w-4 h-4 fill-current" />
              </div>
              <span>
                <strong>{pageContent.heroBadgeRating}</strong> Star Rating by <strong>{pageContent.heroBadgeReviewCount}</strong> Local Property Owners
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-extrabold leading-tight tracking-tight text-white">
                {pageContent.heroHeadline} <br />
                <span className="text-accent-500">{pageContent.heroHeadlineAccent}</span>
              </h1>
              <p className="font-sans text-white/90 text-base sm:text-lg md:text-xl max-w-xl leading-relaxed">
                {pageContent.heroSubtitle}
              </p>
            </div>

            {/* Core guarantees grid */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-3.5 max-w-lg">
              <div className="flex items-center gap-2 text-white font-medium">
                <Check className="w-5 h-5 text-accent-500 shrink-0" />
                <span>{pageContent.heroGuarantee1}</span>
              </div>
              <div className="flex items-center gap-2 text-white font-medium">
                <Check className="w-5 h-5 text-accent-500 shrink-0" />
                <span>{pageContent.heroGuarantee2}</span>
              </div>
              <div className="flex items-center gap-2 text-white font-medium">
                <Check className="w-5 h-5 text-accent-500 shrink-0" />
                <span>{pageContent.heroGuarantee3}</span>
              </div>
              <div className="flex items-center gap-2 text-white font-medium">
                <Check className="w-5 h-5 text-accent-500 shrink-0" />
                <span>{pageContent.heroGuarantee4}</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-2">
              <a 
                href={`tel:${companyInfo.emergencyPhone}`}
                className="bg-accent-500 hover:bg-accent-600 text-white font-sans font-bold text-base px-8 py-4 rounded-full shadow-lg transition-all text-center flex items-center justify-center gap-2"
                id="hero-call-cta"
              >
                <Phone className="w-5 h-5 fill-current animate-bounce" />
                Hotline: {companyInfo.emergencyPhone}
              </a>
              <button 
                onClick={() => setCurrentPage('quote')}
                className="bg-white/10 hover:bg-white/20 text-white font-sans font-bold text-base px-8 py-4 rounded-full border border-white/25 transition-colors text-center cursor-pointer"
                id="hero-quote-cta"
              >
                Book General Appointment
              </button>
            </div>

            {/* Trust badge icons row */}
            <div className="pt-6 border-t border-white/10 flex flex-wrap gap-x-6 gap-y-3.5 items-center text-white/70 text-xs tracking-wider uppercase font-mono">
              <span>Trusted Local Partners:</span>
              <div className="flex flex-wrap gap-5 items-center">
                <span className="font-display font-bold text-white">✓ HomeAdvisor Screened</span>
                <span className="font-display font-bold text-white">✓ Google Guaranteed</span>
                <span className="font-display font-bold text-white">✓ BBB A+ Accredited</span>
              </div>
            </div>
          </div>

          {/* Right Column: High-converting Quote Widget */}
          <div className="lg:col-span-5 relative mt-6 lg:mt-0">
            <div className="absolute -inset-1 bg-linear-to-r from-accent-500 to-white rounded-2xl blur-lg opacity-20" />
            
            <div className="relative bg-white rounded-2xl p-8 shadow-2xl border border-slate-100 text-gray-800 text-left" id="express-quote-widget">
              <div className="mb-5">
                <div className="inline-flex items-center gap-1.5 bg-accent-50 text-accent-500 py-1 px-2.5 rounded-sm text-xs font-bold uppercase tracking-wider mb-2">
                  <Clock className="w-3.5 h-3.5" /> Fast Response Guaranteed
                </div>
                <h3 className="text-2xl font-bold mb-1">Request a Free Quote</h3>
                <p className="text-sm text-gray-500 mb-6">Get an estimate in minutes, no obligation.</p>
              </div>

              {submitted ? (
                <div className="bg-primary-50/80 border border-primary-200 p-6 rounded-xl text-center space-y-4 py-12 animate-fadeIn">
                  <div className="bg-primary-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto shadow-md">
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold text-slate-900">Quote Request Received!</h4>
                    <p className="text-xs text-slate-500 mt-2">Our dispatch team is checking local tech schedules. We will call you within 15 minutes to confirm details.</p>
                  </div>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-primary-600 hover:text-primary-500 font-bold underline cursor-pointer"
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleExpressSubmit} className="space-y-4">
                  {errorMsg && (
                    <div className="bg-red-50 border border-red-200 text-red-600 text-xs p-3 rounded-md font-semibold">
                      {errorMsg}
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Name</label>
                      <input 
                        type="text" 
                        placeholder="John Doe"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary-600 outline-none text-sm transition-all text-gray-800"
                        id="express-quote-name"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Phone</label>
                      <input 
                        type="tel" 
                        placeholder="(555) 000-0000"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary-600 outline-none text-sm transition-all text-gray-800"
                        id="express-quote-phone"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-400 uppercase mb-1">Service Needed</label>
                    <select 
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 focus:ring-2 focus:ring-primary-600 outline-none text-sm transition-all text-gray-800 cursor-pointer"
                      id="express-quote-service"
                    >
                      {servicesList.map((s, idx) => (
                        <option key={idx} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div className="pt-2">
                    <button 
                      type="submit"
                      className="w-full bg-primary-600 text-white py-4 rounded-xl font-bold text-lg shadow-lg shadow-blue-200 hover:bg-primary-700 active:scale-[0.98] transition-all cursor-pointer"
                      id="express-quote-submit"
                    >
                      Send Quote Request
                    </button>
                    <span className="block text-center text-[10px] text-slate-400 mt-2.5 font-medium">
                      🔒 Your details are kept private &amp; secure.
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
