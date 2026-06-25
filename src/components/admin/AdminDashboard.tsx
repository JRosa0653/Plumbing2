import React, { useState, useMemo } from 'react';
import { 
  BarChart, FileText, Settings, Image as ImageIcon, CheckCircle, Clock, 
  Trash2, Edit, Save, Plus, ArrowUpRight, FolderOpen, UserCheck, 
  Search, BookOpen, AlertCircle, RefreshCw, FileCode, CheckSquare, Download, Globe, Layout
} from 'lucide-react';
import { Lead, Service, Testimonial, CompanyInfo, SEOSettings, LeadStatus, PageContent } from '../../types';

interface AdminDashboardProps {
  leads: Lead[];
  setLeads: React.Dispatch<React.SetStateAction<Lead[]>>;
  services: Service[];
  setServices: React.Dispatch<React.SetStateAction<Service[]>>;
  testimonials: Testimonial[];
  setTestimonials: React.Dispatch<React.SetStateAction<Testimonial[]>>;
  companyInfo: CompanyInfo;
  setCompanyInfo: React.Dispatch<React.SetStateAction<CompanyInfo>>;
  seoSettings: SEOSettings;
  setSeoSettings: React.Dispatch<React.SetStateAction<SEOSettings>>;
  pageContent: PageContent;
  setPageContent: React.Dispatch<React.SetStateAction<PageContent>>;
}

