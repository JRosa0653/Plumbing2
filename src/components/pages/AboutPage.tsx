import React from 'react';
import { Award, Users, ShieldCheck, Heart, Clock, Check } from 'lucide-react';
import { TeamMember, CompanyInfo } from '../../types';

interface AboutPageProps {
  teamMembers: TeamMember[];
  companyInfo: CompanyInfo;
  setCurrentPage: (page: string) => void;
}

export default function AboutPage({ teamMembers, companyInfo, setCurrentPage }: AboutPageProps) {
  const coreValues = [
    {
      title: 'Architectural Honesty & Flat Rates',
      description: 'We believe in straight talk and transparent pricing. We never inflate bills, recommend unnecessary parts, or surprise you with hidden fees. Our pricing is flat, fixed, and written down before we start.',
      icon: Award
    },
    {
      title: 'Clean Boot & Care Guarantee',
      description: 'Our technicians respect your property. We wear clean protective boot covers, lay down heavy drop cloths on work surfaces, and clean our work areas meticulously before we call a job complete.',
      icon: ShieldCheck
    },
    {
      title: 'Generations of Local Loyalty',
      description: 'As a family-owned business in Metro City, we are deeply invested in our neighborhood. We sponsor local little leagues, support schools, and volunteer for disabled veteran home restoration projects.',
      icon: Heart
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-12 sm:py-16 animate-fadeIn">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6 text-left">
            <span className="text-xs font-bold text-primary-600 uppercase tracking-widest bg-primary-50 px-3 py-1 rounded-full">
              Our Legacy Since 1998
            </span>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 leading-tight">
              Honest Plumbing Built On Integrity
            </h1>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              Apex Plumbing Services began in 1998 with a single used truck and Bob Myers&apos; simple vision: provide Metro City with a professional, clean plumbing experience that focuses entirely on upfront flat-rate honesty.
            </p>
            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              For nearly three decades, we have remained true to that core principle. We have grown into a fleet of state-of-the-art diagnostic trucks, but we are still family-owned, locally staffed, and committed to answering every single phone call with a live, helpful dispatcher who is ready to help.
            </p>

            {/* Statistics Row */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-200">
              <div className="text-left">
                <span className="font-display text-3xl sm:text-4xl font-extrabold text-primary-600 block leading-none">28+</span>
                <span className="text-[10px] sm:text-xs text-slate-500 font-semibold uppercase tracking-wider block mt-1.5">Years Serving</span>
              </div>
              <div className="text-left">
                <span className="font-display text-3xl sm:text-4xl font-extrabold text-primary-600 block leading-none">15k+</span>
                <span className="text-[10px] sm:text-xs text-slate-500 font-semibold uppercase tracking-wider block mt-1.5">Jobs Completed</span>
              </div>
              <div className="text-left">
                <span className="font-display text-3xl sm:text-4xl font-extrabold text-primary-600 block leading-none">100%</span>
                <span className="text-[10px] sm:text-xs text-slate-500 font-semibold uppercase tracking-wider block mt-1.5">Satisfaction</span>
              </div>
            </div>
          </div>

          {/* Story Visual Box */}
          <div className="lg:col-span-5">
            <div className="relative">
              <div className="absolute -inset-2 bg-primary-600/10 rounded-2xl filter blur-xl" />
              <img 
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=600" 
                alt="Apex Professional Technician" 
                className="relative rounded-2xl shadow-xl border border-white h-80 sm:h-96 w-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-slate-900/90 backdrop-blur-xs text-white p-4 rounded-xl border border-slate-800 text-left">
                <span className="text-xs font-bold text-accent-500 block uppercase tracking-wider">Certified Plumber Guarantee</span>
                <span className="text-xs text-slate-300 mt-1 block leading-relaxed">
                  Every plumber in an Apex uniform is background-checked, drug-screened, and carries state licensing credentials.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Mission and Values */}
        <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 border border-slate-800 relative overflow-hidden shadow-xl text-left">
          <div className="max-w-3xl space-y-8 relative z-10">
            <div className="space-y-3">
              <span className="text-xs font-bold text-primary-500 uppercase tracking-widest font-mono">Our Customer Covenant</span>
              <h2 className="font-display text-2xl sm:text-3xl font-black">Our Three Core Pillars</h2>
              <p className="text-slate-400 text-sm leading-relaxed">
                We believe that plumbing is more than fixing pipes—it&apos;s about restoring safety, hygiene, and comfort back to your property. We hold our technicians to the highest standards.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
              {coreValues.map((val, idx) => {
                const Icon = val.icon;
                return (
                  <div key={idx} className="space-y-3 bg-slate-800/50 p-5 rounded-xl border border-slate-800">
                    <div className="bg-primary-600/30 text-primary-500 w-10 h-10 rounded-lg flex items-center justify-center border border-primary-500/50">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display text-sm font-bold text-slate-100">{val.title}</h3>
                    <p className="text-xs text-slate-400 leading-relaxed">{val.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Meet the Team Section */}
        <div className="space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-xs font-bold text-primary-600 uppercase tracking-widest bg-primary-50 px-3 py-1 rounded-full">
              Industry Veterans
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-slate-900">
              Meet Our Local Master Plumbers
            </h2>
            <p className="text-slate-600 text-xs sm:text-sm leading-relaxed">
              Our leadership and diagnostic team hold decades of combined field experience, allowing us to solve complex plumbing challenges efficiently.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div 
                key={member.id}
                className="bg-white rounded-2xl border border-slate-150 overflow-hidden shadow-xs flex flex-col justify-between hover-premium-lift"
              >
                <div>
                  <img 
                    src={member.photo} 
                    alt={member.name} 
                    className="w-full h-56 object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-6 text-left space-y-3">
                    <div>
                      <h4 className="font-display font-bold text-slate-950 text-base leading-tight">
                        {member.name}
                      </h4>
                      <span className="text-xs text-primary-600 font-semibold block mt-1">
                        {member.role} ({member.experience} Exp.)
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 leading-relaxed font-sans">
                      {member.bio}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 text-left bg-slate-50/50">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-2">Certifications &amp; Licenses</span>
                  <div className="space-y-1.5">
                    {member.certifications.map((cert, idx) => (
                      <span key={idx} className="flex items-center gap-1.5 text-[10px] text-slate-600 font-medium font-mono">
                        <Check className="w-3 h-3 text-emerald-600 shrink-0" />
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Community Commitment Callout */}
        <div className="bg-primary-50 border border-primary-200 rounded-3xl p-8 flex flex-col sm:flex-row justify-between items-center gap-6 text-left">
          <div className="space-y-2">
            <h3 className="font-display font-bold text-primary-950 text-base sm:text-lg">Need immediate professional plumbing assistance?</h3>
            <p className="text-xs text-primary-800 leading-relaxed max-w-2xl">
              We operate emergency crews 24 hours a day. Our operators are local homeowners who will treat your property with the speed and attention it deserves.
            </p>
          </div>
          <button 
            onClick={() => {
              setCurrentPage('quote');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="bg-primary-600 hover:bg-primary-500 text-white font-bold text-xs px-6 py-3.5 rounded-lg shadow-sm transition-colors whitespace-nowrap cursor-pointer shrink-0"
          >
            Get Free Price Quote
          </button>
        </div>

      </div>
    </div>
  );
}
