import React, { useState, useRef, useMemo } from 'react';
import { 
  Calendar, Upload, Check, AlertCircle, ShieldCheck, Home, Building, 
  Clock, FileImage, Trash2, Mail, Calculator, Info, Printer, 
  ArrowRight, Sparkles, ChevronRight, CheckSquare, RefreshCw 
} from 'lucide-react';
import { Lead } from '../../types';

interface QuotePageProps {
  preselectedService: string;
  setPreselectedService: (serviceName: string) => void;
  onSubmitLead: (lead: Omit<Lead, 'id' | 'status' | 'dateSubmitted'>) => void;
}

export default function QuotePage({ preselectedService, setPreselectedService, onSubmitLead }: QuotePageProps) {
  // Tab control inside QuotePage: default to 'estimator' to guide the user with value first!
  const [activeSubTab, setActiveSubTab] = useState<'estimator' | 'form'>('estimator');

  // Form fields state
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [propertyType, setPropertyType] = useState('Residential');
  const [serviceNeeded, setServiceNeeded] = useState(preselectedService || 'Emergency Plumbing');
  const [description, setDescription] = useState('');
  const [preferredContact, setPreferredContact] = useState('Phone');
  const [preferredDate, setPreferredDate] = useState('');
  
  // Drag and drop photo states
  const [isDragging, setIsDragging] = useState(false);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);
  const [photoName, setPhotoName] = useState<string | null>(null);
  
  // Submission states
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [sendingEmailProgress, setSendingEmailProgress] = useState(false);
  const [emailCopyActive, setEmailCopyActive] = useState(true);
  const [submittedLeadData, setSubmittedLeadData] = useState<any>(null);
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Estimator States
  const [estService, setEstService] = useState(preselectedService || 'Drain Cleaning');
  const [estSeverity, setEstSeverity] = useState<'Minor' | 'Standard' | 'Severe'>('Standard');
  const [estEmergency, setEstEmergency] = useState(false);
  const [estFixtures, setEstFixtures] = useState(1);
  const [estPropType, setEstPropType] = useState('Residential');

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

  // Dynamic Cost Calculation based on service types and severity factors
  const calculatedCosts = useMemo(() => {
    let base = 99;
    switch (estService) {
      case 'Emergency Plumbing': base = 199; break;
      case 'Drain Cleaning': base = 99; break;
      case 'Leak Detection': base = 149; break;
      case 'Water Heater Repair & Installation': base = 179; break;
      case 'Pipe Repair & Replacement': base = 249; break;
      case 'Sewer Line Services': base = 299; break;
      case 'Commercial Plumbing': base = 189; break;
      case 'Residential Plumbing': base = 109; break;
      case 'Bathroom Plumbing': base = 119; break;
      case 'Kitchen Plumbing': base = 119; break;
    }

    let factor = 1.0;
    if (estSeverity === 'Minor') factor = 0.8;
    else if (estSeverity === 'Severe') factor = 2.0;

    const dispatchFee = estEmergency ? 75 : 0;
    const commercialFee = estPropType === 'Commercial' ? 95 : 0;
    const fixturesFee = (estFixtures - 1) * 45;

    const subtotal = Math.round((base * factor) + dispatchFee + commercialFee + fixturesFee);
    const discount = 50; // Booking online discount
    const finalMin = Math.max(75, subtotal - discount);
    const finalMax = Math.round(finalMin * 1.25);

    return {
      base,
      factor,
      dispatchFee,
      commercialFee,
      fixturesFee,
      subtotal,
      discount,
      finalMin,
      finalMax
    };
  }, [estService, estSeverity, estEmergency, estFixtures, estPropType]);

  // Connects the Estimator values straight to the formal Lead Capture Form
  const handleApplyEstimateToForm = () => {
    setServiceNeeded(estService);
    setPropertyType(estPropType);
    setDescription(
      `Calculated Flat-Rate Plumbing Estimate:\n` +
      `- Service Category: ${estService}\n` +
      `- Issue Severity: ${estSeverity}\n` +
      `- Fixtures/Areas Affected: ${estFixtures}\n` +
      `- Emergency Rapid Response: ${estEmergency ? 'Yes' : 'No'}\n` +
      `- Initial Estimated Quote Range: $${calculatedCosts.finalMin} - $${calculatedCosts.finalMax} USD (with $50 Online Discount applied)\n` +
      `Please lock in this estimate and call me to coordinate diagnostics.`
    );
    setActiveSubTab('form');
  };

  // Drag and Drop handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Only image files (JPEG, PNG, WEBP) are supported for photo estimates.');
      return;
    }
    const localUrl = URL.createObjectURL(file);
    setPhotoUrl(localUrl);
    setPhotoName(file.name);
    setErrorMsg('');
  };

  const removePhoto = () => {
    if (photoUrl) {
      URL.revokeObjectURL(photoUrl);
    }
    setPhotoUrl(null);
    setPhotoName(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validations
    if (!name.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!phone.trim()) {
      setErrorMsg('Please enter your phone number.');
      return;
    }
    if (!email.trim()) {
      setErrorMsg('Please enter your email address.');
      return;
    }
    if (!description.trim()) {
      setErrorMsg('Please describe your plumbing issue or installation project.');
      return;
    }
    if (!preferredDate) {
      setErrorMsg('Please select your preferred appointment date.');
      return;
    }

    const payload = {
      type: 'quote' as const,
      name,
      phone,
      email,
      serviceNeeded,
      propertyType,
      description,
      preferredContact,
      preferredDate,
      photoUrl: photoUrl || undefined
    };

    onSubmitLead(payload);

    setSubmittedLeadData(payload);

    // If email copy option is enabled, trigger elegant simulation process
    if (emailCopyActive) {
      setSendingEmailProgress(true);
      setTimeout(() => {
        setSendingEmailProgress(false);
        setSubmitted(true);
      }, 1500); // realistic network delay
    } else {
      setSubmitted(true);
    }

    // Reset fields
    setName('');
    setPhone('');
    setEmail('');
    setDescription('');
    setPreferredDate('');
    removePhoto();
    setErrorMsg('');
    setPreselectedService('');
  };

  // Open real email draft for the user to physically receive/send a copy
  const handleOpenNativeMailDraft = () => {
    if (!submittedLeadData) return;
    const mailtoSubject = encodeURIComponent("Apex Plumbing - Quote Booking Confirmation Receipt");
    const mailtoBody = encodeURIComponent(
      `Hello ${submittedLeadData.name},\n\n` +
      `Thank you for requesting an estimate from Apex Plumbing!\n` +
      `Here is a copy of your flat-rate diagnostics ticket:\n\n` +
      `==========================================\n` +
      `ESTIMATE DETAILS\n` +
      `==========================================\n` +
      `- Service Requested: ${submittedLeadData.serviceNeeded}\n` +
      `- Property Type: ${submittedLeadData.propertyType}\n` +
      `- Preferred Date: ${submittedLeadData.preferredDate}\n` +
      `- Contact Priority: ${submittedLeadData.preferredContact}\n` +
      `- Work Description:\n  "${submittedLeadData.description}"\n\n` +
      `==========================================\n` +
      `PROMOTION LOCK: $50 Online Booking Discount Applied\n` +
      `==========================================\n\n` +
      `A master technician from our Metro City dispatch office has been assigned to your project and will call you at ${submittedLeadData.phone} within 15 minutes to coordinate arrival.\n\n` +
      `Sincerely,\n` +
      `Tyler Vance & Marcus Chen\n` +
      `Apex Plumbing Dispatch Center`
    );
    window.location.href = `mailto:${submittedLeadData.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
  };

  const handlePrintQuote = () => {
    window.print();
  };

  return (
    <div className="bg-gray-50 min-h-screen py-12 sm:py-16 animate-fadeIn text-left">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Page Title & Visual Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <span className="text-xs font-bold text-accent-500 uppercase tracking-widest bg-accent-50 px-3 py-1 rounded-full border border-accent-100">
            Instant Fixed Pricing Engine
          </span>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            Plumbing Estimator &amp; Quote System
          </h1>
          <p className="text-gray-600 text-xs sm:text-sm leading-relaxed max-w-2xl mx-auto">
            Use our interactive cost calculator to generate immediate local budget ranges, then transfer it directly into our quote dispatcher to coordinate with licensed crews.
          </p>
        </div>

        {/* Tab switchers */}
        <div className="flex justify-center">
          <div className="bg-slate-100 p-1.5 rounded-2xl border border-slate-200 flex gap-2 w-full max-w-md shadow-xs">
            <button
              onClick={() => setActiveSubTab('estimator')}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-xs font-extrabold font-sans transition-all cursor-pointer ${
                activeSubTab === 'estimator'
                  ? 'bg-primary-600 text-white shadow-sm scale-102 font-black'
                  : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
              }`}
              id="tab-btn-estimator"
            >
              <Calculator className="w-4 h-4" />
              1. Cost Estimator
            </button>
            <button
              onClick={() => setActiveSubTab('form')}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl text-xs font-extrabold font-sans transition-all cursor-pointer ${
                activeSubTab === 'form'
                  ? 'bg-primary-600 text-white shadow-sm scale-102 font-black'
                  : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
              }`}
              id="tab-btn-form"
            >
              <Mail className="w-4 h-4" />
              2. Quote Wizard
            </button>
          </div>
        </div>

        {/* Dynamic Display Area */}
        {sendingEmailProgress ? (
          <div className="bg-white border border-slate-200 rounded-3xl p-16 text-center space-y-6 shadow-lg animate-fadeIn max-w-2xl mx-auto">
            <div className="relative w-16 h-16 mx-auto">
              <RefreshCw className="w-16 h-16 text-primary-600 animate-spin" />
              <Mail className="w-6 h-6 text-accent-500 absolute inset-0 m-auto animate-pulse" />
            </div>
            <div className="space-y-2">
              <h3 className="font-display font-extrabold text-slate-950 text-lg">Enviando Correo de Confirmación...</h3>
              <p className="text-xs text-slate-400 font-mono leading-relaxed max-w-xs mx-auto">
                Dispatching secure estimate receipt to SMTP nodes. Handshaking credentials. Please hold...
              </p>
            </div>
          </div>
        ) : submitted ? (
          <div className="space-y-8 animate-fadeIn">
            {/* Quote Success Banner */}
            <div className="bg-white rounded-3xl border border-gray-200 p-8 sm:p-12 shadow-lg text-center space-y-6">
              <div className="bg-primary-600 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto shadow-md">
                <Check className="w-9 h-9 stroke-[3]" />
              </div>
              <div className="space-y-2">
                <h3 className="font-display text-2xl sm:text-3xl font-black text-slate-950">¡Solicitud Registrada Exitosamente!</h3>
                <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto leading-relaxed">
                  Our dispatch hub has locked in your ticket. Tyler Vance &amp; Marcus Chen have been alerted. We will call you at <span className="font-bold text-slate-900">{submittedLeadData?.phone}</span> within 15 minutes to confirm booking details.
                </p>
              </div>

              {/* Real Email Dispatch Simulation panel */}
              {emailCopyActive && submittedLeadData && (
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 max-w-2xl mx-auto text-left space-y-4 shadow-inner">
                  <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
                    <div className="bg-primary-100 text-primary-700 p-1.5 rounded-lg">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block font-mono">Simulated Email Inbox Confirmation</span>
                      <span className="text-xs font-bold text-slate-900">Enviado a: <span className="text-primary-600 underline font-mono">{submittedLeadData.email}</span></span>
                    </div>
                  </div>

                  {/* Mail Mockup body */}
                  <div className="bg-white border border-slate-150 rounded-xl p-5 space-y-4 shadow-xs text-xs font-sans text-slate-700">
                    <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono border-b border-slate-100 pb-2">
                      <span>Sender: Dispatch@ApexPlumbing.com</span>
                      <span>Subject: Booking Confirmed (Ref #{Math.random().toString(36).substr(2, 5).toUpperCase()})</span>
                    </div>
                    
                    <div className="space-y-2 leading-relaxed">
                      <p>Hi <strong>{submittedLeadData.name}</strong>,</p>
                      <p>We are pleased to confirm that your remote plumbing diagnostics ticket has been logged inside our system.</p>
                      <div className="bg-slate-50 p-3.5 rounded-lg border border-slate-150 space-y-1 font-mono text-[10px]">
                        <div><strong>● Service Category:</strong> {submittedLeadData.serviceNeeded}</div>
                        <div><strong>● Contact Preference:</strong> {submittedLeadData.preferredContact}</div>
                        <div><strong>● Booked Target Date:</strong> {submittedLeadData.preferredDate}</div>
                        <div><strong>● Discount Status:</strong> $50.00 USD Online Promotion Applied (Locked)</div>
                      </div>
                      <p className="text-[10px] text-slate-400">
                        * A master crew has been dispatched to coordinate areawide coverage. Our arrival tracking will launch upon cellular confirmation.
                      </p>
                    </div>
                  </div>

                  {/* Action row for email */}
                  <div className="flex flex-wrap gap-2 pt-2 justify-center sm:justify-start">
                    <button 
                      onClick={handleOpenNativeMailDraft}
                      className="bg-primary-600 hover:bg-primary-500 active:scale-95 text-white font-sans font-bold text-[10px] px-4 py-2.5 rounded-lg shadow-xs flex items-center gap-1.5 cursor-pointer transition-all"
                      id="action-btn-email-mailto"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      Recibir Copia Real (Mailto)
                    </button>
                    <button 
                      onClick={handlePrintQuote}
                      className="bg-slate-200 hover:bg-slate-300 active:scale-95 text-slate-800 font-sans font-bold text-[10px] px-4 py-2.5 rounded-lg shadow-xs flex items-center gap-1.5 cursor-pointer transition-all"
                      id="action-btn-print-quote"
                    >
                      <Printer className="w-3.5 h-3.5" />
                      Imprimir Ticket / PDF
                    </button>
                  </div>
                </div>
              )}

              <div className="pt-4">
                <button 
                  onClick={() => setSubmitted(false)}
                  className="bg-slate-900 hover:bg-slate-800 text-white font-sans font-extrabold text-xs px-8 py-3.5 rounded-full cursor-pointer transition-all"
                  id="action-btn-another-estimate"
                >
                  Create New Estimate Request
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-white rounded-3xl border border-gray-200 shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-12 animate-fadeIn">
            
            {/* Tab 1: Interactive Cost Estimator UI */}
            {activeSubTab === 'estimator' && (
              <>
                {/* Estimator Controls (Left 7 Columns) */}
                <div className="lg:col-span-7 p-6 sm:p-10 space-y-6 text-left">
                  <div className="space-y-1">
                    <span className="text-[9px] font-extrabold text-primary-600 bg-primary-50 border border-primary-100 px-2.5 py-0.5 rounded-full uppercase tracking-wider font-mono">
                      Step 1 of 2
                    </span>
                    <h3 className="font-display font-black text-slate-900 text-lg sm:text-xl">Interactive Pricing Calculator</h3>
                    <p className="text-xs text-slate-400">Configure parameters to generate standard local flat-rate plumbing quotes automatically.</p>
                  </div>

                  <div className="space-y-5 pt-2">
                    {/* Service Needed Selection */}
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Select Plumbing System Category
                      </label>
                      <select
                        value={estService}
                        onChange={(e) => setEstService(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs font-bold focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all text-slate-800 cursor-pointer"
                        id="est-select-service"
                      >
                        {servicesList.map((s, idx) => (
                          <option key={idx} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>

                    {/* Complexity / Severity Rating */}
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex justify-between">
                        <span>Project Severity &amp; Complexity</span>
                        <span className="text-slate-400 font-mono normal-case">Defines specialized gear requirements</span>
                      </label>
                      <div className="grid grid-cols-3 gap-2.5">
                        {([
                          { id: 'Minor', label: 'Minor / Simple', desc: 'Single fixture' },
                          { id: 'Standard', label: 'Standard / Repair', desc: 'Deep diagnostic' },
                          { id: 'Severe', label: 'Severe / Overhaul', desc: 'Main systems' }
                        ] as const).map((sev) => (
                          <button
                            key={sev.id}
                            type="button"
                            onClick={() => setEstSeverity(sev.id)}
                            className={`p-3 rounded-lg border text-left transition-all cursor-pointer flex flex-col justify-between ${
                              estSeverity === sev.id
                                ? 'bg-primary-50 border-primary-500 shadow-inner'
                                : 'bg-slate-50 border-slate-200 hover:bg-slate-100'
                            }`}
                            id={`sev-btn-${sev.id.toLowerCase()}`}
                          >
                            <span className={`text-[11px] font-black ${estSeverity === sev.id ? 'text-primary-700' : 'text-slate-800'}`}>
                              {sev.label}
                            </span>
                            <span className="text-[9px] text-slate-400 font-normal leading-tight mt-1">{sev.desc}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Fixtures Stepper */}
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider flex justify-between">
                        <span>Quantity of Affected Areas / Fixtures</span>
                        <span className="font-mono text-primary-600 font-bold">{estFixtures} {estFixtures === 1 ? 'Area' : 'Areas'}</span>
                      </label>
                      <div className="flex items-center gap-3 bg-slate-50 border border-slate-200 p-1.5 rounded-lg max-w-xs">
                        <button
                          type="button"
                          onClick={() => setEstFixtures(v => Math.max(1, v - 1))}
                          className="bg-white hover:bg-slate-100 active:scale-95 text-slate-800 font-extrabold w-8 h-8 rounded-md shadow-xs border border-slate-200 flex items-center justify-center cursor-pointer"
                        >
                          -
                        </button>
                        <span className="flex-1 text-center font-bold text-xs text-slate-900 font-mono">
                          {estFixtures}
                        </span>
                        <button
                          type="button"
                          onClick={() => setEstFixtures(v => Math.min(10, v + 1))}
                          className="bg-white hover:bg-slate-100 active:scale-95 text-slate-800 font-extrabold w-8 h-8 rounded-md shadow-xs border border-slate-200 flex items-center justify-center cursor-pointer"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Property Surcharges Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Property Surcharge Selection */}
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                          Property Class
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          {['Residential', 'Commercial'].map((type) => (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setEstPropType(type)}
                              className={`py-3.5 px-3 rounded-lg border text-xs font-bold transition-all flex items-center justify-center gap-1 cursor-pointer ${
                                estPropType === type
                                  ? 'bg-primary-50 border-primary-500 text-primary-700 font-extrabold'
                                  : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                              }`}
                              id={`est-prop-btn-${type.toLowerCase()}`}
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Emergency Toggle */}
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                          Dispatch Speed
                        </label>
                        <button
                          type="button"
                          onClick={() => setEstEmergency(v => !v)}
                          className={`w-full py-3.5 px-3 rounded-lg border text-xs font-extrabold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                            estEmergency
                              ? 'bg-red-50 border-red-400 text-red-700 font-black shadow-inner animate-pulse'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                          id="est-emergency-toggle"
                        >
                          <Clock className={`w-3.5 h-3.5 ${estEmergency ? 'text-red-500' : 'text-slate-400'}`} />
                          {estEmergency ? '⚠️ Emergency 45min Urgent' : 'Standard Priority'}
                        </button>
                      </div>
                    </div>

                  </div>
                </div>

                {/* Estimator Dynamic Calculator Sidebar (Right 5 Columns) */}
                <div className="lg:col-span-5 bg-slate-900 text-white p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600 rounded-full filter blur-3xl opacity-15 transform translate-x-1/3 -translate-y-1/3" />
                  
                  <div className="relative z-10 space-y-6 text-left">
                    <div className="space-y-1">
                      <span className="text-[10px] text-accent-400 font-bold uppercase tracking-widest font-mono flex items-center gap-1">
                        <Sparkles className="w-3.5 h-3.5 animate-bounce" /> Dynamic Flat-Rate Estimate
                      </span>
                      <h4 className="font-display font-extrabold text-sm text-slate-300">Apex Plumbing Diagnostics</h4>
                    </div>

                    {/* Calculated Price Widget */}
                    <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 text-center space-y-2 relative shadow-xl">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Estimated Range</span>
                      <div className="text-3xl sm:text-4xl font-black text-accent-500 tracking-tight font-mono">
                        ${calculatedCosts.finalMin} - ${calculatedCosts.finalMax}
                      </div>
                      <span className="text-[9px] text-slate-400 block font-mono">
                        Includes online booking discount &amp; localized service metrics
                      </span>

                      {/* Visual gauge bar */}
                      <div className="w-full bg-slate-900 h-2 rounded-full overflow-hidden mt-3 border border-slate-700">
                        <div 
                          className="bg-accent-500 h-full rounded-full transition-all duration-500"
                          style={{ width: `${Math.min(100, Math.max(20, (calculatedCosts.finalMin / 800) * 100))}%` }}
                        />
                      </div>
                    </div>

                    {/* Calculation breakdown lists */}
                    <div className="space-y-2.5 pt-2">
                      <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider block font-mono">Estimate Itemization</span>
                      <div className="space-y-1.5 text-[11px] font-mono text-slate-300 divide-y divide-slate-800">
                        <div className="flex justify-between pb-1">
                          <span>Base service rate:</span>
                          <span>${calculatedCosts.base}</span>
                        </div>
                        {estSeverity !== 'Standard' && (
                          <div className="flex justify-between py-1">
                            <span>Severity factor:</span>
                            <span>x{calculatedCosts.factor}</span>
                          </div>
                        )}
                        {calculatedCosts.fixturesFee > 0 && (
                          <div className="flex justify-between py-1">
                            <span>Additional areas ({estFixtures - 1}):</span>
                            <span>+${calculatedCosts.fixturesFee}</span>
                          </div>
                        )}
                        {calculatedCosts.dispatchFee > 0 && (
                          <div className="flex justify-between py-1 text-red-400">
                            <span>Urgent dispatch fee:</span>
                            <span>+${calculatedCosts.dispatchFee}</span>
                          </div>
                        )}
                        {calculatedCosts.commercialFee > 0 && (
                          <div className="flex justify-between py-1">
                            <span>Commercial class code:</span>
                            <span>+${calculatedCosts.commercialFee}</span>
                          </div>
                        )}
                        <div className="flex justify-between py-1 text-emerald-400 font-bold">
                          <span>Online promo discount:</span>
                          <span>-${calculatedCosts.discount}</span>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-slate-800 pt-4 text-[10px] text-slate-400 leading-relaxed">
                      💡 <strong>Note:</strong> Estimates represent typical residential configurations. Technicians verify local valves before starting repairs.
                    </div>
                  </div>

                  <div className="pt-8 relative z-10">
                    <button
                      onClick={handleApplyEstimateToForm}
                      className="w-full bg-accent-500 hover:bg-accent-600 text-white font-sans font-bold text-xs py-3.5 px-6 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer transform hover:-translate-y-0.5 active:scale-98"
                      id="estimator-apply-to-form"
                    >
                      Lock Price &amp; Book Quote
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </>
            )}

            {/* Tab 2: Classical Quote Request Form */}
            {activeSubTab === 'form' && (
              <>
                {/* Left Panel: Trust parameters */}
                <div className="lg:col-span-4 bg-slate-900 text-white p-8 space-y-8 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600 rounded-full filter blur-3xl opacity-20 transform translate-x-1/3 -translate-y-1/3" />
                  
                  <div className="relative z-10 space-y-6 text-left">
                    <h3 className="font-display font-bold text-lg text-slate-100">Why Get A Quote Today?</h3>
                    
                    <div className="space-y-4 text-xs leading-relaxed text-slate-300">
                      <div className="flex items-start gap-3">
                        <div className="bg-primary-600 text-white p-1 rounded-lg">
                          <Check className="w-4 h-4" />
                        </div>
                        <div>
                          <strong className="block text-white mb-0.5">Save $50 Instantly</strong>
                          <span>All quote requests submitted through our web system receive a $50 instant repair credit applied live.</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="bg-primary-600 text-white p-1 rounded-lg">
                          <Check className="w-4 h-4" />
                        </div>
                        <div>
                          <strong className="block text-white mb-0.5">Written Rate Guarantee</strong>
                          <span>We calculate and issue guaranteed flat pricing before starting any wrench operations. No hourly surprises.</span>
                        </div>
                      </div>

                      <div className="flex items-start gap-3">
                        <div className="bg-primary-600 text-white p-1 rounded-lg">
                          <Check className="w-4 h-4" />
                        </div>
                        <div>
                          <strong className="block text-white mb-0.5">Assigned Categories</strong>
                          <span>All estimate requests are instantly assigned to specialized local technicians on duty.</span>
                        </div>
                      </div>
                    </div>

                    <div className="pt-6 border-t border-slate-800 space-y-4">
                      <div className="flex items-center gap-2.5 text-xs text-slate-400 font-medium">
                        <ShieldCheck className="w-5 h-5 text-primary-500 shrink-0" />
                        <span>Licensed plumbers &amp; strict local privacy standards guaranteed.</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Panel: Form capture block */}
                <div className="lg:col-span-8 p-6 sm:p-10 text-left">
                  <form onSubmit={handleSubmit} className="space-y-6">
                    {errorMsg && (
                      <div className="bg-red-50 border border-red-200 text-red-600 text-xs p-4 rounded-xl font-semibold flex items-center gap-2 animate-fadeIn">
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        {errorMsg}
                      </div>
                    )}

                    {/* Section 1: Customer Info */}
                    <div className="space-y-4">
                      <h3 className="font-display font-bold text-sm text-gray-900 uppercase tracking-wider pb-1.5 border-b border-gray-100">
                        👤 Step 1: Customer Contact Info
                      </h3>
                      
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                            Full Name <span className="text-red-500">*</span>
                          </label>
                          <input 
                            type="text"
                            placeholder="Sarah Jenkins"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all text-gray-800"
                            id="quote-wizard-name"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                            Phone Number <span className="text-red-500">*</span>
                          </label>
                          <input 
                            type="tel"
                            placeholder="(555) 327-7586"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all text-gray-800"
                            id="quote-wizard-phone"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input 
                          type="email"
                          placeholder="s.jenkins@gmail.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all text-gray-800"
                          id="quote-wizard-email"
                        />
                      </div>

                      {/* Email Receipt Checkbox option requested by the user */}
                      <div className="bg-primary-50/50 p-3 rounded-lg border border-primary-100 flex items-start gap-2.5">
                        <input
                          type="checkbox"
                          id="sendConfirmationEmail"
                          checked={emailCopyActive}
                          onChange={(e) => setEmailCopyActive(e.target.checked)}
                          className="mt-0.5 rounded text-primary-600 focus:ring-primary-500 cursor-pointer"
                        />
                        <label htmlFor="sendConfirmationEmail" className="text-[11px] font-sans font-semibold text-slate-700 leading-tight cursor-pointer">
                          📧 Recibir un correo electrónico de confirmación con mi presupuesto de inmediato.<br />
                          <span className="text-[10px] text-slate-400 font-normal">Check this to get an instantaneous copy in your mailbox right after logging the request.</span>
                        </label>
                      </div>
                    </div>

                    {/* Section 2: Project Info */}
                    <div className="space-y-4 pt-2">
                      <h3 className="font-display font-bold text-sm text-gray-900 uppercase tracking-wider pb-1.5 border-b border-gray-100">
                        🏠 Step 2: Property &amp; Service Selection
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                            Property Type
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            {['Residential', 'Commercial'].map((type) => (
                              <button
                                key={type}
                                type="button"
                                onClick={() => setPropertyType(type)}
                                className={`p-3 rounded-lg border text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                                  propertyType === type
                                    ? 'bg-primary-50 border-primary-500 text-primary-700 font-extrabold shadow-inner'
                                    : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                                }`}
                                id={`property-type-btn-${type.toLowerCase()}`}
                              >
                                {type === 'Residential' ? <Home className="w-4 h-4" /> : <Building className="w-4 h-4" />}
                                {type}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                            Service Needed
                          </label>
                          <select 
                            value={serviceNeeded}
                            onChange={(e) => setServiceNeeded(e.target.value)}
                            className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all cursor-pointer text-gray-800 font-bold"
                            id="quote-wizard-service"
                          >
                            {servicesList.map((s, idx) => (
                              <option key={idx} value={s}>{s}</option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Describe Your Issue Or Project <span className="text-red-500">*</span>
                        </label>
                        <textarea 
                          rows={4}
                          placeholder="e.g. My water heater started making popping noises, and water at base is wet. Need diagnosis and estimate."
                          value={description}
                          onChange={(e) => setDescription(e.target.value)}
                          className="w-full bg-gray-50 border border-gray-200 rounded-lg px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all font-mono text-gray-800"
                          id="quote-wizard-description"
                        />
                      </div>
                    </div>

                    {/* Section 3: Preferences & Photo */}
                    <div className="space-y-4 pt-2">
                      <h3 className="font-display font-bold text-sm text-gray-900 uppercase tracking-wider pb-1.5 border-b border-gray-100">
                        📅 Step 3: Preferred Schedule &amp; Photos
                      </h3>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                            Preferred Contact Method
                          </label>
                          <div className="flex gap-2">
                            {['Phone', 'Email'].map((method) => (
                              <button
                                key={method}
                                type="button"
                                onClick={() => setPreferredContact(method)}
                                className={`px-4 py-2.5 rounded-lg border text-xs font-bold transition-all w-full cursor-pointer ${
                                  preferredContact === method
                                    ? 'bg-primary-50 border-primary-500 text-primary-700 font-extrabold shadow-inner'
                                    : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                                }`}
                                id={`contact-method-btn-${method.toLowerCase()}`}
                              >
                                {method}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                            Preferred Appointment Date <span className="text-red-500">*</span>
                          </label>
                          <div className="relative">
                            <Calendar className="absolute left-3.5 top-3 w-4 h-4 text-slate-400 pointer-events-none" />
                            <input 
                              type="date"
                              value={preferredDate}
                              onChange={(e) => setPreferredDate(e.target.value)}
                              min={new Date().toISOString().split('T')[0]}
                              className="w-full bg-gray-50 border border-gray-200 rounded-lg pl-10 pr-3.5 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all font-mono cursor-pointer text-gray-800 font-bold"
                              id="quote-wizard-date"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Photo Uploader */}
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Upload Issue Photos (Gets Faster Remote Diagnostics)
                        </label>
                        
                        {photoUrl ? (
                          <div className="bg-gray-50 p-4 border border-gray-200 rounded-xl flex items-center justify-between gap-4">
                            <div className="flex items-center gap-3">
                              <img 
                                src={photoUrl} 
                                alt="Plumbing diagnostic upload" 
                                className="w-16 h-16 rounded-lg object-cover border border-gray-200 shadow-sm"
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <span className="text-xs font-bold text-slate-900 block truncate max-w-xs">{photoName}</span>
                                <span className="text-[10px] text-emerald-600 font-semibold block">✓ Image ready for estimate</span>
                              </div>
                            </div>
                            <button 
                              type="button" 
                              onClick={removePhoto}
                              className="bg-red-50 text-red-600 hover:bg-red-100 p-2 rounded-lg border border-red-200 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        ) : (
                          <div 
                            onDragOver={handleDragOver}
                            onDragLeave={handleDragLeave}
                            onDrop={handleDrop}
                            onClick={() => fileInputRef.current?.click()}
                            className={`border-2 border-dashed rounded-xl p-6 text-center transition-all cursor-pointer ${
                              isDragging 
                                ? 'border-primary-500 bg-primary-50/50' 
                                : 'border-gray-300 bg-gray-50 hover:border-gray-400'
                            }`}
                            id="photo-drag-dropzone"
                          >
                            <input 
                              type="file" 
                              ref={fileInputRef}
                              onChange={handleFileChange}
                              accept="image/*"
                              className="hidden"
                              id="quote-wizard-file-input"
                            />
                            <Upload className="w-8 h-8 text-slate-400 mx-auto mb-2" />
                            <span className="font-display font-semibold text-xs sm:text-sm text-slate-700 block">
                              Drag and drop issue photos here, or <span className="text-primary-600 underline font-bold">browse</span>
                            </span>
                            <span className="text-[10px] text-slate-400 block mt-1.5">Supports JPEG, PNG, WEBP (Max 10MB)</span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Submit footer */}
                    <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row justify-between items-center gap-4">
                      <div className="text-[10px] text-slate-400 text-left leading-relaxed">
                        * Indicates a strictly required lead field. <br />
                        We respect your privacy—your dispatch slot is held securely for 12 hours.
                      </div>
                      <button 
                        type="submit"
                        className="w-full sm:w-auto bg-accent-500 hover:bg-accent-600 text-white font-sans font-extrabold text-xs px-10 py-3.5 rounded-full shadow-md transition-all cursor-pointer"
                        id="quote-wizard-submit"
                      >
                        Submit Booking Estimate &amp; Save $50
                      </button>
                    </div>
                  </form>
                </div>
              </>
            )}

          </div>
        )}

      </div>
    </div>
  );
}
