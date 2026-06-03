import React, { useEffect, useState } from 'react';
import { AppRoute } from '../types';
import TrademarkClassPredictor from '../components/TrademarkClassPredictor';

interface Props {
  onChangeRoute: (route: AppRoute) => void;
  onOpenAudit: () => void;
}

export default function Home({ onChangeRoute, onOpenAudit }: Props) {
  const [counts, setCounts] = useState({ tm: 0, rate: 0, patents: 0, years: 0 });

  useEffect(() => {
    const duration = 1200;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3); // Cubic ease out

      setCounts({
        tm: Math.round(ease * 10000),
        rate: Math.round(ease * 98),
        patents: Math.round(ease * 500),
        years: Math.round(ease * 7)
      });

      if (progress < 1) {
        requestAnimationFrame(tick);
      }
    };
    requestAnimationFrame(tick);
  }, []);

  const quickServices = [
    { label: 'Trademark Registration', route: 'trademarks' as AppRoute, icon: '™', desc: 'Protect your brand name and logo. From ₹6,999 incl. govt fee.' },
    { label: 'Copyright Registration', route: 'copyright' as AppRoute, icon: '©', desc: 'Literary, software, music and artistic works. Official record.' },
    { label: 'Patent Filing', route: 'patents' as AppRoute, icon: '💡', desc: 'Prior art search, drafting, provisional and PCT filing.' },
    { label: 'Global IP Protection', route: 'global-tm' as AppRoute, icon: '🌍', desc: 'Madrid Protocol — one application, 100+ countries.' },
    { label: 'Business Registration', route: 'business-setup' as AppRoute, icon: '🏢', desc: 'Company incorporation, FDI compliance, India market entry.' },
    { label: 'AccellX Growth Platform', route: 'accellx' as AppRoute, icon: '📈', desc: 'Performance marketing, ecommerce and brand strategy.' },
  ];

  return (
    <div className="animate-in fade-in duration-200 bg-slate-50">
      
      {/* Hero Section */}
      <section className="relative bg-white py-20 px-6 sm:px-12 md:py-28 overflow-hidden border-b border-slate-200">
        <div className="absolute inset-0 pointer-events-none opacity-40">
          <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-slate-100 rounded-full blur-[100px]" />
          <div className="absolute bottom-10 left-1/4 w-[350px] h-[350px] bg-slate-100 rounded-full blur-[80px]" />
        </div>

        <div className="relative max-w-5xl mx-auto text-center z-10">
          <div className="mb-6 inline-block">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-accellx-teal border-l-2 border-accellx-teal pl-3 mb-2 block text-left sm:text-center sm:border-l-0 sm:pl-0">
              Next-Gen IP Infrastructure &amp; Scaling
            </span>
          </div>

          <h1 className="font-sans font-black text-5xl sm:text-7xl text-primary-navy leading-[0.92] tracking-tighter mb-8">
            Protect Your <br className="hidden sm:inline" />
            <span className="italic font-serif font-light text-slate-400">Brand.</span><br />
            Scale Your Business.
          </h1>

          <p className="text-slate-600 font-light text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10">
            India's leading IP consulting firm combined with AccellX — our integrated growth engine. One team for trademark, copyright, patent, and business growth.
          </p>

          <div className="flex justify-center gap-4 flex-wrap mb-14">
            <button
              onClick={onOpenAudit}
              className="bg-orange-cta hover:bg-orange-cta-hover text-white px-8 py-3.5 rounded-sm font-bold text-sm shadow-lg shadow-orange-200/50 uppercase tracking-widest transition-smooth cursor-pointer active:scale-98"
            >
              Get Free Audit
            </button>
            <button
              onClick={() => onChangeRoute('accellx')}
              className="bg-primary-navy hover:bg-neutral-800 text-white px-8 py-3.5 rounded-sm font-bold text-sm uppercase tracking-widest transition-smooth cursor-pointer active:scale-98"
            >
              Explore AccellX &rarr;
            </button>
          </div>

          {/* Inline short stats configured to Editorial columns */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-10 border-t border-slate-200 max-w-3xl mx-auto text-left">
            <div className="flex flex-col">
              <span className="text-4xl font-extrabold text-primary-navy tracking-tighter">10,000+</span>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-1">Registrations</span>
            </div>
            <div className="flex flex-col">
              <span className="text-4xl font-extrabold text-accellx-teal tracking-tighter">98%</span>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-1">Success Rate</span>
            </div>
            <div className="flex flex-col">
              <span className="text-4xl font-extrabold text-primary-navy tracking-tighter">100+</span>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-1">Countries Served</span>
            </div>
            <div className="flex flex-col">
              <span className="text-4xl font-extrabold text-primary-navy tracking-tighter">7+ Years</span>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-1">IP Advocacy</span>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="bg-primary-navy py-5 text-white/95 border-y border-slate-800 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] uppercase tracking-wider font-semibold text-slate-300">
          <div className="flex items-center gap-2">
            <span className="text-accellx-teal">✔</span> Gov fee included · No hidden charges
          </div>
          <div className="flex items-center gap-2">
            <span className="text-accellx-teal">✔</span> Registered advocates · Legal &amp; Finance experts
          </div>
          <div className="flex items-center gap-2">
            <span className="text-accellx-teal">✔</span> 2-hour response · Mon–Fri 9am–6pm IST
          </div>
          <div className="flex items-center gap-2">
            <span className="text-accellx-teal">✔</span> In partnership with Admane &amp; Associates
          </div>
        </div>
      </section>

      {/* Stats counter sections */}
      <section className="py-14 bg-slate-50 select-none border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-0 rounded-sm overflow-hidden border border-slate-200 bg-white">
            <div className="p-8 text-center border-r border-b lg:border-b-0 border-slate-200">
              <span className="text-4xl sm:text-5xl font-black text-primary-navy tracking-tighter block">
                {counts.tm.toLocaleString('en-IN')}+
              </span>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-2 block">Trademark Registrations</span>
            </div>
            <div className="p-8 text-center border-b lg:border-b-0 md:border-r border-slate-200">
              <span className="text-4xl sm:text-5xl font-black text-accellx-teal tracking-tighter block">
                {counts.rate}%
              </span>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-2 block">Success Rate</span>
            </div>
            <div className="p-8 text-center border-r border-slate-200">
              <span className="text-4xl sm:text-5xl font-black text-primary-navy tracking-tighter block">
                {counts.patents}+
              </span>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-2 block">Patents Filed</span>
            </div>
            <div className="p-8 text-center">
              <span className="text-4xl sm:text-5xl font-black text-primary-navy tracking-tighter block">
                {counts.years}+
              </span>
              <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-2 block">Years Experience</span>
            </div>
          </div>
        </div>
      </section>

      {/* Most Requested Services */}
      <section className="py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-accellx-teal border-l-2 border-accellx-teal pl-3 mb-2 inline-block">Quick Access</span>
            <h2 className="text-3xl sm:text-5xl font-sans font-black tracking-tighter text-primary-navy leading-[0.95] mt-1">
              Most Requested Services
            </h2>
            <p className="text-slate-500 text-sm mt-3 font-light">
              The services our clients use most. All handled end-to-end by registered advocates and IP specialists.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {quickServices.map((card) => (
              <button
                key={card.label}
                onClick={() => handleLinkClick(card.route)}
                className="bg-slate-50/50 border border-slate-200 p-6 rounded-sm text-left hover:scale-[1.01] hover:border-orange-cta hover:bg-white transition-smooth group flex flex-col justify-between max-w-full focus:outline-none cursor-pointer"
              >
                <div>
                  <div className="text-3xl mb-4 group-hover:scale-105 transition-smooth origin-left">
                    {card.icon}
                  </div>
                  <h3 className="font-bold text-[16px] text-primary-navy mb-2 group-hover:text-orange-cta transition-smooth font-sans">
                    {card.label}
                  </h3>
                  <p className="text-slate-500 text-[13px] leading-relaxed font-light mb-4 font-sans">
                    {card.desc}
                  </p>
                </div>
                <span className="text-xs font-bold text-orange-cta group-hover:underline mt-2 uppercase tracking-wider">
                  View Details &rarr;
                </span>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Complete Service Range */}
      <section className="py-20 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary-navy border-l-2 border-primary-navy pl-3 mb-2 inline-block">Complete Service Range</span>
            <h2 className="text-3xl sm:text-5xl font-sans font-black tracking-tighter text-primary-navy leading-[0.95] mt-1">Our Services</h2>
            <p className="text-slate-500 text-sm font-light mt-3">Every IP and growth service we offer — grouped by category for easy navigation.</p>
          </div>

          <div className="space-y-12">
            {/* Category 1: Trademark */}
            <div>
              <div className="text-[10px] font-bold text-orange-cta uppercase tracking-[0.25em] border-b border-slate-200 pb-2.5 mb-4">
                ™ Trademark Services
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <button onClick={() => handleLinkClick('trademarks')} className="p-5 bg-white hover:bg-orange-50/50 border border-slate-200 hover:border-orange-cta rounded-sm text-left transition-smooth group cursor-pointer focus:outline-none">
                  <span className="text-xl">🔎</span>
                  <h4 className="font-bold text-xs text-primary-navy mt-3 group-hover:text-orange-cta transition-smooth uppercase tracking-wider">Trademark Search</h4>
                  <p className="text-[11.5px] text-slate-500 mt-1 font-light">Check availability before you file</p>
                </button>
                <button onClick={() => handleLinkClick('trademarks')} className="p-5 bg-white hover:bg-orange-50/50 border border-slate-200 hover:border-orange-cta rounded-sm text-left transition-smooth group cursor-pointer focus:outline-none">
                  <span className="text-xl">🔄</span>
                  <h4 className="font-bold text-xs text-primary-navy mt-3 group-hover:text-orange-cta transition-smooth uppercase tracking-wider">Trademark Renewal</h4>
                  <p className="text-[11.5px] text-slate-500 mt-1 font-light">Before your 10-year mark lapses</p>
                </button>
                <button onClick={() => handleLinkClick('trademarks')} className="p-5 bg-white hover:bg-orange-50/50 border border-slate-200 hover:border-orange-cta rounded-sm text-left transition-smooth group cursor-pointer focus:outline-none">
                  <span className="text-xl">⚖️</span>
                  <h4 className="font-bold text-xs text-primary-navy mt-3 group-hover:text-orange-cta transition-smooth uppercase tracking-wider">Trademark Objection</h4>
                  <p className="text-[11.5px] text-slate-500 mt-1 font-light">Expert reply · 98% success rate</p>
                </button>
                <button onClick={() => handleLinkClick('trademarks')} className="p-5 bg-white hover:bg-orange-50/50 border border-slate-200 hover:border-orange-cta rounded-sm text-left transition-smooth group cursor-pointer focus:outline-none">
                  <span className="text-xl">🔗</span>
                  <h4 className="font-bold text-xs text-primary-navy mt-3 group-hover:text-orange-cta transition-smooth uppercase tracking-wider">Trademark Assignment</h4>
                  <p className="text-[11.5px] text-slate-500 mt-1 font-light">Transfer or license your mark</p>
                </button>
              </div>
            </div>

            {/* Category 2: Copyright & Patent */}
            <div>
              <div className="text-[10px] font-bold text-primary-navy uppercase tracking-[0.25em] border-b border-slate-200 pb-2.5 mb-4">
                © Copyright &amp; 💡 Patent Services
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <button onClick={() => handleLinkClick('copyright')} className="p-5 bg-white hover:bg-slate-100/55 border border-slate-200 hover:border-slate-900 rounded-sm text-left transition-smooth group cursor-pointer focus:outline-none">
                  <span className="text-xl">🛡️</span>
                  <h4 className="font-bold text-xs text-primary-navy mt-3 group-hover:text-slate-900 transition-smooth uppercase tracking-wider">Copyright Infringement</h4>
                  <p className="text-[11.5px] text-slate-500 mt-1 font-light">C&amp;D notices, court actions</p>
                </button>
                <button onClick={() => handleLinkClick('patents')} className="p-5 bg-white hover:bg-slate-100/55 border border-slate-200 hover:border-slate-900 rounded-sm text-left transition-smooth group cursor-pointer focus:outline-none">
                  <span className="text-xl">🔍</span>
                  <h4 className="font-bold text-xs text-primary-navy mt-3 group-hover:text-slate-900 transition-smooth uppercase tracking-wider">Patent Prior Art Search</h4>
                  <p className="text-[11.5px] text-slate-500 mt-1 font-light">Patentability &amp; landscape audits</p>
                </button>
                <button onClick={() => handleLinkClick('patents')} className="p-5 bg-white hover:bg-slate-100/55 border border-slate-200 hover:border-slate-900 rounded-sm text-left transition-smooth group cursor-pointer focus:outline-none">
                  <span className="text-xl">📋</span>
                  <h4 className="font-bold text-xs text-primary-navy mt-3 group-hover:text-slate-900 transition-smooth uppercase tracking-wider">Provisional Specification</h4>
                  <p className="text-[11.5px] text-slate-500 mt-1 font-light">File confidential specs in 48 hrs</p>
                </button>
                <button onClick={() => handleLinkClick('global-tm')} className="p-5 bg-white hover:bg-slate-100/55 border border-slate-200 hover:border-slate-900 rounded-sm text-left transition-smooth group cursor-pointer focus:outline-none">
                  <span className="text-xl">🌍</span>
                  <h4 className="font-bold text-xs text-primary-navy mt-3 group-hover:text-slate-900 transition-smooth uppercase tracking-wider">PCT International Patents</h4>
                  <p className="text-[11.5px] text-slate-500 mt-1 font-light">Secure multi-country patent priority</p>
                </button>
              </div>
            </div>

            {/* Category 3: AccellX Growth */}
            <div>
              <div className="text-[10px] font-bold text-accellx-teal uppercase tracking-[0.25em] border-b border-slate-200 pb-2.5 mb-4">
                ✦ AccellX Growth
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <button onClick={() => handleLinkClick('accellx')} className="p-5 bg-white hover:bg-teal-50/50 border border-slate-200 hover:border-accellx-teal rounded-sm text-left transition-smooth group cursor-pointer focus:outline-none">
                  <span className="text-xl">📈</span>
                  <h4 className="font-bold text-xs text-primary-navy mt-3 group-hover:text-accellx-teal transition-smooth uppercase tracking-wider">Performance Marketing</h4>
                  <p className="text-[11.5px] text-slate-500 mt-1 font-light">Meta &amp; Google Ads with unified tracking</p>
                </button>
                <button onClick={() => handleLinkClick('accellx')} className="p-5 bg-white hover:bg-teal-50/50 border border-slate-200 hover:border-accellx-teal rounded-sm text-left transition-smooth group cursor-pointer focus:outline-none">
                  <span className="text-xl">🛒</span>
                  <h4 className="font-bold text-xs text-primary-navy mt-3 group-hover:text-accellx-teal transition-smooth uppercase tracking-wider">Ecommerce Operations</h4>
                  <p className="text-[11.5px] text-slate-500 mt-1 font-light">Amazon, Flipkart &amp; Zepto channels</p>
                </button>
                <button onClick={() => handleLinkClick('accellx')} className="p-5 bg-white hover:bg-teal-50/50 border border-slate-200 hover:border-accellx-teal rounded-sm text-left transition-smooth group cursor-pointer focus:outline-none">
                  <span className="text-xl">🏷️</span>
                  <h4 className="font-bold text-xs text-primary-navy mt-3 group-hover:text-accellx-teal transition-smooth uppercase tracking-wider">Brand Strategy</h4>
                  <p className="text-[11.5px] text-slate-500 mt-1 font-light">Postioning, identity, packaging design</p>
                </button>
                <button onClick={() => handleLinkClick('accellx')} className="p-5 bg-white hover:bg-teal-50/50 border border-slate-200 hover:border-accellx-teal rounded-sm text-left transition-smooth group cursor-pointer focus:outline-none">
                  <span className="text-xl">🌐</span>
                  <h4 className="font-bold text-xs text-primary-navy mt-3 group-hover:text-accellx-teal transition-smooth uppercase tracking-wider">CRO Web Development</h4>
                  <p className="text-[11.5px] text-slate-500 mt-1 font-light">Fast, conversion-optimised stores</p>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Trademark Class Tool section */}
      <section className="py-20 bg-gray-50/50 border-t border-b border-border-slate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <div className="sec-tag">Free Tool</div>
              <h2 className="sec-h2 text-3xl font-serif font-bold text-primary-navy mt-1">Know Your Trademark Class</h2>
              <p className="text-neutral-slate text-sm mt-3 leading-relaxed font-light mb-6">
                India uses the international Nice Classification with 45 distinct classes. Select your industry or type above to find where your products or services legally belong.
              </p>
              <div className="space-y-4">
                <div className="flex gap-3">
                  <span className="text-orange-cta text-lg mt-0.5">📋</span>
                  <div>
                    <h4 className="font-bold text-sm text-primary-navy">Goods (Classes 1–34)</h4>
                    <p className="text-xs text-neutral-slate mt-0.5 font-light">Physical items, ingredients, apparel, medicine and raw fabric.</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <span className="text-orange-cta text-lg mt-0.5">🛠</span>
                  <div>
                    <h4 className="font-bold text-sm text-primary-navy">Services (Classes 35–45)</h4>
                    <p className="text-xs text-neutral-slate mt-0.5 font-light">Consultancy, tech hubs, SaaS portals, coaching, advertising, cafes.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7">
              <TrademarkClassPredictor onOpenAudit={onOpenAudit} />
            </div>
          </div>
        </div>
      </section>

      {/* Why Trust section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="sec-tag">Why I-Pro</div>
            <h2 className="sec-h2 text-3xl font-serif font-bold text-primary-navy mt-1">Why 10,000+ Businesses Trust Us</h2>
            <p className="text-neutral-slate text-sm font-light mt-1">The primary reasons why solo founders and enterprise groups prefer our platform.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border border-border-slate p-6 rounded-2xl text-center bg-gray-50/20">
              <div className="text-3xl mb-3">🏆</div>
              <h4 className="font-bold text-[15px] text-primary-navy mb-1.5">Quality Excellence</h4>
              <p className="text-neutral-slate text-[12.5px] leading-relaxed font-light">Meticulous detail applied to every filing and petition. We maintain the highest standards.</p>
            </div>
            <div className="border border-border-slate p-6 rounded-2xl text-center bg-gray-50/20">
              <div className="text-3xl mb-3">💰</div>
              <h4 className="font-bold text-[15px] text-primary-navy mb-1.5">Transparent Fees</h4>
              <p className="text-neutral-slate text-[12.5px] leading-relaxed font-light">Govt fees and service charges clearly broken down upfront. Zero hidden surcharges.</p>
            </div>
            <div className="border border-border-slate p-6 rounded-2xl text-center bg-gray-50/20">
              <div className="text-3xl mb-3">🤝</div>
              <h4 className="font-bold text-[15px] text-primary-navy mb-1.5">Trusted Since 2017</h4>
              <p className="text-neutral-slate text-[12.5px] leading-relaxed font-light">10,000+ happy brand certificates issued across India with a 98% overall success rate.</p>
            </div>
            <div className="border border-border-slate p-6 rounded-2xl text-center bg-gray-50/20">
              <div className="text-3xl mb-3">⚡</div>
              <h4 className="font-bold text-[15px] text-primary-navy mb-1.5">End-to-End Support</h4>
              <p className="text-neutral-slate text-[12.5px] leading-relaxed font-light">Your designated IP advocate manages every examination and opposition hearing centrally.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive AccellX Section preview */}
      <section className="bg-primary-navy text-white py-20 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="inline-block bg-accellx-teal/20 text-accellx-teal border border-accellx-teal/30 text-xs font-semibold uppercase tracking-widest px-4 py-1.5 rounded-full select-none">
              AccellX Growth Platform
            </span>
            <h2 className="text-3xl sm:text-4.5xl font-serif font-bold leading-tight">
              Scale Your Online Revenue.<br />
              <span className="italic font-medium text-accellx-teal">Fully Integrated growth team.</span>
            </h2>
            <p className="text-gray-300 text-sm max-w-lg leading-relaxed font-light font-sans">
              Stop coordinating with multiple independent marketing, Amazon, and web agencies who blame each other. AccellX takes complete P&amp;L ownership with single-attribution Meta/Google channels.
            </p>
            <div className="flex gap-4 flex-wrap pt-2">
              <button
                onClick={() => handleLinkClick('accellx')}
                className="bg-accellx-teal hover:bg-accellx-teal-hover text-white text-xs font-semibold py-3 px-6 rounded-md shadow-md transition-smooth cursor-pointer"
              >
                Explore AccellX ✦
              </button>
              <a
                href="https://wa.me/919324090425"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/20 hover:bg-white/10 text-white text-xs font-semibold py-3 px-6 rounded-md transition-smooth"
              >
                Discuss Growth &rarr;
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="bg-white/5 border border-white/10 p-5 rounded-xl">
              <div className="text-2xl text-accellx-teal font-sans font-bold">+280%</div>
              <div className="text-xs text-gray-300 font-semibold mt-1">Average Revenue Growth</div>
              <p className="text-[11px] text-gray-400 mt-1 font-light leading-relaxed">Across active AccellX contract portfolios in 6 months</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-5 rounded-xl">
              <div className="text-2xl text-accellx-teal font-sans font-bold">−30%</div>
              <div className="text-xs text-gray-300 font-semibold mt-1">Reduction in CAC</div>
              <p className="text-[11px] text-gray-400 mt-1 font-light leading-relaxed">Achieved by pruning duplicate attribution channels</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-5 rounded-xl">
              <div className="text-2xl text-accellx-teal font-sans font-bold">3×</div>
              <div className="text-xs text-gray-300 font-semibold mt-1">Blended ROAS Average</div>
              <p className="text-[11px] text-gray-400 mt-1 font-light leading-relaxed">Stable returns on Meta &amp; Google shopping campaigns</p>
            </div>
            <div className="bg-white/5 border border-white/10 p-5 rounded-xl">
              <div className="text-2xl text-accellx-teal font-sans font-bold">12 Weeks</div>
              <div className="text-xs text-gray-300 font-semibold mt-1">Launch Onboarding</div>
              <p className="text-[11px] text-gray-400 mt-1 font-light leading-relaxed">Fast-paced roadmap execution to your first campaign</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <div className="sec-tag">Testimonials</div>
            <h2 class="sec-h2 text-3xl font-serif font-bold text-primary-navy mt-1">What Our Clients Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border border-border-slate p-6 rounded-2xl bg-gray-50/10 flex flex-col justify-between">
              <div>
                <div className="text-yellow-500 text-sm mb-3">★★★★★</div>
                <p className="text-xs text-neutral-slate font-light leading-relaxed italic mb-6">
                  "I-Pro transformed our brand protection strategy. Their expertise in trademark registration was invaluable for our beauty brand's expansion across India."
                </p>
              </div>
              <div className="flex items-center gap-2.5 pt-4 border-t border-border-slate/50">
                <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center font-bold text-xs">C</div>
                <div>
                  <h4 className="text-xs font-bold text-primary-navy">Chic Tips Beauty</h4>
                  <p className="text-[10px] text-neutral-slate">Director</p>
                </div>
              </div>
            </div>

            <div className="border border-border-slate p-6 rounded-2xl bg-gray-50/10 flex flex-col justify-between">
              <div>
                <div className="text-yellow-500 text-sm mb-3">★★★★★</div>
                <p className="text-xs text-neutral-slate font-light leading-relaxed italic mb-6">
                  "Professional and incredibly efficient. They handled our real estate business trademark and global Madrid filings with zero issues and outstanding clarity."
                </p>
              </div>
              <div className="flex items-center gap-2.5 pt-4 border-t border-border-slate/50">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-xs">A</div>
                <div>
                  <h4 className="text-xs font-bold text-primary-navy">Axioms Realty</h4>
                  <p className="text-[10px] text-neutral-slate">Co-founder</p>
                </div>
              </div>
            </div>

            <div className="border border-border-slate p-6 rounded-2xl bg-gray-50/10 flex flex-col justify-between">
              <div>
                <div className="text-yellow-500 text-sm mb-3">★★★★★</div>
                <p className="text-xs text-neutral-slate font-light leading-relaxed italic mb-6">
                  "Incredible promptness. Filed our software copyright registration and got our government receipt within 48 hours. Strongly recommended for dev shops."
                </p>
              </div>
              <div className="flex items-center gap-2.5 pt-4 border-t border-border-slate/50">
                <div className="w-8 h-8 rounded-full bg-teal-100 text-teal-700 flex items-center justify-center font-bold text-xs">G</div>
                <div>
                  <h4 className="text-xs font-bold text-primary-navy">Gani Solutions</h4>
                  <p className="text-[10px] text-neutral-slate">Lead Dev</p>
                </div>
              </div>
            </div>

            <div className="border border-border-slate p-6 rounded-2xl bg-gray-50/10 flex flex-col justify-between">
              <div>
                <div className="text-yellow-500 text-sm mb-3">★★★★★</div>
                <p className="text-xs text-neutral-slate font-light leading-relaxed italic mb-6">
                  "Amazing strategic guidance for our luxury jewelry brand. Objections resolved smoothly thanks to their local advocates in the Mumbai registry."
                </p>
              </div>
              <div className="flex items-center gap-2.5 pt-4 border-t border-border-slate/50">
                <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-xs">H</div>
                <div>
                  <h4 className="text-xs font-bold text-primary-navy">Heirlooms Jewellers</h4>
                  <p className="text-[10px] text-neutral-slate">Owner</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic SEO Cities / Serving all Cities */}
      <section className="py-20 bg-gray-50/50 border-t border-border-slate select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-transparent">
          <div className="sec-tag">Serving Pan-India</div>
          <h2 className="sec-h2 text-3xl font-serif font-bold text-primary-navy mt-1">Trademark Registration In Your District</h2>
          <p className="text-neutral-slate text-sm max-w-lg mx-auto font-light mt-1 mb-8">Registered advocates providing seamless filings nationwide, backed by local expertise across all regional registries.</p>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 max-w-4xl mx-auto mb-10">
            <button onClick={() => onChangeRoute('trademarks')} className="py-4 bg-white border border-border-slate rounded-xl hover:border-orange-cta/30 transition-smooth group cursor-pointer focus:outline-none">
              <span className="text-2xl mb-1 block">🏙️</span>
              <span className="font-bold text-xs text-primary-navy block">Mumbai</span>
              <span className="text-[10px] text-neutral-slate block font-light">Maharashtra</span>
            </button>
            <button onClick={() => onChangeRoute('trademarks')} className="py-4 bg-white border border-border-slate rounded-xl hover:border-orange-cta/30 transition-smooth group cursor-pointer focus:outline-none">
              <span className="text-2xl mb-1 block">🏛️</span>
              <span className="font-bold text-xs text-primary-navy block">Delhi</span>
              <span className="text-[10px] text-neutral-slate block font-light">Delhi NCR</span>
            </button>
            <button onClick={() => onChangeRoute('trademarks')} className="py-4 bg-white border border-border-slate rounded-xl hover:border-orange-cta/30 transition-smooth group cursor-pointer focus:outline-none">
              <span className="text-2xl mb-1 block">💻</span>
              <span className="font-bold text-xs text-primary-navy block">Bangalore</span>
              <span className="text-[10px] text-neutral-slate block font-light">Karnataka</span>
            </button>
            <button onClick={() => onChangeRoute('trademarks')} className="py-4 bg-white border border-border-slate rounded-xl hover:border-orange-cta/30 transition-smooth group cursor-pointer focus:outline-none">
              <span className="text-2xl mb-1 block">🎓</span>
              <span className="font-bold text-xs text-primary-navy block">Pune</span>
              <span className="text-[10px] text-neutral-slate block font-light">Maharashtra</span>
            </button>
            <button onClick={() => onChangeRoute('trademarks')} className="py-4 bg-white border border-border-slate rounded-xl hover:border-orange-cta/30 transition-smooth group cursor-pointer focus:outline-none">
              <span className="text-2xl mb-1 block">💊</span>
              <span className="font-bold text-xs text-primary-navy block">Hyderabad</span>
              <span className="text-[10px] text-neutral-slate block font-light">Telangana</span>
            </button>
            <button onClick={() => onChangeRoute('trademarks')} className="py-4 bg-white border border-border-slate rounded-xl hover:border-orange-cta/30 transition-smooth group cursor-pointer focus:outline-none">
              <span className="text-2xl mb-1 block">🚗</span>
              <span className="font-bold text-xs text-primary-navy block">Chennai</span>
              <span className="text-[10px] text-neutral-slate block font-light">Tamil Nadu</span>
            </button>
          </div>
        </div>
      </section>

      {/* Final CTA Strip */}
      <section className="bg-gray-50 py-20 px-4 text-center border-t border-border-slate">
        <div className="max-w-2xl mx-auto space-y-6">
          <div className="sec-tag justify-center">Ready to Protect Your Brand?</div>
          <h2 className="text-3xl sm:text-4.5xl font-serif font-bold text-primary-navy leading-tight">
            Claim Your Free IP Audit &amp; Strategy
          </h2>
          <p className="text-neutral-slate text-sm font-light max-w-md mx-auto leading-relaxed">
            Our legal advocates will check your brand name phonetic matches across all directories, totally free. Only proceed when you're 100% confident.
          </p>
          <div className="flex justify-center gap-4 flex-wrap pt-2">
            <button
              onClick={onOpenAudit}
              className="bg-orange-cta hover:bg-orange-cta-hover text-white text-xs font-semibold py-3.5 px-8 rounded-lg shadow-md transition-smooth cursor-pointer select-none active:scale-98"
            >
              Get Free Audit
            </button>
            <a
              href="https://wa.me/919324090425"
              target="_blank"
              rel="noopener noreferrer"
              className="border border-border-slate hover:bg-gray-100/80 text-neutral-slate text-xs font-semibold py-3.5 px-8 rounded-lg bg-white transition-smooth"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

    </div>
  );

  function handleLinkClick(route: AppRoute) {
    onChangeRoute(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
