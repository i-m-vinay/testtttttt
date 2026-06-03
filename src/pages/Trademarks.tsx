import React, { useState } from 'react';
import TrademarkClassPredictor from '../components/TrademarkClassPredictor';
import LeadForm from '../components/LeadForm';

interface Props {
  onOpenAudit: () => void;
  onSubmitSuccess: (message: string) => void;
}

export default function Trademarks({ onOpenAudit, onSubmitSuccess }: Props) {
  const [activeFaqIndex, setActiveFaqIndex] = useState<number>(0);

  const packages = [
    {
      tier: 'Basic',
      price: '6,999',
      desc: 'Per Mark, Per Class · Govt Fee Included',
      feats: [
        'Trademark phonetic availability search',
        'Official classification mapping',
        'Application drafting & preparation',
        'Filing with the Trademark Registry',
        'TM receipt/acknowledgment in 24 hours',
        'Use ™ symbols immediately upon filing',
      ],
      cta: 'Choose Basic',
      popular: false,
    },
    {
      tier: 'Smart',
      price: '12,499',
      desc: 'All-Inclusive objections packaging · Govt Fee Included',
      feats: [
        'Everything in Basic Package',
        'Complete Examination Report audit',
        'Drafting & filing formal Objection Reply',
        'Objection advocacy — up to 5 hearings',
        'Evidence compilation & compilation support',
        'Continuous status monitoring',
      ],
      cta: 'Choose Smart',
      popular: true,
    },
    {
      tier: 'End to End',
      price: '14,499',
      desc: 'Registry to granted certificate ® · Govt Fee Included',
      feats: [
        'Everything in Smart Package',
        'Unlimited subsequent registry hearings',
        'Complete protection till ® certificate',
        'Opposition defending reply filing',
        'Annual renewal tracker logging',
        'Dedicated senior counsel assignment',
      ],
      cta: 'Choose End to End',
      popular: false,
    },
  ];

  const servicesList = [
    { title: 'Trademark Search', icon: '🔎', desc: 'Comprehensive similarity, Phonetic, and visual search to prevent registry objections.' },
    { title: 'Objection Reply', icon: '⚖️', desc: 'Legal drafting and advocacy reports to contest absolute or relative registry objections.' },
    { title: 'Opposition Defence', icon: '🛡️', desc: 'Counter-statement preparation to ward off third-party claims on your trademark name.' },
    { title: 'Trademark Renewal', icon: '🔄', desc: 'Secure renewals before your 10-year mark lapses, maintaining complete brand ownership.' },
    { title: 'Trademark Assignment', icon: '🔗', desc: 'Legally documented trademark ownership transfer, licensing, and registry recording.' },
    { title: 'Trademark Watch', icon: '📡', desc: 'Continuous weekly checks to flag deceptively similar filings inside your classes early.' },
  ];

  const faqs = [
    { q: "How long does trademark registration take in India?", a: "The complete process takes 12–18 months. However, you receive the TM acknowledgement within 24 hours of filing, which legally allows you to use the ™ symbol immediately on your packaging and website." },
    { q: "What documents do I need to file?", a: "Aadhaar/PAN card (individual) or Certificate of Incorporation (company), your logo or brand name in digital format, business address, and descriptions of products/services." },
    { q: "Is the government fee included in your price?", a: "To maintain complete transparent values, our package price explicitly covers the Professional fee and Government filing fee. Individual/MSME filing fee is ₹4,500/class, and corporate is ₹9,000/class." },
    { q: "Can I trademark a logo versus just a brand name?", a: "Yes, you can register both! A Word Mark protects the name regardless of style, whereas a Device Mark protects the specific visual logo structure. Most brands register the word mark first for maximum protection, then the logo." },
    { q: "What is the validity period of a registered trademark?", a: "Once registered, the ® status is valid for 10 years from the original filing date. It can be renewed indefinitely every 10 years to protect your legacy forever." }
  ];

  const toggleFaq = (index: number) => {
    setActiveFaqIndex(activeFaqIndex === index ? -1 : index);
  };

  return (
    <div className="animate-in fade-in duration-200 bg-slate-50">
      
      {/* Page Header */}
      <section className="bg-white border-b border-slate-200 py-16 select-none">
        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="text-xs text-slate-400 flex items-center gap-2 mb-6 uppercase tracking-wider font-semibold">
            <span className="hover:underline cursor-pointer">Home</span>
            <span>/</span>
            <span className="text-primary-navy font-bold">Trademarks</span>
          </div>
          
          <div className="max-w-3xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-accellx-teal border-l-2 border-accellx-teal pl-3 mb-3 block">Trademark Services</span>
            <h1 className="font-sans font-black text-4xl sm:text-6xl text-primary-navy leading-[0.95] tracking-tighter mt-2 mb-6">
              Trademark Filing &amp; <br className="hidden sm:inline" />
              <span className="italic font-serif font-light text-slate-400">Brand Protection.</span>
            </h1>
            <p className="text-slate-600 font-light text-base leading-relaxed">
              Join 10,000+ brands registered in India. From initial search phonetics to resolving complex objection legal arguments, our advocates guide you till your ® certificate arrives.
            </p>
          </div>
        </div>
      </section>

      {/* Package Matrix */}
      <section className="py-20 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-orange-cta border-l-2 border-orange-cta pl-3 mb-2 inline-block">Transparent Pricing</span>
            <h2 className="text-3xl sm:text-5xl font-sans font-black tracking-tighter text-primary-navy leading-[0.95] mt-1">Choose Your Protection</h2>
            <p className="text-slate-500 text-sm font-light mt-3">Professional fees and official government filing fees bundled clearly. MSME / Udyam discounts handled automatically.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {packages.map((pkg) => (
              <div
                key={pkg.tier}
                className={`bg-white border p-8 rounded-sm flex flex-col justify-between relative transition-smooth hover:scale-[1.01] ${
                  pkg.popular
                    ? 'border-orange-cta shadow-xl shadow-orange-cta/5'
                    : 'border-slate-200 hover:border-orange-cta'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 inset-x-0 bg-orange-cta text-white text-center text-[10px] font-bold uppercase tracking-[0.2em] py-2 rounded-t-sm">
                    Most Popular
                  </div>
                )}

                <div className={pkg.popular ? 'mt-4' : ''}>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">{pkg.tier}</div>
                  <div className="text-4xl font-extrabold text-primary-navy tracking-tight leading-none mb-2">
                    <span>₹</span>{pkg.price}
                  </div>
                  <p className="text-[11.5px] text-slate-500 font-light leading-relaxed mb-6 pb-6 border-b border-slate-150">
                    {pkg.desc}
                  </p>

                  <ul className="space-y-3.5 text-xs text-slate-600 leading-relaxed font-light mb-8">
                    {pkg.feats.map((feat, idx) => (
                      <li key={idx} className="flex gap-2.5 items-start">
                        <span className="text-accellx-teal font-extrabold text-sm leading-none mt-0.5">✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2 mt-auto">
                  <button
                    onClick={onOpenAudit}
                    className={`w-full text-center py-3.5 text-[11px] font-bold rounded-sm uppercase tracking-widest transition-smooth cursor-pointer ${
                      pkg.popular
                        ? 'bg-orange-cta hover:bg-orange-cta-hover text-white shadow-md'
                        : 'border border-slate-200 text-orange-cta hover:bg-orange-50/40'
                    }`}
                  >
                    {pkg.cta}
                  </button>
                  <a
                    href="https://wa.me/919324090425"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block text-center border border-slate-200 text-slate-500 text-[10px] uppercase font-bold tracking-widest py-3 rounded-sm hover:bg-slate-50 transition-smooth"
                  >
                    Inquire on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Grid of full services */}
      <section className="py-20 bg-white border-t border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary-navy border-l-2 border-primary-navy pl-3 mb-2 inline-block">Complete Protection</span>
            <h2 className="text-3xl sm:text-5xl font-sans font-black tracking-tighter text-primary-navy leading-[0.95] mt-1">Our Trademark Services</h2>
            <p className="text-slate-500 text-sm font-light mt-3">From initial searches to contesting registry objections, our trademark advocates handle everything.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {servicesList.map((srv) => (
              <div
                key={srv.title}
                className="bg-slate-50/50 border border-slate-200 p-6 rounded-sm transition-smooth hover:scale-[1.01] hover:border-orange-cta hover:bg-white"
              >
                <span className="text-3xl block mb-3 select-none">{srv.icon}</span>
                <h3 className="font-bold text-base text-primary-navy mb-2 font-sans">{srv.title}</h3>
                <p className="text-slate-500 text-xs leading-relaxed font-light mb-4 font-sans">{srv.desc}</p>
                <button
                  onClick={onOpenAudit}
                  className="text-[11px] font-bold uppercase tracking-wider text-orange-cta hover:underline text-left cursor-pointer"
                >
                  Consult Advocate &rarr;
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main interactive area with Class Tool + Form sidebar */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Tool left */}
            <div className="lg:col-span-8 space-y-10">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-accellx-teal border-l-2 border-accellx-teal pl-3 mb-2 inline-block">Class Finder</span>
                <h3 className="text-primary-navy font-sans font-black text-2xl sm:text-4xl tracking-tighter mt-1 mb-4 leading-[0.95]">
                  Find Your Trademark Nice Class
                </h3>
                <p className="text-slate-500 text-sm font-light leading-relaxed mb-6">
                  Before you submit any brand application, you must isolate the correct trademark classification. Use our search tool below to find your industry class immediately.
                </p>
                <TrademarkClassPredictor onOpenAudit={onOpenAudit} />
              </div>

              {/* Extended Collapsible Accordion FAQs */}
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary-navy border-l-2 border-primary-navy pl-3 mb-2 inline-block">Frequently Asked Questions</span>
                <h3 className="text-primary-navy font-sans font-black text-2xl sm:text-4xl tracking-tighter mt-1 mb-6 leading-[0.95]">
                  Common Brand Protection Queries
                </h3>

                <div className="border border-slate-200 rounded-sm overflow-hidden divide-y divide-slate-200">
                  {faqs.map((faq, idx) => {
                    const isOpen = activeFaqIndex === idx;
                    return (
                      <div key={idx} className="bg-white">
                        <button
                          onClick={() => toggleFaq(idx)}
                          className="w-full text-left py-4.5 px-6 text-sm font-bold font-sans text-primary-navy hover:text-orange-cta flex items-center justify-between gap-4 transition-smooth cursor-pointer focus:outline-none"
                        >
                          <span>{faq.q}</span>
                          <span className={`text-lg transition-smooth ${isOpen ? 'rotate-45 text-orange-cta' : 'text-slate-400'}`}>
                            ＋
                          </span>
                        </button>
                        {isOpen && (
                          <div className="px-6 pb-5 text-xs text-slate-500 leading-relaxed font-light anim animate-fade-in animate-duration-150">
                            {faq.a}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Sidebar form right */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <LeadForm serviceName="Trademark Registration" onSubmitSuccess={onSubmitSuccess} />
            </div>

          </div>
        </div>
      </section>

      {/* Inline CTA Strip */}
      <section className="bg-white border-t border-slate-200 py-16 px-4 text-center">
        <div className="max-w-xl mx-auto space-y-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-accellx-teal border-l-2 border-accellx-teal pl-3 mb-2 inline-block">Fast-Track Turnaround</span>
          <h2 className="text-3xl sm:text-5xl font-sans font-black tracking-tighter text-primary-navy leading-[0.95]">
            Use Your Brand Symbol (™) <br />
            <span className="italic font-serif font-light text-slate-400">Tomorrow</span>
          </h2>
          <p className="text-slate-500 text-xs font-light max-w-sm mx-auto leading-relaxed">
            We prepare, audit, and submit brand applications inside the official portal in 24 hours. Secure your brand priority date.
          </p>
          <div className="pt-4">
            <button
              onClick={onOpenAudit}
              className="bg-orange-cta hover:bg-orange-cta-hover text-white text-[10px] uppercase tracking-widest font-bold py-3.5 px-8 rounded-sm shadow-md transition-smooth cursor-pointer"
            >
              Get Free Priority Search Report &rarr;
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