export default function AdminDashboard({
  leads, setLeads,
  services, setServices,
  testimonials, setTestimonials,
  companyInfo, setCompanyInfo,
  seoSettings, setSeoSettings,
  pageContent, setPageContent
}: AdminDashboardProps) {
  
  const [passwordInput, setPasswordInput] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('admin_authenticated') === 'true';
  });
  const [loginError, setLoginError] = useState('');

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === 'apex2026') {
      setIsAuthenticated(true);
      localStorage.setItem('admin_authenticated', 'true');
      setLoginError('');
    } else {
      setLoginError('Contraseña incorrecta. Por favor intente de nuevo.');
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem('admin_authenticated');
    setPasswordInput('');
    if (window.opener) {
      window.close();
    } else {
      window.location.href = '/';
    }
  };

  const [activeTab, setActiveTab] = useState<'leads' | 'cms' | 'pagecontent' | 'seo' | 'media' | 'guides'>('leads');
  const [leadSearch, setLeadSearch] = useState('');
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [leadNotes, setLeadNotes] = useState('');
  const [currentPageNum, setCurrentPageNum] = useState(1);

  if (!isAuthenticated) {
    return (
      <div className="bg-gray-100 min-h-screen flex items-center justify-center px-4 py-16 animate-fadeIn font-sans">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-2xl border border-gray-200 p-8 sm:p-10 space-y-8 text-center relative overflow-hidden">
          <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-primary-600 to-accent-500" />
          
          <div className="space-y-3">
            <div className="mx-auto bg-primary-50 text-primary-600 w-16 h-16 rounded-2xl flex items-center justify-center shadow-inner">
              <UserCheck className="w-8 h-8" />
            </div>
            <h2 className="font-display text-2xl font-black text-gray-950">Acceso de Personal Autorizado</h2>
            <p className="text-sm text-gray-500 max-w-xs mx-auto leading-relaxed">
              Este portal de administración es privado. Inicie sesión para gestionar leads, editar contenidos y optimizar el SEO de la página.
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">
                Contraseña de Administrador
              </label>
              <input 
                type="password" 
                placeholder="Introduzca la clave..."
                value={passwordInput}
                onChange={(e) => {
                  setPasswordInput(e.target.value);
                  setLoginError('');
                }}
                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent transition-all font-mono text-gray-800"
                id="admin-login-password"
                required
              />
            </div>

            {loginError && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-xs text-red-600 flex items-center gap-2 font-medium">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <button 
              type="submit"
              className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-3.5 rounded-xl shadow-lg transition-all transform active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer text-sm font-sans"
              id="admin-login-submit"
            >
              <UserCheck className="w-4 h-4" />
              Ingresar al Panel
            </button>
          </form>

          <div className="pt-4 border-t border-gray-100 flex flex-col gap-2.5">
            <button 
              onClick={() => {
                if (window.opener) {
                  window.close();
                } else {
                  window.location.href = '/';
                }
              }}
              className="text-xs text-gray-500 hover:text-primary-600 transition-colors font-medium cursor-pointer"
            >
              ← Volver al Inicio (Página de Clientes)
            </button>
            <span className="block text-[10px] text-gray-400 font-medium bg-gray-50 p-2 rounded-lg leading-normal">
              🔒 Clave de seguridad predeterminada para propietario: <strong className="font-mono text-gray-600">apex2026</strong>
            </span>
          </div>
        </div>
      </div>
    );
  }
  
  // CMS states
  const [editingServiceId, setEditingServiceId] = useState<string | null>(null);
  const [editedPrice, setEditedPrice] = useState('');
  const [editedShortDesc, setEditedShortDesc] = useState('');

  // Page Content (Hero) editor states
  const [heroHeadline, setHeroHeadline] = useState(pageContent.heroHeadline);
  const [heroHeadlineAccent, setHeroHeadlineAccent] = useState(pageContent.heroHeadlineAccent);
  const [heroSubtitle, setHeroSubtitle] = useState(pageContent.heroSubtitle);
  const [heroBadgeRating, setHeroBadgeRating] = useState(pageContent.heroBadgeRating);
  const [heroBadgeReviewCount, setHeroBadgeReviewCount] = useState(pageContent.heroBadgeReviewCount);
  const [heroGuarantee1, setHeroGuarantee1] = useState(pageContent.heroGuarantee1);
  const [heroGuarantee2, setHeroGuarantee2] = useState(pageContent.heroGuarantee2);
  const [heroGuarantee3, setHeroGuarantee3] = useState(pageContent.heroGuarantee3);
  const [heroGuarantee4, setHeroGuarantee4] = useState(pageContent.heroGuarantee4);
  const [heroContentSaved, setHeroContentSaved] = useState(false);

  // SEO form states
  const [seoTitle, setSeoTitle] = useState(seoSettings.metaTitle);
  const [seoDesc, setSeoDesc] = useState(seoSettings.metaDescription);
  const [seoKeys, setSeoKeys] = useState(seoSettings.keywords);
  const [seoCanonical, setSeoCanonical] = useState(seoSettings.canonicalUrl);
  const [seoOgTitle, setSeoOgTitle] = useState(seoSettings.ogTitle);
  const [seoOgDesc, setSeoOgDesc] = useState(seoSettings.ogDescription);
  const [seoOgImage, setSeoOgImage] = useState(seoSettings.ogImageUrl);
  const [seoSiteUrl, setSeoSiteUrl] = useState(seoSettings.siteUrl);
  const [seoSaved, setSeoSaved] = useState(false);

  // Company profile states
  const [companyPhone, setCompanyPhone] = useState(companyInfo.phone);
  const [companyEmerg, setCompanyEmerg] = useState(companyInfo.emergencyPhone);
  const [companyHours, setCompanyHours] = useState(companyInfo.hours.weekdays);
  const [profileSaved, setProfileSaved] = useState(false);

  // Media simulation
  const [mediaVault, setMediaVault] = useState([
    { name: 'hero_leak_repairs.webp', size: '254 KB', date: '2026-06-20', url: 'https://images.unsplash.com/photo-1581094288338-2314dddb7eed?auto=format&fit=crop&q=80&w=300' },
    { name: 'commercial_grease_trap.webp', size: '412 KB', date: '2026-06-18', url: 'https://images.unsplash.com/photo-1504148455328-c376907d081c?auto=format&fit=crop&q=80&w=300' },
    { name: 'tankless_water_heater_install.webp', size: '188 KB', date: '2026-06-15', url: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=300' }
  ]);
  const [simulatedFile, setSimulatedFile] = useState<string | null>(null);

  // Export Lead Data as CSV
  const handleExportCSV = () => {
    const headers = ['Type', 'Name', 'Phone', 'Email', 'Service', 'Property', 'Status', 'DateSubmitted'];
    const rows = leads.map(l => [
      l.type,
      `"${l.name.replace(/"/g, '""')}"`,
      l.phone,
      l.email,
      l.serviceNeeded || 'General',
      l.propertyType || 'N/A',
      l.status,
      l.dateSubmitted
    ]);
    
    const csvContent = "data:text/csv;charset=utf-8," 
      + headers.join(",") + "\n" 
      + rows.map(e => e.join(",")).join("\n");
      
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `apex_plumbing_leads_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Lead status updates
  const handleStatusChange = (leadId: string, nextStatus: LeadStatus) => {
    setLeads(prev => prev.map(lead => {
      if (lead.id === leadId) {
        return { ...lead, status: nextStatus };
      }
      return lead;
    }));
    if (selectedLead && selectedLead.id === leadId) {
      setSelectedLead(prev => prev ? { ...prev, status: nextStatus } : null);
    }
  };

  const handleSaveNotes = (leadId: string) => {
    setLeads(prev => prev.map(lead => {
      if (lead.id === leadId) {
        return { ...lead, notes: leadNotes };
      }
      return lead;
    }));
    if (selectedLead && selectedLead.id === leadId) {
      setSelectedLead(prev => prev ? { ...prev, notes: leadNotes } : null);
    }
    alert('Internal notes attached to lead folder successfully.');
  };

  // CMS functions
  const handleEditService = (serviceId: string) => {
    const s = services.find(srv => srv.id === serviceId);
    if (s) {
      setEditingServiceId(serviceId);
      setEditedPrice(s.startingPrice);
      setEditedShortDesc(s.shortDescription);
    }
  };

  const handleSaveService = (serviceId: string) => {
    setServices(prev => prev.map(s => {
      if (s.id === serviceId) {
        return { ...s, startingPrice: editedPrice, shortDescription: editedShortDesc };
      }
      return s;
    }));
    setEditingServiceId(null);
  };

  const handleDeleteReview = (reviewId: string) => {
    if (confirm('Are you sure you want to permanently delete this customer review from your website?')) {
      setTestimonials(prev => prev.filter(t => t.id !== reviewId));
    }
  };

  const handleSaveSEO = (e: React.FormEvent) => {
    e.preventDefault();
    setSeoSettings({
      ...seoSettings,
      metaTitle: seoTitle,
      metaDescription: seoDesc,
      keywords: seoKeys,
      canonicalUrl: seoCanonical,
      ogTitle: seoOgTitle,
      ogDescription: seoOgDesc,
      ogImageUrl: seoOgImage,
      siteUrl: seoSiteUrl,
    });
    setSeoSaved(true);
    setTimeout(() => setSeoSaved(false), 2500);
  };

  const handleSaveHeroContent = (e: React.FormEvent) => {
    e.preventDefault();
    setPageContent({
      heroHeadline,
      heroHeadlineAccent,
      heroSubtitle,
      heroBadgeRating,
      heroBadgeReviewCount,
      heroGuarantee1,
      heroGuarantee2,
      heroGuarantee3,
      heroGuarantee4,
    });
    setHeroContentSaved(true);
    setTimeout(() => setHeroContentSaved(false), 2500);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setCompanyInfo({
      ...companyInfo,
      phone: companyPhone,
      emergencyPhone: companyEmerg
    });
    setProfileSaved(true);
    setTimeout(() => setProfileSaved(false), 2500);
  };

  const handleMediaUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const mockNewMedia = {
        name: file.name,
        size: `${Math.round(file.size / 1024)} KB`,
        date: new Date().toISOString().split('T')[0],
        url: URL.createObjectURL(file)
      };
      setMediaVault(prev => [mockNewMedia, ...prev]);
      setSimulatedFile(file.name);
      setTimeout(() => setSimulatedFile(null), 3000);
    }
  };

  // Speed optimization: memoize leads statistics to avoid redundant recalculation
  const leadStats = useMemo(() => {
    const total = leads.length;
    const newLeads = leads.filter(l => l.status === 'new').length;
    const quoteCount = leads.filter(l => l.type === 'quote').length;
    const contactCount = leads.filter(l => l.type === 'contact').length;
    const completedCount = leads.filter(l => l.status === 'completed').length;
    return { total, newLeads, quoteCount, contactCount, completedCount };
  }, [leads]);

  // Speed optimization: memoize filtered leads using useMemo
  const filteredLeads = useMemo(() => {
    const search = leadSearch.toLowerCase().trim();
    if (!search) return leads;
    return leads.filter(l => 
      l.name.toLowerCase().includes(search) || 
      l.phone.includes(search) || 
      l.email.toLowerCase().includes(search) || 
      (l.serviceNeeded && l.serviceNeeded.toLowerCase().includes(search))
    );
  }, [leads, leadSearch]);

  // Speed optimization: paginate leads (8 items per page) to render incredibly fast
  const itemsPerPage = 8;
  const totalPages = Math.max(1, Math.ceil(filteredLeads.length / itemsPerPage));
  const validatedPageNum = Math.min(currentPageNum, totalPages);

  const paginatedLeads = useMemo(() => {
    const startIdx = (validatedPageNum - 1) * itemsPerPage;
    return filteredLeads.slice(startIdx, startIdx + itemsPerPage);
  }, [filteredLeads, validatedPageNum]);

  return (
    <div className="bg-slate-50 min-h-screen py-12 animate-fadeIn text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Admin Dashboard header */}
        <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 text-white flex flex-col md:flex-row justify-between items-start md:items-center gap-6 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary-600 rounded-full filter blur-3xl opacity-20 transform translate-x-1/2 -translate-y-1/2 animate-pulse" />
          <div className="space-y-2 relative z-10">
            <div className="inline-flex items-center gap-1.5 bg-primary-600 text-xs font-bold px-3 py-1 rounded-full border border-primary-500">
              <UserCheck className="w-3.5 h-3.5" /> Licensed Authorized Access Only
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-black">Apex Plumbing CMS Portal</h1>
            <p className="text-xs text-slate-400">Manage incoming quote leads, edit service content, adjust SEO variables, and review training manuals.</p>
          </div>
          
          {/* Quick Lead Statistics Counter Card + Logout Button */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 relative z-10 w-full md:w-auto">
            <div className="flex gap-4 bg-slate-800/80 p-4 border border-slate-700 rounded-2xl shrink-0">
              <div className="text-left">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Leads Captured</span>
                <span className="text-2xl font-extrabold text-white">{leadStats.total} Total</span>
              </div>
              <div className="border-l border-slate-700 pl-4 text-left">
                <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">Active Queue</span>
                <span className="text-2xl font-extrabold text-amber-500">
                  {leadStats.newLeads} New
                </span>
              </div>
            </div>
            
            <button 
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 active:scale-95 text-white text-xs font-bold px-4 py-4 sm:py-3.5 rounded-2xl flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-lg"
              title="Cerrar sesión de administrador"
              id="admin-logout-btn"
            >
              Cerrar Sesión
            </button>
          </div>
        </div>

        {/* Dashboard Navigation Tabs */}
        <div className="flex gap-1 bg-white p-1.5 border border-slate-200 rounded-xl overflow-x-auto no-scrollbar shadow-xs">
          {[
            { id: 'leads', label: 'Lead Tracker', icon: BarChart },
            { id: 'cms', label: 'Content Editor (CMS)', icon: Edit },
            { id: 'pagecontent', label: 'Page Editor', icon: Layout },
            { id: 'seo', label: 'SEO Settings', icon: FileCode },
            { id: 'media', label: 'Media Vault', icon: ImageIcon },
            { id: 'guides', label: 'Training Guides', icon: BookOpen }
          ].map((tab) => {
            const TabIcon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  setActiveTab(tab.id as any);
                  setSelectedLead(null);
                }}
                className={`flex items-center gap-2 px-4.5 py-3 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  isActive 
                    ? 'bg-primary-600 text-white shadow-md font-extrabold' 
                    : 'text-slate-600 hover:bg-slate-50'
                }`}
                id={`admin-tab-btn-${tab.id}`}
              >
                <TabIcon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* SUB-PANEL CONTENT */}
        <div className="bg-white rounded-3xl border border-slate-150 p-6 sm:p-8 shadow-xs min-h-[450px]">
          
          {/* TAB 1: Lead Tracker (Management and Dynamic SVG Charts) */}
          {activeTab === 'leads' && (
            <div className="space-y-8">
              
              {/* Dynamic SVG Analytics Chart */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-4 bg-slate-50 p-5 rounded-2xl border border-slate-150 space-y-4">
                  <h3 className="font-display font-bold text-xs text-slate-900 uppercase tracking-widest">
                    📊 Lead Submissions Volume
                  </h3>
                  
                  {/* Styled Dynamic bar charts drawn with responsive SVGs */}
                  <div className="relative h-44 w-full flex items-end justify-between gap-6 pt-6 px-4">
                    {/* Background grid lines */}
                    <div className="absolute inset-x-0 bottom-0 border-b border-slate-200 h-1" />
                    <div className="absolute inset-x-0 bottom-12 border-b border-dashed border-slate-200 h-1" />
                    <div className="absolute inset-x-0 bottom-24 border-b border-dashed border-slate-200 h-1" />
                    <div className="absolute inset-x-0 bottom-36 border-b border-dashed border-slate-200 h-1" />

                     {/* Columns */}
                    <div className="flex flex-col items-center gap-2 w-full">
                      <div 
                        className="bg-primary-600 w-8 rounded-t-sm transition-all shadow-md relative group flex justify-center" 
                        style={{ height: `${Math.max(15, (leadStats.quoteCount / Math.max(1, leadStats.total)) * 120)}px` }}
                      >
                        <span className="absolute -top-6 bg-slate-900 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          {leadStats.quoteCount} Quotes
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-bold uppercase">Quotes</span>
                    </div>

                    <div className="flex flex-col items-center gap-2 w-full">
                      <div 
                        className="bg-accent-500 w-8 rounded-t-sm transition-all shadow-md relative group flex justify-center" 
                        style={{ height: `${Math.max(15, (leadStats.contactCount / Math.max(1, leadStats.total)) * 120)}px` }}
                      >
                        <span className="absolute -top-6 bg-slate-900 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          {leadStats.contactCount} Contacts
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-bold uppercase">Contacts</span>
                    </div>

                    <div className="flex flex-col items-center gap-2 w-full">
                      <div 
                        className="bg-emerald-600 w-8 rounded-t-sm transition-all shadow-md relative group flex justify-center" 
                        style={{ height: `${Math.max(15, (leadStats.completedCount / Math.max(1, leadStats.total)) * 120)}px` }}
                      >
                        <span className="absolute -top-6 bg-slate-900 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-sm opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                          {leadStats.completedCount} Finished
                        </span>
                      </div>
                      <span className="text-[10px] text-slate-500 font-bold uppercase">Done</span>
                    </div>
                  </div>

                  <div className="text-[10px] text-slate-400 font-medium leading-relaxed">
                    Hover over bars to inspect item counts. Chart is reactive—new submissions update bar height scales live.
                  </div>
                </div>

                <div className="lg:col-span-8 space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between gap-4">
                    {/* Search lead */}
                    <div className="relative w-full sm:max-w-xs">
                      <Search className="absolute left-3 top-3 w-4 h-4 text-slate-400 pointer-events-none" />
                      <input 
                        type="text"
                        placeholder="Search lead name, phone, service..."
                        value={leadSearch}
                        onChange={(e) => setLeadSearch(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg pl-9 pr-3.5 py-2.5 text-xs focus:bg-white focus:outline-none"
                      />
                    </div>

                    <div className="flex gap-2">
                      <button 
                        onClick={handleExportCSV}
                        className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 text-xs font-bold px-4 py-2.5 rounded-lg shadow-xs flex items-center gap-1.5 cursor-pointer"
                        id="leads-export-csv-btn"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Export Leads (CSV)
                      </button>
                    </div>
                  </div>

                  {/* Leads Grid/Table */}
                  <div className="border border-slate-150 rounded-xl overflow-hidden shadow-inner max-h-[300px] overflow-y-auto no-scrollbar">
                    <table className="w-full text-xs text-left divide-y divide-slate-150">
                      <thead className="bg-slate-50 text-[10px] font-bold text-slate-500 uppercase tracking-wider">
                        <tr>
                          <th className="px-5 py-3">Lead / Type</th>
                          <th className="px-5 py-3">Property</th>
                          <th className="px-5 py-3">Service Required</th>
                          <th className="px-5 py-3">Status</th>
                          <th className="px-5 py-3">Date Recd.</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 bg-white">
                        {paginatedLeads.map((lead) => (
                          <tr 
                            key={lead.id}
                            onClick={() => {
                              setSelectedLead(lead);
                              setLeadNotes(lead.notes || '');
                            }}
                            className={`hover:bg-slate-50/80 cursor-pointer transition-colors ${selectedLead?.id === lead.id ? 'bg-primary-50/30' : ''}`}
                            id={`lead-table-row-${lead.id}`}
                          >
                            <td className="px-5 py-3.5">
                              <span className="font-bold text-slate-900 block">{lead.name}</span>
                              <span className="text-[10px] text-slate-400 font-mono block mt-0.5">
                                {lead.phone} • {lead.type === 'quote' ? '💰 Quote' : '✉ Contact'}
                              </span>
                            </td>
                            <td className="px-5 py-3.5 font-medium text-slate-600">
                              {lead.propertyType || 'Residential'}
                            </td>
                            <td className="px-5 py-3.5">
                              <span className="font-semibold text-slate-800">{lead.serviceNeeded || 'General Callback'}</span>
                            </td>
                            <td className="px-5 py-3.5">
                              <span className={`inline-flex items-center gap-1 font-bold text-[10px] px-2 py-0.5 rounded-full ${
                                lead.status === 'new' ? 'bg-amber-50 text-amber-700 border border-amber-200' :
                                lead.status === 'contacted' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                                lead.status === 'scheduled' ? 'bg-purple-50 text-purple-700 border border-purple-200' :
                                'bg-emerald-50 text-emerald-700 border border-emerald-200'
                              }`}>
                                {lead.status === 'new' && <Clock className="w-3 h-3" />}
                                {lead.status === 'completed' && <CheckCircle className="w-3 h-3" />}
                                {lead.status}
                              </span>
                            </td>
                            <td className="px-5 py-3.5 text-slate-400 font-mono">
                              {new Date(lead.dateSubmitted).toISOString().split('T')[0]}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* High performance Pagination Control */}
                  {totalPages > 1 && (
                    <div className="flex items-center justify-between border-t border-slate-100 pt-4 px-1" id="leads-pagination">
                      <span className="text-[10px] font-semibold text-slate-400 font-mono uppercase tracking-wider">
                        Page {validatedPageNum} of {totalPages} • Showing {paginatedLeads.length} of {filteredLeads.length}
                      </span>
                      <div className="flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => setCurrentPageNum(p => Math.max(1, p - 1))}
                          disabled={validatedPageNum === 1}
                          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:hover:bg-slate-100 text-slate-700 rounded-lg text-[10px] font-extrabold cursor-pointer font-sans transition-all"
                        >
                          Previous
                        </button>
                        <button
                          type="button"
                          onClick={() => setCurrentPageNum(p => Math.min(totalPages, p + 1))}
                          disabled={validatedPageNum === totalPages}
                          className="px-3 py-1.5 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:hover:bg-slate-100 text-slate-700 rounded-lg text-[10px] font-extrabold cursor-pointer font-sans transition-all"
                        >
                          Next
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Lead detail sub-card drawer */}
              {selectedLead && (
                <div className="bg-slate-50 border border-primary-100 rounded-2xl p-6 space-y-6 relative animate-slideDown text-left" id="lead-drawer-card">
                  <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div>
                      <span className="bg-primary-600 text-white font-mono text-[9px] font-black uppercase px-2 py-0.5 rounded-sm tracking-wider">
                        📂 ACTIVE LEAD FILES: #{selectedLead.id}
                      </span>
                      <h4 className="font-display font-bold text-slate-900 text-lg mt-1.5">{selectedLead.name}</h4>
                      <p className="text-xs text-slate-500 font-mono mt-1">
                        Phone: <a href={`tel:${selectedLead.phone}`} className="font-bold underline">{selectedLead.phone}</a> | Email: <a href={`mailto:${selectedLead.email}`} className="font-bold underline">{selectedLead.email}</a>
                      </p>
                    </div>

                    {/* Status selection toggler */}
                    <div className="space-y-1 text-left sm:text-right">
                      <span className="text-[10px] text-slate-400 font-bold uppercase block">Dispatch State</span>
                      <div className="flex gap-1.5 mt-1.5">
                        {['new', 'contacted', 'scheduled', 'completed'].map((st) => (
                          <button
                            key={st}
                            onClick={() => handleStatusChange(selectedLead.id, st as LeadStatus)}
                            className={`px-2.5 py-1 rounded-md text-[10px] font-extrabold uppercase border cursor-pointer transition-colors ${
                              selectedLead.status === st
                                ? 'bg-primary-600 border-primary-600 text-white'
                                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-100'
                            }`}
                            id={`status-toggle-btn-${st}`}
                          >
                            {st}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Description / details block */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-5 rounded-xl border border-slate-150">
                    <div className="space-y-3.5">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block border-b pb-1">Submit Overview</span>
                      <div className="text-xs space-y-2 text-slate-600">
                        <p><strong>Property Category:</strong> {selectedLead.propertyType || 'Residential'}</p>
                        <p><strong>Category Required:</strong> {selectedLead.serviceNeeded || 'General Intake Callback'}</p>
                        <p><strong>Preferred Contact Method:</strong> {selectedLead.preferredContact || 'Phone'}</p>
                        <p><strong>Target Dispatch Date:</strong> {selectedLead.preferredDate || 'Immediate Dispatch'}</p>
                      </div>
                      <div className="text-xs pt-1">
                        <strong>Submitted Request description:</strong>
                        <p className="bg-slate-50 p-2.5 border border-slate-200 rounded-lg italic mt-1.5 text-slate-700 leading-relaxed font-sans">
                          &ldquo;{selectedLead.description}&rdquo;
                        </p>
                      </div>
                    </div>

                    {/* Notes, Photos and updates */}
                    <div className="space-y-4">
                      <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block border-b pb-1">Internal Notes &amp; Photo Logs</span>
                      
                      {selectedLead.photoUrl && (
                        <div>
                          <span className="text-[10px] text-slate-400 font-bold block mb-1">Uploaded Issue Photo:</span>
                          <img 
                            src={selectedLead.photoUrl} 
                            alt="Lead Attachment" 
                            className="w-32 h-20 object-cover rounded-lg border border-slate-200 shadow-sm"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                      )}

                      <div className="space-y-1.5">
                        <label className="block text-xs font-bold text-slate-700">Internal Dispatch Notes:</label>
                        <textarea 
                          rows={2}
                          value={leadNotes}
                          onChange={(e) => setLeadNotes(e.target.value)}
                          placeholder="e.g., Called customer, confirmed they want the Rinnai RL94i tankless model. Scheduled Marcus Chen."
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs focus:bg-white font-sans"
                        />
                        <button 
                          onClick={() => handleSaveNotes(selectedLead.id)}
                          className="bg-primary-600 hover:bg-primary-500 text-white font-bold text-[10px] px-4 py-2 rounded-md shadow-sm cursor-pointer"
                        >
                          Attach Notes To Lead
                        </button>
                      </div>
                    </div>
                  </div>

                </div>
              )}

            </div>
          )}

          {/* TAB 2: Content Editor (CMS) - Editing Services and Reviews */}
          {activeTab === 'cms' && (
            <div className="space-y-10 text-left">
              
              {/* Company profile block */}
              <div className="bg-slate-50 rounded-2xl p-6 border border-slate-150">
                <h3 className="font-display font-bold text-sm text-slate-900 uppercase tracking-widest border-b border-slate-200 pb-3.5 mb-5 flex items-center gap-2">
                  🏠 Global Company Contacts (CMS Editable)
                </h3>
                
                <form onSubmit={handleSaveProfile} className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-700 uppercase mb-1.5">Primary Office Phone</label>
                    <input 
                      type="text"
                      value={companyPhone}
                      onChange={(e) => setCompanyPhone(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-primary-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-700 uppercase mb-1.5">24/7 Emergency Hotline</label>
                    <input 
                      type="text"
                      value={companyEmerg}
                      onChange={(e) => setCompanyEmerg(e.target.value)}
                      className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 text-xs focus:ring-2 focus:ring-primary-500 focus:outline-none"
                    />
                  </div>
                  <div className="flex items-end">
                    <button 
                      type="submit"
                      className="w-full bg-primary-600 hover:bg-primary-500 text-white font-bold text-xs py-2.5 rounded-lg flex items-center justify-center gap-1 shadow-sm cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      Save Company Profile
                    </button>
                  </div>
                </form>
                {profileSaved && (
                  <p className="text-[10px] text-emerald-600 font-bold mt-2.5 animate-fadeIn">✓ Company profiles saved! Navigations and headers updated live.</p>
                )}
              </div>

              {/* Service pricing/descriptions editor */}
              <div className="space-y-4">
                <h3 className="font-display font-bold text-sm text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-2 flex items-center gap-2">
                  🛠️ Services &amp; Flat Rate Directory Editor (CMS Editable)
                </h3>

                <div className="divide-y divide-slate-150 border border-slate-150 rounded-2xl overflow-hidden shadow-xs">
                  {services.map((service) => {
                    const isEditing = editingServiceId === service.id;
                    return (
                      <div key={service.id} className="p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 bg-white" id={`cms-edit-row-${service.id}`}>
                        <div className="space-y-1 text-left max-w-xl">
                          <span className="text-[9px] font-bold text-primary-600 bg-primary-50 px-2 py-0.5 rounded-sm uppercase">{service.category} Category</span>
                          <h4 className="font-display font-bold text-slate-900 text-sm">{service.name}</h4>
                          
                          {isEditing ? (
                            <textarea 
                              rows={2}
                              value={editedShortDesc}
                              onChange={(e) => setEditedShortDesc(e.target.value)}
                              className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs focus:bg-white font-sans mt-2"
                            />
                          ) : (
                            <p className="text-xs text-slate-500 leading-relaxed font-sans">{service.shortDescription}</p>
                          )}
                        </div>

                        <div className="flex items-center gap-4 text-left md:text-right shrink-0 w-full md:w-auto justify-between md:justify-end">
                          <div>
                            <span className="text-[10px] text-slate-400 font-bold uppercase block">Starting Rate</span>
                            {isEditing ? (
                              <input 
                                type="text"
                                value={editedPrice}
                                onChange={(e) => setEditedPrice(e.target.value)}
                                className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs focus:bg-white font-mono mt-1 font-bold"
                              />
                            ) : (
                              <span className="text-xs font-bold text-slate-900 block font-mono">{service.startingPrice}</span>
                            )}
                          </div>

                          <div className="flex gap-2">
                            {isEditing ? (
                              <button 
                                onClick={() => handleSaveService(service.id)}
                                className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs p-2 rounded-lg"
                                title="Save changes"
                              >
                                <Save className="w-4 h-4" />
                              </button>
                            ) : (
                              <button 
                                onClick={() => handleEditService(service.id)}
                                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs p-2 rounded-lg"
                                title="Edit starting rate & description"
                                id={`cms-edit-service-${service.slug}`}
                              >
                                <Edit className="w-4 h-4" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Testimonials editor */}
              <div className="space-y-4">
                <h3 className="font-display font-bold text-sm text-slate-900 uppercase tracking-widest border-b border-slate-100 pb-2 flex items-center gap-2">
                  ★ Customer Review Moderator (CMS Editable)
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {testimonials.map((t) => (
                    <div key={t.id} className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col justify-between" id={`cms-review-${t.id}`}>
                      <p className="text-xs text-slate-600 leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
                      
                      <div className="flex justify-between items-center pt-3 mt-4 border-t border-slate-200 text-xs">
                        <div>
                          <strong className="text-slate-900 block">{t.author}</strong>
                          <span className="text-[10px] text-slate-400 mt-0.5 block">📍 {t.location} • {t.serviceTag}</span>
                        </div>
                        
                        <button 
                          onClick={() => handleDeleteReview(t.id)}
                          className="bg-red-50 hover:bg-red-100 text-red-600 p-2 rounded-lg border border-red-100 cursor-pointer"
                          title="Delete review"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 3: Page Editor (Hero Content) */}
          {activeTab === 'pagecontent' && (
            <div className="space-y-8 text-left">
              
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-150 space-y-2">
                <h3 className="font-display font-bold text-sm text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
                  <Layout className="text-primary-600 w-5 h-5" />
                  Page Editor — Homepage Hero
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-sans">
                  Edit the text displayed in the main hero section of the homepage. Changes apply instantly when saved.
                </p>
              </div>

              <form onSubmit={handleSaveHeroContent} className="space-y-6">
                
                {/* Headline */}
                <div className="bg-white border border-slate-150 rounded-2xl p-6 space-y-5">
                  <h4 className="font-bold text-xs text-slate-500 uppercase tracking-wider border-b border-slate-100 pb-2">🏷️ Main Headline (H1)</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1.5">First Line of Headline</label>
                      <input
                        type="text"
                        value={heroHeadline}
                        onChange={(e) => setHeroHeadline(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Reliable Plumbing"
                      />
                      <span className="text-[10px] text-slate-400 mt-1 block">Displays as white text in the hero.</span>
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1.5">Second Line (Accent Color)</label>
                      <input
                        type="text"
                        value={heroHeadlineAccent}
                        onChange={(e) => setHeroHeadlineAccent(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                        placeholder="Services You Can Trust."
                      />
                      <span className="text-[10px] text-slate-400 mt-1 block">Displays in the accent color (orange/yellow).</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1.5">Subtitle / Description</label>
                    <textarea
                      rows={2}
                      value={heroSubtitle}
                      onChange={(e) => setHeroSubtitle(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-sans"
                    />
                  </div>
                </div>

                {/* Badge */}
                <div className="bg-white border border-slate-150 rounded-2xl p-6 space-y-4">
                  <h4 className="font-bold text-xs text-slate-500 uppercase tracking-wider border-b border-slate-100 pb-2">⭐ Review Badge</h4>
                  <div className="grid grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1.5">Rating (e.g. 4.9/5)</label>
                      <input
                        type="text"
                        value={heroBadgeRating}
                        onChange={(e) => setHeroBadgeRating(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1.5">No. of Reviews (e.g. 340+)</label>
                      <input
                        type="text"
                        value={heroBadgeReviewCount}
                        onChange={(e) => setHeroBadgeReviewCount(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Guarantees */}
                <div className="bg-white border border-slate-150 rounded-2xl p-6 space-y-4">
                  <h4 className="font-bold text-xs text-slate-500 uppercase tracking-wider border-b border-slate-100 pb-2">✅ 4 Trust Points</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { label: 'Trust Point 1', val: heroGuarantee1, setter: setHeroGuarantee1 },
                      { label: 'Trust Point 2', val: heroGuarantee2, setter: setHeroGuarantee2 },
                      { label: 'Trust Point 3', val: heroGuarantee3, setter: setHeroGuarantee3 },
                      { label: 'Trust Point 4', val: heroGuarantee4, setter: setHeroGuarantee4 },
                    ].map((g) => (
                      <div key={g.label}>
                        <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1.5">{g.label}</label>
                        <input
                          type="text"
                          value={g.val}
                          onChange={(e) => g.setter(e.target.value)}
                          className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <button
                    type="submit"
                    className="bg-primary-600 hover:bg-primary-500 text-white font-bold text-xs px-8 py-3 rounded-lg shadow-sm flex items-center gap-1.5 cursor-pointer"
                  >
                    <Save className="w-4 h-4" />
                    Save Page Changes
                  </button>
                  {heroContentSaved && (
                    <p className="text-[10px] text-emerald-600 font-bold animate-fadeIn">✓ Content updated! Go to the homepage to see it live.</p>
                  )}
                </div>
              </form>
            </div>
          )}

          {/* TAB 4: SEO Settings Editor */}
          {activeTab === 'seo' && (
            <div className="space-y-8 text-left">
              
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-150 space-y-3">
                <h3 className="font-display font-bold text-sm text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
                  <FileCode className="text-primary-600 w-5 h-5" />
                  Local SEO Variables Optimization
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-sans">
                  On-page local SEO parameters determine search visibility. Modifying these meta headers updates what search engines (Google, Bing) capture when indexing your homepage. Include keywords like <strong>&ldquo;plumber near me&rdquo;</strong>, <strong>&ldquo;water heater repair&rdquo;</strong>, and localized cities.
                </p>
              </div>

              <form onSubmit={handleSaveSEO} className="space-y-6">

                {/* Basic Meta */}
                <div className="bg-white border border-slate-150 rounded-2xl p-6 space-y-5">
                  <h4 className="font-bold text-xs text-slate-500 uppercase tracking-wider border-b border-slate-100 pb-2">🔍 Meta Tags Básicos</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Homepage Meta Title</label>
                      <input 
                        type="text"
                        value={seoTitle}
                        onChange={(e) => setSeoTitle(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                      <span className="text-[10px] text-slate-400 block mt-1.5 font-mono">Recomendado: 50-60 chars. Ahora: {seoTitle.length} chars</span>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Target Search Keywords</label>
                      <input 
                        type="text"
                        value={seoKeys}
                        onChange={(e) => setSeoKeys(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500"
                      />
                      <span className="text-[10px] text-slate-400 block mt-1.5">Separated with commas.</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Homepage Meta Description</label>
                    <textarea 
                      rows={3}
                      value={seoDesc}
                      onChange={(e) => setSeoDesc(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-sans"
                    />
                    <span className="text-[10px] text-slate-400 block mt-1.5 font-mono">Recomendado: 150-160 chars. Ahora: {seoDesc.length} chars</span>
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">Canonical URL</label>
                    <input 
                      type="url"
                      value={seoCanonical}
                      onChange={(e) => setSeoCanonical(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 font-mono"
                      placeholder="https://apexplumbinglocal.com/"
                    />
                    <span className="text-[10px] text-slate-400 block mt-1.5">Evita contenido duplicado indicando la URL canónica oficial.</span>
                  </div>
                </div>

                {/* Open Graph */}
                <div className="bg-white border border-slate-150 rounded-2xl p-6 space-y-5">
                  <h4 className="font-bold text-xs text-slate-500 uppercase tracking-wider border-b border-slate-100 pb-2 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-primary-600" />
                    Open Graph (og:) — Redes Sociales & WhatsApp
                  </h4>
                  <p className="text-[10px] text-slate-400 font-sans">Estos campos controlan cómo se ve tu página cuando alguien la comparte en Facebook, WhatsApp, Twitter, etc.</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1.5">og:title</label>
                      <input 
                        type="text"
                        value={seoOgTitle}
                        onChange={(e) => setSeoOgTitle(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1.5">og:image (URL de la imagen)</label>
                      <input 
                        type="url"
                        value={seoOgImage}
                        onChange={(e) => setSeoOgImage(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none font-mono"
                        placeholder="https://tudominio.com/og-image.jpg"
                      />
                      <span className="text-[10px] text-slate-400 mt-1 block">Tamaño recomendado: 1200×630px</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1.5">og:description</label>
                    <textarea 
                      rows={2}
                      value={seoOgDesc}
                      onChange={(e) => setSeoOgDesc(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none font-sans"
                    />
                    <span className="text-[10px] text-slate-400 block mt-1.5 font-mono">Ahora: {seoOgDesc.length} chars. Max recomendado: 200.</span>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-slate-600 uppercase mb-1.5">URL del Sitio Web</label>
                    <input 
                      type="url"
                      value={seoSiteUrl}
                      onChange={(e) => setSeoSiteUrl(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3.5 py-2.5 text-xs focus:bg-white focus:outline-none font-mono"
                      placeholder="https://apexplumbinglocal.com"
                    />
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <button 
                    type="submit"
                    className="bg-primary-600 hover:bg-primary-500 text-white font-sans font-bold text-xs px-8 py-3 rounded-lg shadow-sm flex items-center justify-center gap-1.5 cursor-pointer"
                    id="save-seo-settings-btn"
                  >
                    <Save className="w-4 h-4" />
                    Save SEO Meta Tags
                  </button>
                  {seoSaved && (
                    <p className="text-[10px] text-emerald-600 font-bold animate-fadeIn">✓ Meta tags updated live. Open Graph & canonical saved.</p>
                  )}
                </div>
              </form>

              {/* View generated Sitemap and Robots */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
                <div className="space-y-2">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block font-mono">🤖 Robots.txt Generated Spec</span>
                  <pre className="bg-slate-900 text-slate-300 font-mono text-[10px] p-4 rounded-xl overflow-x-auto">
                    {seoSettings.robotsTxt}
                  </pre>
                </div>
                <div className="space-y-2">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block font-mono">🗺️ Sitemap.xml Structure</span>
                  <pre className="bg-slate-900 text-slate-300 font-mono text-[10px] p-4 rounded-xl overflow-x-auto max-h-24">
                    {seoSettings.sitemapXml}
                  </pre>
                </div>
              </div>

            </div>
          )}

          {/* TAB 5: Media Vault Manager */}
          {activeTab === 'media' && (
            <div className="space-y-6 text-left">
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-150 flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="space-y-1">
                  <h3 className="font-display font-bold text-sm text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
                    <FolderOpen className="text-primary-600 w-5 h-5" />
                    Asset Media vault Manager
                  </h3>
                  <p className="text-xs text-slate-500 leading-relaxed font-sans">
                    Store team photos, service truck illustrations, and customer repair proof. Files uploaded here populate in your CMS image options.
                  </p>
                </div>

                {/* Upload Trigger */}
                <div className="relative shrink-0 w-full sm:w-auto">
                  <input 
                    type="file" 
                    onChange={handleMediaUpload}
                    accept="image/*"
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                  />
                  <button className="w-full bg-primary-600 hover:bg-primary-500 text-white font-sans font-bold text-xs px-6 py-2.5 rounded-lg shadow-sm flex items-center justify-center gap-1">
                    <Plus className="w-4 h-4" />
                    Upload Image Asset
                  </button>
                </div>
              </div>

              {simulatedFile && (
                <div className="bg-emerald-50 border border-emerald-200 p-3.5 rounded-lg text-emerald-700 text-xs font-bold animate-fadeIn">
                  ✓ Success! Image &ldquo;{simulatedFile}&rdquo; processed and vaulted in local library successfully.
                </div>
              )}

              {/* Media Vault Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {mediaVault.map((m, idx) => (
                  <div key={idx} className="border border-slate-150 rounded-xl overflow-hidden bg-slate-50/50 flex flex-col justify-between">
                    <img 
                      src={m.url} 
                      alt={m.name} 
                      className="h-32 w-full object-cover border-b border-slate-150"
                      referrerPolicy="no-referrer"
                    />
                    <div className="p-3 text-xs flex justify-between items-center">
                      <div className="truncate max-w-[150px]">
                        <span className="font-bold text-slate-950 block truncate">{m.name}</span>
                        <span className="text-[10px] text-slate-400 block font-mono mt-0.5">{m.size} • Uploaded {m.date}</span>
                      </div>
                      <span className="bg-primary-50 text-primary-600 border border-primary-100 text-[10px] font-bold px-1.5 py-0.5 rounded-sm">
                        Active
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 6: Documentation Guides */}
          {activeTab === 'guides' && (
            <div className="space-y-8 text-left">
              
              <div className="bg-slate-50 p-5 rounded-2xl border border-slate-150 space-y-1">
                <h3 className="font-display font-bold text-sm text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
                  <BookOpen className="text-primary-600 w-5 h-5" />
                  Official CMS Training &amp; Operational Manuals
                </h3>
                <p className="text-xs text-slate-500 leading-relaxed font-sans">
                  The following five guides have been integrated to help local staff edit homepage contents, moderate reviews, configure SEO, and audit uploaded photos securely.
                </p>
              </div>

              {/* 5 Collapsible/Styled Document Cards */}
              <div className="space-y-6">
                
                {/* Guide 1: CMS Training Guide */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-3 shadow-xs">
                  <h4 className="font-display font-extrabold text-sm sm:text-base text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                    <span className="bg-primary-600 text-white w-6 h-6 rounded-md text-xs font-bold font-mono flex items-center justify-center">1</span>
                    CMS Training Guide: Portal Overview
                  </h4>
                  <div className="text-xs text-slate-600 leading-relaxed space-y-2 font-sans">
                    <p>
                      Welcome to the Apex Plumbing CMS Core. This dashboard serves as the administrative cockpit for managing digital business cards, local SEO, customer inquiries, and catalog pricing.
                    </p>
                    <p>
                      <strong>Access Authority:</strong> Authorized access is restricted to plumbers and administrative coordinators. No custom credential sync is needed for the local browser cookie persistence.
                    </p>
                    <p className="bg-slate-50 p-2.5 rounded-lg border border-slate-150 font-mono text-[10px]">
                      ✔ LocalStorage Engine: Lead rosters, company profiles, services start-rates, and testimonial pools are cached inside local browser storage to persist edits seamlessly across tabs.
                    </p>
                  </div>
                </div>

                {/* Guide 2: Basic Content Editing Manual */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-3 shadow-xs">
                  <h4 className="font-display font-extrabold text-sm sm:text-base text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                    <span className="bg-primary-600 text-white w-6 h-6 rounded-md text-xs font-bold font-mono flex items-center justify-center">2</span>
                    Basic Content Editing Manual: Core Services
                  </h4>
                  <div className="text-xs text-slate-600 leading-relaxed space-y-2 font-sans">
                    <p>
                      To modify homepage text blocks, pricing values, or service descriptions:
                    </p>
                    <ul className="list-disc pl-5 space-y-1 mt-1 text-slate-500">
                      <li>Navigate to the <strong>&ldquo;Content Editor (CMS)&rdquo;</strong> tab above.</li>
                      <li>To update office numbers or diagnostic dispatches, modify the <strong>Global Company Contacts</strong> form and click save.</li>
                      <li>To adjust price thresholds, click the edit icon next to the service item. Alter values in the inline inputs, and click save.</li>
                      <li>Navigate back to standard services page to verify layout structures.</li>
                    </ul>
                  </div>
                </div>

                {/* Guide 3: Image Upload Instructions */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-3 shadow-xs">
                  <h4 className="font-display font-extrabold text-sm sm:text-base text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                    <span className="bg-primary-600 text-white w-6 h-6 rounded-md text-xs font-bold font-mono flex items-center justify-center">3</span>
                    Image Upload Instructions &amp; Specifications
                  </h4>
                  <div className="text-xs text-slate-600 leading-relaxed space-y-2 font-sans">
                    <p>
                      High-quality photos are essential for remote quote estimations. To handle files successfully:
                    </p>
                    <p>
                      <strong>File Constraints:</strong> Supported formats include `.jpg`, `.jpeg`, `.png`, and `.webp`. The maximum size allowed per asset is 10 megabytes.
                    </p>
                    <p>
                      <strong>How to upload:</strong> In the <strong>&ldquo;Media Vault&rdquo;</strong> tab, click the upload button to select assets, or drag-and-drop your asset directly into the dashed quote-wizard dropzone. Real-time diagnostic mockups will automatically pre-generate a preview.
                    </p>
                  </div>
                </div>

                {/* Guide 4: Testimonial Management Guide */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-3 shadow-xs">
                  <h4 className="font-display font-extrabold text-sm sm:text-base text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                    <span className="bg-primary-600 text-white w-6 h-6 rounded-md text-xs font-bold font-mono flex items-center justify-center">4</span>
                    Testimonial Moderation &amp; Review Management
                  </h4>
                  <div className="text-xs text-slate-600 leading-relaxed space-y-2 font-sans">
                    <p>
                      Customer reviews represent primary social proof for lead conversion. To moderate existing feedback:
                    </p>
                    <ul className="list-disc pl-5 space-y-1 text-slate-500">
                      <li>Submissions made on the <strong>Testimonials page</strong> are published instantly as &ldquo;Verified Clients&rdquo;.</li>
                      <li>To moderate slurs or formatting errors, find the review item inside the <strong>Customer Review Moderator</strong> sub-panel under Content Editor.</li>
                      <li>Click the red delete icon next to the review block to permanently strip the item from your public feed.</li>
                    </ul>
                  </div>
                </div>

                {/* Guide 5: SEO Update Guide */}
                <div className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 space-y-3 shadow-xs">
                  <h4 className="font-display font-extrabold text-sm sm:text-base text-slate-900 flex items-center gap-2 border-b border-slate-100 pb-2">
                    <span className="bg-primary-600 text-white w-6 h-6 rounded-md text-xs font-bold font-mono flex items-center justify-center">5</span>
                    Search Engine Optimization (SEO) Update Manual
                  </h4>
                  <div className="text-xs text-slate-600 leading-relaxed space-y-2 font-sans">
                    <p>
                      To maintain local rankings (e.g. ranking high on Google Maps search blocks):
                    </p>
                    <ul className="list-disc pl-5 space-y-1 text-slate-500">
                      <li>Go to <strong>SEO Settings</strong> tab to modify meta titles and meta descriptions.</li>
                      <li>Ensure descriptions are below 160 characters to prevent truncated results on search pages.</li>
                      <li>Include location-based keywords: <i>&ldquo;plumber near me&rdquo;, &ldquo;Metro City leak repair&rdquo;, &ldquo;Oakridge drain clearing&rdquo;</i>.</li>
                      <li>Structured local business JSON-LD schemas are automatically injected in the page footer.</li>
                    </ul>
                  </div>
                </div>

              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
}
