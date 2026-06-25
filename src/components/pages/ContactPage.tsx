import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, Send, Check, AlertCircle, MessageCircle } from 'lucide-react';
import { CompanyInfo, Lead } from '../../types';

interface ContactPageProps {
  companyInfo: CompanyInfo;
  onSubmitLead: (lead: Omit<Lead, 'id' | 'status' | 'dateSubmitted'>) => void;
}

export default function ContactPage({ companyInfo, onSubmitLead }: ContactPageProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!phone.trim() && !email.trim()) {
      setErrorMsg('Please provide either a phone number or an email address so we can contact you.');
      return;
    }
    if (!message.trim()) {
      setErrorMsg('Please enter your request or question in the message field.');
      return;
    }

    onSubmitLead({
      type: 'contact',
      name,
      phone: phone || 'Not provided',
      email: email || 'Not provided',
      description: message,
      preferredContact: phone ? 'Phone' : 'Email'
    });

    setSubmitted(true);
    setName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setErrorMsg('');
  };

  return (
    <div className="bg-slate-50 min-h-screen py-12 sm:py-16 animate-fadeIn text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Title */}
        <div className="pb-6 border-b border-slate-200 max-w-2xl">
          <span className="text-xs font-bold text-primary-600 uppercase tracking-widest bg-primary-50 px-3 py-1 rounded-full">
            Local Office Coordinates
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-black text-slate-900 mt-3 leading-tight">
            Connect With Our Plumbers
          </h1>
          <p className="text-slate-600 text-xs sm:text-sm mt-1 leading-relaxed">
            Have questions about complex installations, code compliance, or service contracts? Fill out the form or dial our dispatcher.
          </p>
        </div>

        {/* Info & Form Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Contact Info details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-2xl border border-slate-150 p-6 sm:p-8 shadow-xs space-y-6">
              <h3 className="font-display font-bold text-slate-900 text-lg border-b border-slate-100 pb-3">
                Apex Plumbing Hub
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-600">
                  <MapPin className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">Office Address</strong>
                    <span>{companyInfo.address}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-600">
                  <Phone className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">Standard Office Phone</strong>
                    <a href={`tel:${companyInfo.phone}`} className="hover:text-primary-600 font-mono font-semibold">
                      {companyInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-600">
                  <Phone className="w-5 h-5 text-red-500 shrink-0 mt-0.5 animate-pulse" />
                  <div>
                    <strong className="block text-red-600">24/7 Live Emergency Ticker</strong>
                    <a href={`tel:${companyInfo.emergencyPhone}`} className="text-red-600 hover:text-red-700 font-mono font-bold">
                      {companyInfo.emergencyPhone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-600">
                  <Mail className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">Email Address</strong>
                    <a href={`mailto:${companyInfo.email}`} className="hover:text-primary-600 font-mono">
                      {companyInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3 text-xs sm:text-sm text-slate-600">
                  <Clock className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-slate-900">Business Hours</strong>
                    <div className="text-xs space-y-0.5 text-slate-500 mt-1">
                      <p>Weekdays: {companyInfo.hours.weekdays}</p>
                      <p>Saturdays: {companyInfo.hours.saturday}</p>
                      <p>Sundays: {companyInfo.hours.sunday}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Licensing Badge */}
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-150/50 flex justify-between items-center text-xs">
                <div>
                  <span className="font-bold text-slate-900 block">Apex Plumbing Credentials</span>
                  <span className="text-slate-400 font-mono mt-0.5 block">{companyInfo.licenseNumber}</span>
                </div>
                <span className="bg-primary-100 text-primary-800 border border-primary-200 text-[10px] font-bold px-2.5 py-1 rounded-sm uppercase tracking-wider">
                  ✓ Certified
                </span>
              </div>
            </div>

            {/* Simulated Live Map Preview */}
            <div className="bg-white rounded-2xl border border-slate-150 p-4 shadow-xs">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mb-2.5 block text-center">📍 Local Coordinates Visualizer</span>
              <div className="relative h-48 bg-slate-100 rounded-xl overflow-hidden border border-slate-200 shadow-inner flex items-center justify-center">
                {/* Simulated high quality vector map */}
                <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/streets-v11/static/-118.2437,34.0522,12,0/500x250?access_token=mock')] bg-cover opacity-30" />
                
                {/* Styled grid lines simulating roads */}
                <div className="absolute inset-0 bg-slate-900/5 grid grid-cols-6 grid-rows-4 pointer-events-none" />
                <div className="absolute w-4 h-4 bg-primary-600 rounded-full animate-ping opacity-75" />
                <div className="relative z-10 bg-slate-950/90 text-white p-3.5 rounded-lg border border-slate-800 shadow-md text-center max-w-xs space-y-1">
                  <span className="font-display font-bold text-xs block">Apex Headquarters</span>
                  <span className="text-[10px] text-slate-300 block">1420 Hydrant Lane, Metro City</span>
                  <span className="text-[9px] text-primary-400 font-mono tracking-wide font-semibold block">Tech dispatch area: active within 20 miles</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-slate-150 p-6 sm:p-8 shadow-xs">
              <h3 className="font-display font-bold text-slate-900 text-lg border-b border-slate-100 pb-3 mb-6">
                Send A General Inquiry
              </h3>

              {submitted ? (
                <div className="bg-primary-50 border border-primary-200 p-8 rounded-xl text-center space-y-4 py-16 animate-fadeIn">
                  <div className="bg-primary-600 text-white w-12 h-12 rounded-full flex items-center justify-center mx-auto shadow-md">
                    <Check className="w-6 h-6 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="font-display text-lg font-bold text-slate-900">Inquiry Logged Successfully!</h4>
                    <p className="text-xs text-slate-500 mt-2">We have received your request. A customer coordinator will review your inquiry and respond via your preferred contact method within 1 business hour.</p>
                  </div>
                  <button 
                    onClick={() => setSubmitted(false)}
                    className="text-xs text-primary-600 hover:text-primary-500 font-bold underline cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  {errorMsg && (
                    <div className="bg-red-50 border border-red-200 text-red-600 text-xs p-3.5 rounded-md font-semibold flex items-center gap-2">
                      <AlertCircle className="w-4.5 h-4.5" />
                      {errorMsg}
                    </div>
                  )}

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Your Full Name <span className="text-red-500">*</span>
                    </label>
                    <input 
                      type="text"
                      placeholder="e.g. Michael Peterson"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                      id="contact-form-name"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Phone Number
                      </label>
                      <input 
                        type="tel"
                        placeholder="e.g. (555) 129-4822"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        id="contact-form-phone"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Email Address
                      </label>
                      <input 
                        type="email"
                        placeholder="e.g. mpeterson@gmail.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all"
                        id="contact-form-email"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      How Can Our Plumbers Help You? <span className="text-red-500">*</span>
                    </label>
                    <textarea 
                      rows={5}
                      placeholder="Please enter details of your concern. E.g. commercial bidding schedule, custom bathroom remodel layout, billing audit question, etc."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all font-sans"
                      id="contact-form-message"
                    />
                  </div>

                  <div className="pt-2 flex justify-between items-center">
                    <span className="text-[10px] text-slate-400 font-medium">🔒 Secure data storage compliant with local privacy acts.</span>
                    <button 
                      type="submit"
                      className="bg-primary-600 hover:bg-primary-500 text-white font-sans font-bold text-sm px-6 py-3 rounded-lg shadow-sm transition-colors flex items-center gap-1.5 cursor-pointer"
                      id="contact-form-submit"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
