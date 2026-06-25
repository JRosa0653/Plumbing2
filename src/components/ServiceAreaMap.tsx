import React, { useState } from 'react';
import { MapPin, Search, Check, AlertTriangle, Phone, ShieldCheck } from 'lucide-react';
import { CompanyInfo } from '../types';

interface ServiceAreaMapProps {
  companyInfo: CompanyInfo;
  setCurrentPage: (page: string) => void;
}

export default function ServiceAreaMap({ companyInfo, setCurrentPage }: ServiceAreaMapProps) {
  const [zipInput, setZipInput] = useState('');
  const [checkResult, setCheckResult] = useState<'success' | 'fail' | null>(null);
  const [matchedArea, setMatchedArea] = useState<{ city: string; responseTime: string } | null>(null);

  const handleZipCheck = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanZip = zipInput.trim();
    if (!cleanZip) return;

    const matched = companyInfo.serviceAreas.find(
      area => area.zipCode === cleanZip || area.city.toLowerCase() === cleanZip.toLowerCase()
    );

    if (matched) {
      setMatchedArea(matched);
      setCheckResult('success');
    } else {
      setCheckResult('fail');
      setMatchedArea(null);
    }
  };

  return (
    <section className="py-20 bg-gray-50 border-b border-gray-100" id="service-areas-section">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Interactive Check & List */}
          <div className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <span className="text-xs font-bold text-primary-600 uppercase tracking-widest bg-primary-50 px-3 py-1 rounded-full">
                Locally Owned &amp; Operated
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-gray-950 leading-tight">
                Our Metro City Service Area
              </h2>
              <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
                We keep multiple dispatch trucks fully stocked and stationed across key neighborhoods in Metro City. This decentralized fleet strategy allows us to maintain a under-45-minute response rate for all emergency plumbing calls.
              </p>
            </div>

            {/* ZIP code search widget */}
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-xs max-w-xl">
              <h3 className="font-display text-sm font-bold text-gray-950 mb-3 uppercase tracking-wider">
                🔍 Check Your Dispatch Coverage
              </h3>
              <p className="text-xs text-gray-500 mb-4">
                Enter your 5-digit zip code or city name below to verify if an active Apex Plumbing truck is in your neighborhood right now.
              </p>

              <form onSubmit={handleZipCheck} className="flex gap-2.5">
                <input 
                  type="text"
                  placeholder="e.g. 90210 or Oakridge"
                  value={zipInput}
                  onChange={(e) => setZipInput(e.target.value)}
                  className="bg-gray-50 border border-gray-200 rounded-full px-5 py-3 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all w-full font-mono text-gray-800"
                  id="zip-search-input"
                />
                <button 
                  type="submit"
                  className="bg-primary-600 hover:bg-primary-500 text-white font-bold text-sm px-6 py-3 rounded-full shadow-sm transition-colors flex items-center gap-1 shrink-0 cursor-pointer"
                  id="zip-search-submit"
                >
                  <Search className="w-4 h-4" />
                  Check
                </button>
              </form>

              {/* Success Result */}
              {checkResult === 'success' && matchedArea && (
                <div className="mt-5 bg-emerald-50 border border-emerald-200 p-4 rounded-xl space-y-3 animate-fadeIn text-left">
                  <div className="flex items-center gap-2">
                    <div className="bg-emerald-500 text-white p-1 rounded-full">
                      <Check className="w-4 h-4 stroke-[3]" />
                    </div>
                    <span className="font-display text-sm font-bold text-slate-900">
                      Congratulations! You Are In Our Active Zone!
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed pl-7">
                    We currently have <strong>2 trucks</strong> active near <strong>{matchedArea.city} ({zipInput})</strong>. Estimated emergency dispatch response time: <strong>{matchedArea.responseTime}</strong>.
                  </p>
                  <div className="pl-7 pt-1 flex gap-3">
                    <button 
                      onClick={() => {
                        setCurrentPage('quote');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold px-4 py-2 rounded-md shadow-xs transition-colors"
                    >
                      Book Dispatch Now
                    </button>
                    <a 
                      href={`tel:${companyInfo.emergencyPhone}`}
                      className="text-emerald-700 hover:text-emerald-800 text-xs font-bold flex items-center gap-1"
                    >
                      Or Call {companyInfo.emergencyPhone}
                    </a>
                  </div>
                </div>
              )}

              {/* Fail Result */}
              {checkResult === 'fail' && (
                <div className="mt-5 bg-amber-50 border border-amber-200 p-4 rounded-xl space-y-3 animate-fadeIn text-left">
                  <div className="flex items-center gap-2">
                    <div className="bg-amber-500 text-white p-1 rounded-full">
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                    <span className="font-display text-sm font-bold text-slate-900">
                      Outside Active Standard Zone
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed pl-7">
                    We do not have a standard active route scheduled in <strong>&ldquo;{zipInput}&rdquo;</strong> today. However, we often dispatch master technicians to adjacent areas! Contact our office to check schedule openings.
                  </p>
                  <div className="pl-7 pt-1">
                    <a 
                      href={`tel:${companyInfo.phone}`}
                      className="bg-amber-600 hover:bg-amber-700 text-white text-xs font-bold px-4 py-2 rounded-md shadow-xs transition-colors inline-block"
                    >
                      Call Office: {companyInfo.phone}
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Visual Coverage Details Grid */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-white rounded-2xl p-6 border border-slate-100 shadow-sm">
              <h3 className="font-display text-md font-bold text-slate-900 mb-4 flex items-center gap-1.5">
                <MapPin className="text-primary-600 w-5 h-5" />
                Local Neighborhood Coverage &amp; Response
              </h3>
              
              <div className="divide-y divide-slate-100">
                {companyInfo.serviceAreas.map((area, idx) => (
                  <div key={idx} className="py-3.5 flex justify-between items-center text-xs">
                    <div>
                      <span className="font-bold text-slate-900 text-sm block">{area.city}</span>
                      <span className="text-slate-400 font-mono tracking-wider">Postal ZIP: {area.zipCode}</span>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">Avg. Response</span>
                      <span className="font-bold text-primary-600">{area.responseTime}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 mt-4 border-t border-slate-100 flex items-center gap-2 text-[10px] text-slate-500 font-medium">
                <ShieldCheck className="w-4 h-4 text-primary-600" />
                <span>All routes are operated by licensed, clean-boot, background-checked plumbers.</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
