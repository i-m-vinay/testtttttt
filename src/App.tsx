import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Mail, Clock, ShieldCheck, ChevronDown, Check, Info } from 'lucide-react';
import { AppRoute } from './types';

// Page imports
import Home from './pages/Home';
import Trademarks from './pages/Trademarks';
import Copyright from './pages/Copyright';
import Patents from './pages/Patents';
import GlobalTM from './pages/GlobalTM';
import BusinessSetup from './pages/BusinessSetup';
import Accellx from './pages/Accellx';
import Blog from './pages/Blog';
import About from './pages/About';
import Contact from './pages/Contact';
import UtilityPages from './pages/UtilityPages';

// Component imports in modal layout
import LeadForm from './components/LeadForm';

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>('home');
  const [subPage, setSubPage] = useState<'faq' | 'privacy' | 'terms' | 'disclaimer' | 'careers' | 'consultation' | 'thankyou'>('faq');
  const [readPostSlug, setReadPostSlug] = useState<string | null>(null);

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);

  // Modals
  const [isAuditOpen, setIsAuditOpen] = useState(false);
  const [activeJobTitle, setActiveJobTitle] = useState<string | null>(null);

  // Careers form state
  const [careerName, setCareerName] = useState('');
  const [careerPhone, setCareerPhone] = useState('');
  const [careerEmail, setCareerEmail] = useState('');
  const [careerResume, setCareerResume] = useState<File | null>(null);
  const [careerPending, setCareerPending] = useState(false);

  // Alert State
  const [alertMessage, setAlertMessage] = useState<string | null>(null);

  // Auto-dismiss alert
  useEffect(() => {
    if (alertMessage) {
      const t = setTimeout(() => setAlertMessage(null), 5000);
      return () => clearTimeout(t);
    }
  }, [alertMessage]);

  const handleShowAlert = (msg: string) => {
    setAlertMessage(msg);
    // If we receive a success alert, open the thank-you screen for better UX flow
    if (msg.includes('Received') || msg.includes('Filing') || msg.includes('Scheduled')) {
      setIsAuditOpen(false);
      setSubPage('thankyou');
      setCurrentRoute('utility');
    }
  };

  const handleNavigate = (route: AppRoute) => {
    setCurrentRoute(route);
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    setReadPostSlug(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleNavigateSubPage = (page: typeof subPage) => {
    setSubPage(page);
    setCurrentRoute('utility');
    setMobileMenuOpen(false);
    setServicesDropdownOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleReadPost = (slug: string | null) => {
    setReadPostSlug(slug);
    setCurrentRoute('blog');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleCareerSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!careerName || !careerPhone) return;
    setCareerPending(true);
    await new Promise((r) => setTimeout(r, 1500));
    setCareerPending(false);
    setActiveJobTitle(null);
    setCareerName('');
    setCareerPhone('');
    setCareerEmail('');
    setCareerResume(null);
    handleShowAlert('🎉 Application Submitted! Our operations team will schedule an interview.');
  };

  return (
    <div className="font-sans antialiased text-gray-800 bg-white min-h-screen flex flex-col justify-between">
      
      {/* Top Banner Notice */}
      <div className="bg-primary-navy text-white text-[11px] font-light py-2 px-4 shadow-sm select-none border-b border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1.5">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1"><Clock size={12} className="text-orange-cta" /> Business hours: Mon - Fri, 9am - 6pm</span>
            <span className="hidden md:flex items-center gap-1"><ShieldCheck size={12} className="text-emerald-400" /> CGPDTM &amp; MCA Registered Attorneys</span>
          </div>
          <div className="flex items-center gap-3">
            <a href="tel:+919324090425" className="hover:text-orange-cta transition-smooth flex items-center gap-1 font-medium">📞 +91 93240 90425</a>
            <span>•</span>
            <a href="mailto:help@iprosolutions.co.in" className="hover:text-orange-cta transition-smooth flex items-center gap-1 text-[10.5px]">help@iprosolutions.co.in</a>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header className="sticky top-0 bg-white/95 backdrop-blur-md border-b border-border-slate z-40 select-none shadow-sm h-16 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex items-center justify-between">
          
          {/* Logo Brand */}
          <button
            onClick={() => handleNavigate('home')}
            className="flex items-center gap-2 relative bg-transparent border-0 cursor-pointer outline-none focus:scale-98 transition-smooth focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-primary-navy flex items-center justify-center font-serif text-white font-bold leading-none text-[19px] border-b-2 border-orange-cta">
              IP
            </div>
            <div className="text-left font-serif">
              <span className="block font-bold text-base sm:text-[17px] text-primary-navy tracking-tight leading-none">I-Pro Solutions</span>
              <span className="block text-[8.5px] uppercase font-bold text-orange-cta tracking-widest mt-0.5 leading-none">Advocacy &amp; Growth</span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            
            <button
              onClick={() => handleNavigate('home')}
              className={`text-xs font-bold uppercase tracking-wider transition-smooth cursor-pointer leading-tight focus:outline-none ${
                currentRoute === 'home' ? 'text-orange-cta' : 'text-neutral-slate hover:text-primary-navy'
              }`}
            >
              Home
            </button>

            {/* Services Dropdown */}
            <div className="relative">
              <button
                onClick={() => setServicesDropdownOpen(!servicesDropdownOpen)}
                className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1 transition-smooth cursor-pointer focus:outline-none leading-tight ${
                  ['trademarks', 'copyright', 'patents', 'global-tm'].includes(currentRoute)
                    ? 'text-orange-cta'
                    : 'text-neutral-slate hover:text-primary-navy'
                }`}
              >
                IP Services
                <ChevronDown size={12} className={`transition-smooth ${servicesDropdownOpen ? 'rotate-180 text-orange-cta' : ''}`} />
              </button>

              {servicesDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setServicesDropdownOpen(false)} />
                  <div className="absolute top-8 left-0 w-52 bg-white border border-border-slate py-2.5 rounded-xl shadow-xl z-20 animate-in fade-in slide-in-from-top-2 duration-150">
                    <button
                      onClick={() => handleNavigate('trademarks')}
                      className="w-full text-left px-4 py-2 text-xs font-semibold text-neutral-slate hover:text-orange-cta hover:bg-gray-50 cursor-pointer"
                    >
                      ™ Trademark Registration
                    </button>
                    <button
                      onClick={() => handleNavigate('copyright')}
                      className="w-full text-left px-4 py-2 text-xs font-semibold text-neutral-slate hover:text-orange-cta hover:bg-gray-50 cursor-pointer"
                    >
                      © Copyright Filing
                    </button>
                    <button
                      onClick={() => handleNavigate('patents')}
                      className="w-full text-left px-4 py-2 text-xs font-semibold text-neutral-slate hover:text-orange-cta hover:bg-gray-50 cursor-pointer"
                    >
                      💡 Patent Inventions
                    </button>
                    <button
                      onClick={() => handleNavigate('global-tm')}
                      className="w-full text-left px-4 py-2 text-xs font-semibold text-neutral-slate hover:text-orange-cta hover:bg-gray-50 cursor-pointer"
                    >
                      🌍 WIPO Global IP Madrid
                    </button>
                  </div>
                </>
              )}
            </div>

            <button
              onClick={() => handleNavigate('business-setup')}
              className={`text-xs font-bold uppercase tracking-wider transition-smooth cursor-pointer focus:outline-none leading-tight ${
                currentRoute === 'business-setup' ? 'text-orange-cta' : 'text-neutral-slate hover:text-primary-navy'
              }`}
            >
              Business Setup
            </button>

            <button
              onClick={() => handleNavigate('accellx')}
              className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 transition-smooth cursor-pointer focus:outline-none leading-tight ${
                currentRoute === 'accellx' ? 'text-accellx-teal' : 'text-neutral-slate hover:text-accellx-teal'
              }`}
            >
              <span>Accellx</span>
              <span className="bg-accellx-teal text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full select-none animate-pulse">CMO</span>
            </button>

            <button
              onClick={() => handleNavigate('blog')}
              className={`text-xs font-bold uppercase tracking-wider transition-smooth cursor-pointer focus:outline-none leading-tight ${
                currentRoute === 'blog' ? 'text-orange-cta' : 'text-neutral-slate hover:text-primary-navy'
              }`}
            >
              Blog
            </button>

            <button
              onClick={() => handleNavigate('about')}
              className={`text-xs font-bold uppercase tracking-wider transition-smooth cursor-pointer focus:outline-none leading-tight ${
                currentRoute === 'about' ? 'text-orange-cta' : 'text-neutral-slate hover:text-primary-navy'
              }`}
            >
              About
            </button>

            <button
              onClick={() => handleNavigate('contact')}
              className={`text-xs font-bold uppercase tracking-wider transition-smooth cursor-pointer focus:outline-none leading-tight ${
                currentRoute === 'contact' ? 'text-orange-cta' : 'text-neutral-slate hover:text-primary-navy'
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Desktop Right Button */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => setIsAuditOpen(true)}
              className="bg-orange-cta hover:bg-orange-cta-hover text-white text-xs font-bold py-2 px-5 rounded-lg shadow-md transition-smooth cursor-pointer focus:outline-none"
            >
              Free IP Search &rarr;
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-neutral-slate hover:text-primary-navy transition-smooth focus:outline-none cursor-pointer"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

        </div>
      </header>

      {/* Mobile Sidebar Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 z-40 bg-white/95 backdrop-blur-md pt-20 animate-in fade-in slide-in-from-right duration-200 select-none">
          <div className="px-6 flex flex-col gap-5 text-sm font-semibold text-primary-navy">
            
            <button
              onClick={() => handleNavigate('home')}
              className={`text-left py-1 w-full border-b border-border-slate/10 cursor-pointer ${currentRoute === 'home' ? 'text-orange-cta' : ''}`}
            >
              ✦ Home
            </button>

            <div className="space-y-2">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate">IP Services</span>
              <div className="pl-4 flex flex-col gap-3 text-xs">
                <button onClick={() => handleNavigate('trademarks')} className="text-left w-full">™ Trademark filing</button>
                <button onClick={() => handleNavigate('copyright')} className="text-left w-full">© Copyright drafting</button>
                <button onClick={() => handleNavigate('patents')} className="text-left w-full">💡 Patent specification</button>
                <button onClick={() => handleNavigate('global-tm')} className="text-left w-full">🌍 WIPO Global IP Madrid</button>
              </div>
            </div>

            <button
              onClick={() => handleNavigate('business-setup')}
              className={`text-left py-1 w-full border-b border-border-slate/10 cursor-pointer ${currentRoute === 'business-setup' ? 'text-orange-cta' : ''}`}
            >
              ✦ Business Incorporation LLP/Pvt Ltd
            </button>

            <button
              onClick={() => handleNavigate('accellx')}
              className={`text-left py-1 w-full border-b border-border-slate/10 cursor-pointer text-accellx-teal`}
            >
              ✦ AccellX Digital Scale (Fractional CMO)
            </button>

            <button
              onClick={() => handleNavigate('blog')}
              className={`text-left py-1 w-full border-b border-border-slate/10 cursor-pointer ${currentRoute === 'blog' ? 'text-orange-cta' : ''}`}
            >
              ✦ Knowledge Hub (Blog)
            </button>

            <button
              onClick={() => handleNavigate('about')}
              className={`text-left py-1 w-full border-b border-border-slate/10 cursor-pointer ${currentRoute === 'about' ? 'text-orange-cta' : ''}`}
            >
              ✦ Our Story / Founders
            </button>

            <button
              onClick={() => handleNavigate('contact')}
              className={`text-left py-1 w-full border-b border-border-slate/10 cursor-pointer ${currentRoute === 'contact' ? 'text-orange-cta' : ''}`}
            >
              ✦ Contact Mumbai HQ
            </button>

            <div className="pt-6">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsAuditOpen(true);
                }}
                className="w-full bg-orange-cta hover:bg-orange-cta-hover text-white text-xs font-bold py-3.5 rounded-lg text-center"
              >
                Free Instant IP Audit Report
              </button>
            </div>

          </div>
        </div>
      )}

      {/* Floating alert messages banner */}
      {alertMessage && (
        <div className="fixed top-18 right-4 max-w-sm bg-orange-cta text-white shadow-xl rounded-xl p-4 flex gap-3.5 border border-white/10 z-50 animate-in fade-in slide-in-from-top-4 duration-300">
          <span className="text-xl">💡</span>
          <div className="text-xs">
            <span className="font-bold block mb-0.5">Notification Banner:</span>
            <span className="font-light leading-relaxed">{alertMessage}</span>
          </div>
        </div>
      )}

      {/* Master Router Layout Switches */}
      <main className="flex-grow">
        {currentRoute === 'home' && (
          <Home
            onChangeRoute={handleNavigate}
            onOpenAudit={() => setIsAuditOpen(true)}
          />
        )}

        {currentRoute === 'trademarks' && (
          <Trademarks
            onOpenAudit={() => setIsAuditOpen(true)}
            onSubmitSuccess={handleShowAlert}
          />
        )}

        {currentRoute === 'copyright' && (
          <Copyright
            onOpenAudit={() => setIsAuditOpen(true)}
            onSubmitSuccess={handleShowAlert}
          />
        )}

        {currentRoute === 'patents' && (
          <Patents
            onOpenAudit={() => setIsAuditOpen(true)}
            onSubmitSuccess={handleShowAlert}
          />
        )}

        {currentRoute === 'global-tm' && (
          <GlobalTM
            onOpenAudit={() => setIsAuditOpen(true)}
          />
        )}

        {currentRoute === 'business-setup' && (
          <BusinessSetup
            onOpenAudit={() => setIsAuditOpen(true)}
          />
        )}

        {currentRoute === 'accellx' && (
          <Accellx
            onOpenAudit={() => setIsAuditOpen(true)}
          />
        )}

        {currentRoute === 'blog' && (
          <Blog
            readPostSlug={readPostSlug}
            onReadPost={handleReadPost}
            onOpenAudit={() => setIsAuditOpen(true)}
          />
        )}

        {currentRoute === 'about' && (
          <About
            onOpenAudit={() => setIsAuditOpen(true)}
          />
        )}

        {currentRoute === 'contact' && (
          <Contact
            onOpenAudit={() => setIsAuditOpen(true)}
            onSubmitSuccess={handleShowAlert}
          />
        )}

        {currentRoute === 'utility' && (
          <UtilityPages
            subPage={subPage}
            onChangeSubPage={(page) => setSubPage(page)}
            onOpenJob={(title) => setActiveJobTitle(title)}
            onSubmitSuccess={handleShowAlert}
            onGoHome={() => handleNavigate('home')}
          />
        )}
      </main>

      {/* Dynamic Slide-over Audit lead Sidebar Drawer */}
      {isAuditOpen && (
        <>
          <div className="fixed inset-0 bg-primary-navy/45 backdrop-blur-xs z-40" onClick={() => setIsAuditOpen(false)} />
          <div className="fixed inset-y-0 right-0 w-full sm:w-[460px] bg-white border-l border-border-slate z-50 p-6 shadow-2xl overflow-y-auto animate-in slide-in-from-right duration-300">
            <div className="flex justify-between items-center pb-4 border-b border-border-slate mb-6">
              <div>
                <h4 className="font-serif font-bold text-lg text-primary-navy">Free IP Valuation Report</h4>
                <p className="text-[10px] text-neutral-slate font-light mt-0.5 uppercase tracking-wider">Advocate-Led Registry conflicts audit</p>
              </div>
              <button onClick={() => setIsAuditOpen(false)} className="p-1 px-1.5 border border-border-slate rounded-lg text-neutral-slate hover:bg-gray-100 cursor-pointer">
                ✕
              </button>
            </div>

            <div className="bg-gray-50 p-4 border border-border-slate rounded-xl mb-6 text-xs text-neutral-slate font-light leading-relaxed">
              We compile deep phonetics, identical indexes and trademark registry classes, and send the full report to your mobile within 2 business hours.
            </div>

            <LeadForm serviceName="Side Panel Search" onSubmitSuccess={handleShowAlert} />
          </div>
        </>
      )}

      {/* Careers CV intake modal */}
      {activeJobTitle && (
        <div className="fixed inset-0 bg-primary-navy/45 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-border-slate w-full max-w-md p-6 rounded-2xl shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button
              onClick={() => setActiveJobTitle(null)}
              className="absolute top-4 right-4 text-neutral-slate hover:text-black py-0.5 px-1.5 border border-border-slate rounded text-xs cursor-pointer"
            >
              ✕
            </button>
            <h4 className="font-serif font-bold text-lg text-primary-navy leading-snug mb-1">Apply for Position</h4>
            <div className="text-[11px] text-orange-cta font-medium uppercase mb-4">{activeJobTitle}</div>

            <form onSubmit={handleCareerSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] font-bold uppercase text-neutral-slate mb-1">Your Full Name *</label>
                <input
                  type="text"
                  required
                  value={careerName}
                  onChange={(e) => setCareerName(e.target.value)}
                  placeholder="Candidate Name"
                  className="w-full bg-gray-50 border border-border-slate outline-none focus:border-orange-cta rounded-lg py-2 px-3 text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-neutral-slate mb-1">Mobile *</label>
                  <input
                    type="tel"
                    required
                    value={careerPhone}
                    onChange={(e) => setCareerPhone(e.target.value)}
                    placeholder="+91..."
                    className="w-full bg-gray-50 border border-border-slate outline-none focus:border-orange-cta rounded-lg py-2 px-3 text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold uppercase text-neutral-slate mb-1">Email</label>
                  <input
                    type="email"
                    value={careerEmail}
                    onChange={(e) => setCareerEmail(e.target.value)}
                    placeholder="name@email.com"
                    className="w-full bg-gray-50 border border-border-slate outline-none focus:border-orange-cta rounded-lg py-2 px-3 text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase text-neutral-slate mb-1">Upload Resume Resume (PDF) *</label>
                <div className="border-2 border-dashed border-border-slate rounded-lg p-4 text-center cursor-pointer hover:border-orange-cta/30 transition-smooth">
                  <span className="text-2xl block mb-1">📄</span>
                  <input
                    type="file"
                    required
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => {
                      if (e.target.files && e.target.files[0]) {
                        setCareerResume(e.target.files[0]);
                      }
                    }}
                    className="hidden"
                    id="career-file"
                  />
                  <label htmlFor="career-file" className="text-[11px] text-orange-cta font-bold cursor-pointer hover:underline block">
                    {careerResume ? careerResume.name : 'Choose File or Drag hree'}
                  </label>
                  <span className="text-[9px] text-neutral-slate block font-light mt-0.5">Maximum size: 5MB</span>
                </div>
              </div>

              <button
                type="submit"
                disabled={careerPending}
                className="w-full bg-orange-cta hover:bg-orange-cta-hover text-white text-xs font-semibold py-3 rounded-lg mt-2 transition-smooth"
              >
                {careerPending ? 'Submitting Application...' : 'Submit Application &rarr;'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating quick contact WhatsApp button trigger */}
      <a
        href="https://wa.me/919324090425"
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 w-12 h-12 bg-emerald-500 rounded-full flex items-center justify-center text-white shadow-xl transition-smooth hover:scale-105 z-30 select-none hover:bg-emerald-600"
      >
        <span className="text-xl">💬</span>
      </a>

      {/* Master Footer index */}
      <footer className="bg-primary-navy text-white text-xs select-none border-t border-white/5 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            
            {/* Column 1: Brand description and Mumbai directions link */}
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-white text-primary-navy flex items-center justify-center font-serif font-bold text-base border-b border-orange-cta">IP</div>
                <span className="font-serif font-bold text-base">I-Pro Solutions</span>
              </div>
              <p className="text-[11px] text-gray-300 font-light leading-relaxed">
                Registered advocates &amp; patent agent specialists. Linking Bar Council litigation safety with digital-first performance marketing scale centrally.
              </p>
              <div className="text-[11.5px] leading-relaxed font-light mt-4">
                📍 102, Ahmed Manor, Mazgaon, Mumbai – 400010<br />
                🚇 Nearest hub: <a href="https://maps.google.com/?q=Ahmed+Manor+Mazgaon+Mumbai+400010" target="_blank" rel="noopener noreferrer" className="text-orange-200 hover:underline">Byculla station (Central Line) &rarr;</a>
              </div>
            </div>

            {/* Column 2: IP Services list */}
            <div className="space-y-4">
              <h4 className="font-bold text-xs uppercase tracking-widest text-orange-200 border-b border-white/10 pb-2">IP Services</h4>
              <ul className="space-y-2 text-[11px] text-gray-300 font-light">
                <li><button onClick={() => handleNavigate('trademarks')} className="hover:text-white hover:underline cursor-pointer">™ Trademark filing packages</button></li>
                <li><button onClick={() => handleNavigate('trademarks')} className="hover:text-white hover:underline cursor-pointer">⚠️ Hearing reply responses</button></li>
                <li><button onClick={() => handleNavigate('copyright')} className="hover:text-white hover:underline cursor-pointer">© Literary &amp; Software Copyrights</button></li>
                <li><button onClick={() => handleNavigate('patents')} className="hover:text-white hover:underline cursor-pointer">💡 Provision specifications</button></li>
                <li><button onClick={() => handleNavigate('global-tm')} className="hover:text-white hover:underline cursor-pointer font-medium text-emerald-400">🌍 Madrid WIPO Global IP</button></li>
              </ul>
            </div>

            {/* Column 3: Corporate registries & AccellX */}
            <div className="space-y-4">
              <h4 className="font-bold text-xs uppercase tracking-widest text-orange-200 border-b border-white/10 pb-2">Business Scale</h4>
              <ul className="space-y-2 text-[11px] text-gray-300 font-light">
                <li><button onClick={() => handleNavigate('business-setup')} className="hover:text-white hover:underline cursor-pointer">🏢 Pvt. Ltd. Incorporation</button></li>
                <li><button onClick={() => handleNavigate('business-setup')} className="hover:text-white hover:underline cursor-pointer">🤝 LLP Partnership deeds</button></li>
                <li><button onClick={() => handleNavigate('business-setup')} className="hover:text-white hover:underline cursor-pointer">🚀 Startup India DPIIT rebate</button></li>
                <li><button onClick={() => handleNavigate('accellx')} className="hover:text-white hover:underline cursor-pointer font-medium text-accellx-teal">✦ AccellX fractional CMO</button></li>
              </ul>
            </div>

            {/* Column 4: Shortcuts and help links */}
            <div className="space-y-4">
              <h4 className="font-bold text-xs uppercase tracking-widest text-orange-200 border-b border-white/10 pb-2">Help &amp; Career Links</h4>
              <ul className="space-y-2 text-[11px] text-gray-300 font-light">
                <li><button onClick={() => handleNavigateSubPage('faq')} className="hover:text-white hover:underline cursor-pointer">❓ Full Support FAQ hub</button></li>
                <li><button onClick={() => handleNavigateSubPage('careers')} className="hover:text-white hover:underline cursor-pointer font-medium text-orange-200">💼 Work with us / Careers</button></li>
                <li><button onClick={() => handleNavigateSubPage('privacy')} className="hover:text-white hover:underline cursor-pointer">🔒 Privacy Policy</button></li>
                <li><button onClick={() => handleNavigateSubPage('terms')} className="hover:text-white hover:underline cursor-pointer">📄 Terms of Service</button></li>
                <li><button onClick={() => handleNavigateSubPage('disclaimer')} className="hover:text-white hover:underline cursor-pointer">⚖️ Legal Disclaimer</button></li>
              </ul>
            </div>

          </div>

          {/* Sub Legal Footer Bar */}
          <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10.5px] text-gray-400 font-light text-center sm:text-left">
            <div>
              © 2017 - 2026 I-Pro Solutions (Mazgaon, Mumbai). All rights reserved.<br />
              <span className="text-[9.5px]">Subject to legal parameters under advocate confidentiality charters pan-India.</span>
            </div>
            <div className="flex gap-4">
              <button onClick={() => handleNavigateSubPage('privacy')} className="hover:underline">Privacy</button>
              <span>•</span>
              <button onClick={() => handleNavigateSubPage('terms')} className="hover:underline">Terms</button>
              <span>•</span>
              <button onClick={() => handleNavigateSubPage('disclaimer')} className="hover:underline">Disclaimer</button>
            </div>
          </div>

        </div>
      </footer>

    </div>
  );
}
