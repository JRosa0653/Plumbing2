import React, { useState } from 'react';
import { ChevronDown, HelpCircle, ArrowRight } from 'lucide-react';

export default function FAQSection({ setCurrentPage }: { setCurrentPage: (page: string) => void }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs = [
    {
      q: 'What qualifies as a plumbing emergency?',
      a: 'A plumbing emergency is any issue that threatens active property damage or compromises basic sanitation. This includes burst copper pipes, actively spraying water lines, overflowing toilets, severe sewer line backups into your tubs or sinks, slab leaks, or having zero running water in your entire property. If you are experiencing any of these, call our 24/7 hotline immediately for sub-45-minute dispatch.'
    },
    {
      q: 'Do you charge by the hour or by the job?',
      a: 'We charge exclusively by the job, utilizing a flat-rate upfront pricing schedule. Unlike other plumbers who drag out the clock on hourly billing, our technician will diagnose your issue and write a complete, fixed-price quote BEFORE starting any repair. The price we write down is the price you pay—even if the job takes longer than we originally estimated.'
    },
    {
      q: 'Are your plumbers licensed, bonded, and insured?',
      a: 'Yes, 100%. All Apex plumbers are fully background-checked, drug-screened, and carry comprehensive municipal licenses (under license number LIC #PL-98274A). We carry $2,000,000 in general commercial liability coverage and full workers\' compensation insurance to guarantee complete peace of mind while we are in your home.'
    },
    {
      q: 'Can I upload photos of my plumbing issue to get a remote estimate?',
      a: 'Absolutely! This is one of our most popular and convenient customer features. If you click on the "Book Free Estimate" button, you can describe your issue and upload high-resolution photos of your leaky faucet, water heater brand plate, or broken pipe. Our master plumbers review these photos to pre-diagnose and often provide a reliable fixed-rate estimate remotely.'
    },
    {
      q: 'Do you provide commercial plumbing services?',
      a: 'Yes, we have a dedicated team for commercial property maintenance. We service local restaurants, offices, retail malls, and apartment complexes in Metro City. Our commercial services include high-volume commercial grease trap clearing, annual backflow preventer testing and certification, restroom renovations, and custom commercial water filtration installations.'
    }
  ];

  const toggleAccordion = (idx: number) => {
    setOpenIdx(openIdx === idx ? null : idx);
  };

  return (
    <section className="py-20 bg-white border-b border-slate-100" id="faq-section">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-14 space-y-4">
          <span className="text-xs font-bold text-primary-600 uppercase tracking-widest bg-primary-50 px-3 py-1 rounded-full">
            Answers To Common Questions
          </span>
          <h2 className="font-display text-3xl sm:text-4xl font-black text-slate-900 leading-tight">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Need quick answers about licenses, billing models, or emergency plumbing dispatch policies? Check our responses below.
          </p>
        </div>

        {/* FAQs Accordion Container */}
        <div className="space-y-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div 
                key={idx}
                className={`border rounded-xl transition-all ${
                  isOpen 
                    ? 'border-primary-200 bg-primary-50/20 shadow-xs' 
                    : 'border-slate-150 bg-white hover:border-slate-300'
                }`}
                id={`faq-item-${idx}`}
              >
                <button
                  onClick={() => toggleAccordion(idx)}
                  className="w-full px-5 py-4.5 text-left flex justify-between items-center gap-4 cursor-pointer focus:outline-none"
                >
                  <span className="font-display font-bold text-slate-900 text-sm sm:text-base flex items-center gap-2.5">
                    <HelpCircle className={`w-5 h-5 shrink-0 ${isOpen ? 'text-primary-600' : 'text-slate-400'}`} />
                    {faq.q}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-slate-500 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-primary-600' : ''}`} />
                </button>
                
                {/* Expandable Panel */}
                <div 
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-h-60 opacity-100 border-t border-slate-150/50' : 'max-h-0 opacity-0 pointer-events-none'
                  }`}
                >
                  <p className="p-5 text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                    {faq.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* FAQ CTA Card */}
        <div className="mt-12 bg-slate-50 rounded-2xl p-6 border border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-4 text-left">
          <div>
            <h4 className="font-display font-bold text-slate-900 text-sm sm:text-base leading-tight">Still have a unique plumbing concern?</h4>
            <p className="text-xs text-slate-500 mt-1">Speak directly with an on-duty local technician for professional advice.</p>
          </div>
          <button 
            onClick={() => {
              setCurrentPage('contact');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="bg-primary-600 hover:bg-primary-500 text-white font-bold text-xs px-5 py-3 rounded-lg shadow-xs flex items-center gap-1 cursor-pointer whitespace-nowrap"
          >
            Contact Technicians
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </section>
  );
}
