import React, { useState, useEffect } from 'react';
import { Phone, Calendar, ShieldCheck, AlertCircle, Lock } from 'lucide-react';

// Import Types
import { Lead, Service, Testimonial, CompanyInfo, SEOSettings, PageContent } from './types';

// Import Initial Data
import { 
  initialLeads, 
  initialServices, 
  initialTestimonials, 
  initialCompanyInfo, 
  initialSEOSettings,
  initialPageContent,
  initialTeamMembers
} from './data/initialData';

// Import Components
import Header from './components/Header';
import Footer from './components/Footer';
import Hero from './components/Hero';
import FeaturedServices from './components/FeaturedServices';
import TestimonialsSection from './components/TestimonialsSection';
import ServiceAreaMap from './components/ServiceAreaMap';
import FAQSection from './components/FAQSection';

// Import Page Views
import AboutPage from './components/pages/AboutPage';
import ServicesPage from './components/pages/ServicesPage';
import TestimonialsPage from './components/pages/TestimonialsPage';
import ContactPage from './components/pages/ContactPage';
import QuotePage from './components/pages/QuotePage';
import AdminDashboard from './components/admin/AdminDashboard';

export default function App() {
  const validPages = ['home', 'about', 'services', 'testimonials', 'contact', 'quote', 'admin'];

  // Navigation State — read hash on first render so admin tab loads instantly with no refresh needed
  const [currentPage, setCurrentPage] = useState<string>(() => {
    const hash = window.location.hash.replace('#', '');
    return validPages.includes(hash) ? hash : 'home';
  });
  const [activeServiceSlug, setActiveServiceSlug] = useState<string>('emergency-plumbing');
  const [preselectedService, setPreselectedService] = useState<string>('');

  // CMS State (Initialized from LocalStorage if available, otherwise fallback)
  const [leads, setLeads] = useState<Lead[]>(() => {
    const cached = localStorage.getItem('apex_plumbing_leads');
    return cached ? JSON.parse(cached) : initialLeads;
  });

  const [services, setServices] = useState<Service[]>(() => {
    const cached = localStorage.getItem('apex_plumbing_services');
    return cached ? JSON.parse(cached) : initialServices;
  });

  const [testimonials, setTestimonials] = useState<Testimonial[]>(() => {
    const cached = localStorage.getItem('apex_plumbing_testimonials');
    return cached ? JSON.parse(cached) : initialTestimonials;
  });

  const [companyInfo, setCompanyInfo] = useState<CompanyInfo>(() => {
    const cached = localStorage.getItem('apex_plumbing_company_info_v2');
    return cached ? JSON.parse(cached) : initialCompanyInfo;
  });

  const [seoSettings, setSeoSettings] = useState<SEOSettings>(() => {
    const cached = localStorage.getItem('apex_plumbing_seo_settings');
    return cached ? JSON.parse(cached) : initialSEOSettings;
  });

  const [pageContent, setPageContent] = useState<PageContent>(() => {
    const cached = localStorage.getItem('apex_plumbing_page_content');
    return cached ? JSON.parse(cached) : initialPageContent;
  });

  // Sync state changes with LocalStorage
  useEffect(() => {
    localStorage.setItem('apex_plumbing_leads', JSON.stringify(leads));
  }, [leads]);

  useEffect(() => {
    localStorage.setItem('apex_plumbing_services', JSON.stringify(services));
  }, [services]);

  useEffect(() => {
    localStorage.setItem('apex_plumbing_testimonials', JSON.stringify(testimonials));
  }, [testimonials]);

  useEffect(() => {
    localStorage.setItem('apex_plumbing_company_info_v2', JSON.stringify(companyInfo));
  }, [companyInfo]);

  useEffect(() => {
    localStorage.setItem('apex_plumbing_seo_settings', JSON.stringify(seoSettings));
  }, [seoSettings]);

  useEffect(() => {
    localStorage.setItem('apex_plumbing_page_content', JSON.stringify(pageContent));
  }, [pageContent]);

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      setCurrentPage(validPages.includes(hash) ? hash : 'home');
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Update URL hash whenever currentPage is manually set by navigation triggers
  const handlePageChange = (pageId: string) => {
    setCurrentPage(pageId);
    window.location.hash = pageId;
  };

  // Submission handler for incoming Leads (Quotes & Contact forms)
  const handleSubmitLead = (newLeadData: Omit<Lead, 'id' | 'status' | 'dateSubmitted'>) => {
    const newLead: Lead = {
      ...newLeadData,
      id: `l-${Math.random().toString(36).substr(2, 9)}`,
      status: 'new',
      dateSubmitted: new Date().toISOString()
    };
    
    setLeads(prev => [newLead, ...prev]);
  };

  // Submission handler for incoming custom customer reviews
  const handleSubmitReview = (newReviewData: Omit<Testimonial, 'id' | 'date'>) => {
    const newReview: Testimonial = {
      ...newReviewData,
      id: `t-${Math.random().toString(36).substr(2, 9)}`,
      date: new Date().toISOString().split('T')[0]
    };

    setTestimonials(prev => [newReview, ...prev]);
  };

  // Quick navigation to service detail view from service cards
  const handleSelectServiceDetail = (slug: string) => {
    setActiveServiceSlug(slug);
    handlePageChange('services');
  };

  // Admin panel: render standalone in its own tab — no header, footer, or conversion widgets
  if (currentPage === 'admin') {
    return (
      <AdminDashboard 
        leads={leads}
        setLeads={setLeads}
        services={services}
        setServices={setServices}
        testimonials={testimonials}
        setTestimonials={setTestimonials}
        companyInfo={companyInfo}
        setCompanyInfo={setCompanyInfo}
        seoSettings={seoSettings}
        setSeoSettings={setSeoSettings}
        pageContent={pageContent}
        setPageContent={setPageContent}
      />
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 relative">
      {/* Dynamic SEO Meta Title Injection */}
      <title>{seoSettings.metaTitle}</title>
      <meta name="description" content={seoSettings.metaDescription} />
      <meta name="keywords" content={seoSettings.keywords} />
      <link rel="canonical" href={seoSettings.canonicalUrl} />
      <meta property="og:title" content={seoSettings.ogTitle} />
      <meta property="og:description" content={seoSettings.ogDescription} />
      <meta property="og:image" content={seoSettings.ogImageUrl} />
      <meta property="og:url" content={seoSettings.canonicalUrl} />
      <meta property="og:type" content="website" />

      {/* Header and 24/7 Ticker Banner */}
      <Header 
        currentPage={currentPage} 
        setCurrentPage={handlePageChange} 
        companyInfo={companyInfo}
      />

      {/* Primary Page Viewer Switchboard */}
      <main className="flex-grow">
        {currentPage === 'home' && (
          <div className="space-y-0">
            <Hero 
              companyInfo={companyInfo} 
              onSubmitLead={handleSubmitLead} 
              setCurrentPage={handlePageChange}
              pageContent={pageContent}
            />
            <FeaturedServices 
              services={services} 
              onSelectService={handleSelectServiceDetail} 
              setCurrentPage={handlePageChange}
              companyInfo={companyInfo}
            />
            <TestimonialsSection 
              testimonials={testimonials} 
              setCurrentPage={handlePageChange}
            />
            <ServiceAreaMap 
              companyInfo={companyInfo} 
              setCurrentPage={handlePageChange}
            />
            <FAQSection 
              setCurrentPage={handlePageChange}
            />
          </div>
        )}

        {currentPage === 'about' && (
          <AboutPage 
            teamMembers={initialTeamMembers} 
            companyInfo={companyInfo}
            setCurrentPage={handlePageChange}
          />
        )}

        {currentPage === 'services' && (
          <ServicesPage 
            services={services}
            activeServiceSlug={activeServiceSlug}
            setActiveServiceSlug={setActiveServiceSlug}
            setCurrentPage={handlePageChange}
            setPreselectedService={setPreselectedService}
          />
        )}

        {currentPage === 'testimonials' && (
          <TestimonialsPage 
            testimonials={testimonials}
            onSubmitReview={handleSubmitReview}
          />
        )}

        {currentPage === 'contact' && (
          <ContactPage 
            companyInfo={companyInfo}
            onSubmitLead={handleSubmitLead}
          />
        )}

        {currentPage === 'quote' && (
          <QuotePage 
            preselectedService={preselectedService}
            setPreselectedService={setPreselectedService}
            onSubmitLead={handleSubmitLead}
          />
        )}
      </main>

      {/* Conversion Element 1: Sticky Mobile Call Button */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-45 bg-slate-900 border-t border-slate-800 p-3 flex justify-between items-center shadow-2xl">
        <div className="text-left">
          <span className="text-[9px] text-red-500 font-extrabold uppercase tracking-widest block animate-pulse">● Emergency Active</span>
          <span className="text-xs text-white font-bold block">{companyInfo.emergencyPhone}</span>
        </div>
        <a 
          href={`tel:${companyInfo.emergencyPhone}`}
          className="bg-red-600 hover:bg-red-700 text-white font-bold text-xs py-2.5 px-5 rounded-lg shadow-lg flex items-center gap-1.5 animate-bounce"
          id="sticky-mobile-call-cta"
        >
          <Phone className="w-3.5 h-3.5 fill-current" />
          Dispatch Crew
        </a>
      </div>

      {/* Conversion Element 2: Floating Desktop Appointment Button */}
      <div className="hidden lg:block fixed bottom-6 right-6 z-45">
        <button 
          onClick={() => {
            handlePageChange('quote');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="bg-accent-500 hover:bg-accent-600 text-white font-sans font-bold text-sm px-6 py-4 rounded-full shadow-2xl border-2 border-white flex items-center gap-2 transform hover:-translate-y-1 transition-all"
          id="floating-desktop-quote-cta"
        >
          <Calendar className="w-4 h-4" />
          Book Free Quote (Save $50)
        </button>
      </div>

      {/* Floating Admin Portal Access Widget for Owner */}
      <div className="fixed bottom-20 sm:bottom-6 left-6 z-45 group">
        <a
          href="/#admin"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-slate-900/95 hover:bg-slate-950 backdrop-blur-md text-white p-3.5 sm:p-4 rounded-full shadow-2xl border border-slate-800/80 flex items-center justify-center gap-2 transition-all duration-300 transform hover:scale-105 cursor-pointer"
          title="Panel de Control (Administrador)"
          id="floating-admin-portal-shortcut"
        >
          <Lock className="w-4 h-4 text-accent-500 group-hover:rotate-12 transition-transform duration-300 shrink-0" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out text-xs font-bold font-sans tracking-wide whitespace-nowrap">
            Panel de Control
          </span>
        </a>
      </div>

      {/* Promotional Tracking Indicator */}
      <div className="bg-slate-100 text-center text-[10px] text-slate-500 py-1.5 border-t border-slate-200">
        📞 Promotional tracking enabled: standard call line and booking metrics configured for local SEO.
      </div>

      {/* Footer Sitemap */}
      <Footer 
        setCurrentPage={handlePageChange} 
        companyInfo={companyInfo}
      />
    </div>
  );
}
