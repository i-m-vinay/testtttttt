import React, { useState } from 'react';

interface Props {
  onOpenAudit: () => void;
}

export default function BusinessSetup({ onOpenAudit }: Props) {
  const [activeFaq, setActiveFaq] = useState<number>(0);

  const structures = [
    {
      title: 'LLP',
      tagline: 'Limited Liability Partnership',
      desc: 'Ideal for professional services, consultants, boutique agencies and small partnerships. Retain full control with lower compliance overheads.',
      price: '4,999',
      feats: [
        'Limited liability protection',
        'No minimum capital requirement',
        'Lower annual compliance cost',
        'Flexible profit distribution',
        'DSC + DPIN for all partners',
        'LLP Agreement drafting',
      ],
      isPopular: false,
    },
    {
      title: 'Private Limited',
      tagline: 'Pvt. Ltd. Company',
      desc: 'The gold standard for startups and scaling businesses. Mandated by institutional venture investors, angel groups, and major corporate portals.',
      price: '6,999',
      feats: [
        'Separate legal corporate entity',
        'Investor-ready equity structure',
        'MCA Name Approval filing',
        'SPICe+ Incorporation Form',
        'PAN, TAN, bank account setups',
        'DSC cards for all Directors',
        'Startup India recognition support',
      ],
      isPopular: true,
    },
    {
      title: 'OPC',
      tagline: 'One Person Company',
      desc: 'Perfect corporate structure for solo founders who want full limited liability and legal corporate benefits, without needing a co-founder.',
      price: '5,999',
      feats: [
        'Single owner, total control',
        'Complete limited liability',
        'High corporate credibility',
        'Nominee director registration',
        'Full MCA indexing & filing',
        'Post-registration roadmap',
      ],
      isPopular: false,
    },
  ];

  const categories = [
    { icon: '📋', title: 'GST Registration', desc: 'Standard tax registration for e-commerce, goods manufacturers, and service groups. Fast ARN receipt.' },
    { icon: '🚀', title: 'Startup India DPIIT', desc: 'DPIIT Startup recognition to unlock 10-year income tax holiday windows and 80% patent rebate codes.' },
    { icon: '🎖️', title: 'MSME Certifications', desc: 'MSME/Udyam indexes to obtain priority credit loans, payment guarantees, and 50% brand fee rebates.' },
    { icon: '🔄', title: 'Annual ROC Compliance', desc: 'Continuous annual MCA filing packets (MGT-7, AOC-4) and Director KYC services managed by CA/CS.' },
    { icon: '📄', title: 'Founders Agreements', desc: 'Custom, CA-compliant legal deeds, non-disclosure covenants, shareholder terms, and staffing contracts.' },
    { icon: '🌍', title: 'FDI RBI filing', desc: 'Structuring inbound foreign direct investments, FEMA filings, and RBI reporting for overseas entities.' },
  ];

  const processFlow = [
    { num: '1', title: 'Central consultation', desc: 'We help you choose the right legal entity structure based on your funding roadmap, tax parameters, and partner layout.' },
    { num: '2', title: 'MCA Name approvals', desc: 'We file MCA RUN (Reserve Unique Name) petitions after verifying naming duplicates against the index.' },
    { num: '3', title: 'SPICe+ Documentation', desc: 'CA drafts the MOA (Memorandum) and AOA (Articles), and files consolidated SPICe+ forms to the Registrar.' },
    { num: '4', title: 'CIN & PAN Sealing', desc: 'Ministry issues the final Certificate of Incorporation. You obtain the PAN, TAN and official business bank account.' },
  ];

  const faqs = [
    { q: "How long does company registration take in India?", a: "Private Limited incorporation typically takes 7–10 working days from the moment all candidate director documents are received. The timeline includes RUN name clearance, DSC preparation, and MCA final audits." },
    { q: "What is the minimum capital required?", a: "Since the Companies (Amendment) Act 2015, there is absolutely zero minimum paid-up capital required to incorporate. You can start operating legally with a nominal authorized capital of ₹1 allowed." },
    { q: "Can a foreign citizen register a company in India?", a: "Yes. Foreign citizens can hold director boards and own equity in Indian Private Limited subsidiaries under foreign direct investment (FDI) automatic routes. We handle RBI and FEMA regulatory filings completely." },
    { q: "Do you offer annual corporate compliance ?", a: "Yes, entirely! Through our network CA partners, we manage ongoing corporate accounting, bookkeeper balancing, GST filings, annual ROC packet filings (AOC-4, MGT-7), and mandatory Director KYC audits." }
  ];

  return (
    <div className="animate-in fade-in duration-200">
      
      {/* Hero */}
      <section className="bg-gray-50/50 border-b border-border-slate py-12 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="breadcrumb text-xs text-neutral-slate flex items-center gap-2 mb-4">
            <span className="hover:underline cursor-pointer" onClick={() => window.scrollTo(0,0)}>Home</span>
            <span>/</span>
            <span className="text-primary-navy font-semibold">Business Setup</span>
          </div>

          <div className="max-w-3xl">
            <div className="page-tag">🏢 Business Registration</div>
            <h1 className="font-serif font-bold text-3xl sm:text-5xl text-primary-navy leading-tight mt-2 mb-4">
              Company Incorporation &amp; Corporate Compliance
            </h1>
            <p className="text-neutral-slate font-light text-base leading-relaxed">
              CA &amp; CS managed Private Limited, LLP and OPC registrations. Fast, transparent business incorporation paired with Startup India recognition.
            </p>
          </div>
        </div>
      </section>

      {/* Package grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <div className="sec-tag">Starting Pricing</div>
            <h2 className="sec-h2 text-3xl text-primary-navy font-serif font-bold mt-1">Select Your Corporate Structure</h2>
            <p className="text-neutral-slate text-sm font-light mt-2">All-inclusive professional retainers. Official government estamp duty, name reservations and DSC fees extra dynamically.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
            {structures.map((s) => (
              <div
                key={s.title}
                className={`bg-white border p-8 rounded-2xl flex flex-col justify-between relative transition-smooth hover:scale-[1.01] ${
                  s.isPopular
                    ? 'border-orange-cta shadow-xl shadow-orange-cta/5'
                    : 'border-border-slate hover:border-orange-cta/20'
                }`}
              >
                {s.isPopular && (
                  <div className="absolute top-0 inset-x-0 bg-orange-cta text-white text-center text-[10.5px] font-bold uppercase tracking-wider py-1.5 rounded-t-2xl">
                    Most Popular
                  </div>
                )}

                <div className={s.isPopular ? 'mt-3' : ''}>
                  <div className="text-3xl mb-3">{s.title === 'LLP' ? '🤝' : s.title === 'OPC' ? '👤' : '🏢'}</div>
                  <h4 className="font-serif font-bold text-2xl text-primary-navy">{s.title}</h4>
                  <div className="text-[11px] text-orange-cta font-semibold uppercase mt-0.5 tracking-wide">{s.tagline}</div>
                  <p className="text-xs text-neutral-slate font-light leading-relaxed mt-3 mb-6 pb-6 border-b border-border-slate">
                    {s.desc}
                  </p>

                  <ul className="text-xs space-y-2.5 text-gray-700 font-light mb-8">
                    {s.feats.map((f, idx) => (
                      <li key={idx} className="flex gap-2 items-start">
                        <span className="text-emerald-500 font-bold">✓</span>
                        <span className="leading-snug">{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <div className="text-3xl font-serif font-bold text-primary-navy mb-1">
                    <span>₹</span>{s.price}
                  </div>
                  <div className="text-[10px] text-neutral-slate font-light mb-6">Professional fee · Govt fees extra</div>
                  <button
                    onClick={onOpenAudit}
                    className={`w-full text-center py-3 text-xs font-semibold rounded-lg transition-smooth cursor-pointer ${
                      s.isPopular
                        ? 'bg-orange-cta hover:bg-orange-cta-hover text-white shadow-md'
                        : 'border border-border-slate text-orange-cta hover:bg-orange-50'
                    }`}
                  >
                    Register {s.title} &rarr;
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-20 bg-gray-50/50 border-t border-b border-border-slate select-none">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <span className="sec-tag">Feature checklist</span>
            <h2 className="sec-h2 text-3xl font-serif font-bold text-primary-navy mt-1">LLP vs Pvt. Ltd. vs OPC</h2>
          </div>

          <div className="overflow-x-auto border border-border-slate rounded-2xl bg-white shadow-sm">
            <table className="w-full text-xs text-gray-700 border-collapse min-w-[550px]">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border-b border-border-slate p-4 text-left font-bold text-primary-navy">Factor</th>
                  <th className="border-b border-border-slate p-4 text-left font-bold text-primary-navy">LLP</th>
                  <th className="border-b border-border-slate p-4 text-left font-bold text-primary-navy">Pvt. Ltd.</th>
                  <th className="border-b border-border-slate p-4 text-left font-bold text-primary-navy">OPC</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-slate leading-relaxed font-light">
                <tr>
                  <td className="p-4 font-bold text-primary-navy">Min. Members</td>
                  <td className="p-4">2 Partners</td>
                  <td className="p-4">2 Directors + Shareholders</td>
                  <td className="p-4">1 Director + Nominee</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-primary-navy">Equity Shares</td>
                  <td className="p-4 text-red-500">✗ No share cards</td>
                  <td className="p-4 text-emerald-600 font-medium">✓ Easily transferrable</td>
                  <td className="p-4 text-red-500">✗ Limited transfer</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-primary-navy">Investor Appeal</td>
                  <td className="p-4 text-gray-400 font-light">Low</td>
                  <td className="p-4 text-emerald-600 font-medium">✓ Preferred by VCs &amp; Angels</td>
                  <td className="p-4 text-gray-400 font-light">Low</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-primary-navy">Ideal Use-Case</td>
                  <td className="p-4">Service agencies, partnerships</td>
                  <td className="p-4">Scaling tech &amp; product startups</td>
                  <td className="p-4">Single proprietorship growth</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Auxiliary categories list */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="sec-tag">Full Suite</span>
            <h2 className="sec-h2 text-3xl font-serif font-bold text-primary-navy mt-1">Bespoke Corporate Services</h2>
            <p className="text-neutral-slate text-sm font-light mt-1">All startup compliances managed centrally by senior chartered accountants.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((c) => (
              <div key={c.title} className="bg-gray-50/20 border border-border-slate rounded-2xl p-6 flex flex-col justify-between">
                <div>
                  <span className="text-3xl block mb-2">{c.icon}</span>
                  <h4 className="font-bold text-base text-primary-navy mb-1.5">{c.title}</h4>
                  <p className="text-xs text-neutral-slate font-light leading-relaxed mb-4">{c.desc}</p>
                </div>
                <button onClick={onOpenAudit} className="text-xs font-semibold text-orange-cta hover:underline text-left cursor-pointer">
                  Inquire service &rarr;
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process pipeline */}
      <section className="py-20 bg-gray-50/50 border-t border-b border-border-slate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="sec-tag">Simple stages</span>
            <h2 className="sec-h2 text-3xl font-serif font-bold text-primary-navy mt-1">Incorporation in 4 Steps</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {processFlow.map((step) => (
              <div key={step.num} className="bg-white border border-border-slate p-6 rounded-2xl text-center">
                <div className="w-12 h-12 rounded-full border border-orange-cta text-orange-cta font-serif font-bold flex items-center justify-center text-lg mx-auto mb-4">
                  {step.num}
                </div>
                <h4 className="font-bold text-sm text-primary-navy mb-1">{step.title}</h4>
                <p className="text-xs text-neutral-slate font-light leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs Collapsible */}
      <section id="biz-faq" className="py-20 bg-white">
        <div className="faq-wrap container">
          <div className="faq-header text-center mb-10">
            <span className="sec-tag">MCA &amp; ROC help</span>
            <h2 className="sec-h2 text-3xl font-serif font-bold text-primary-navy mt-1">Business Registration FAQs</h2>
          </div>
          <div className="border border-border-slate rounded-xl overflow-hidden divide-y divide-border-slate bg-white shadow-sm">
            {faqs.map((f, i) => {
              const isOpen = activeFaq === i;
              return (
                <div key={i}>
                  <button
                    onClick={() => setActiveFaq(isOpen ? -1 : i)}
                    className="w-full text-left py-4 px-5 text-sm font-semibold text-primary-navy hover:text-orange-cta flex items-center justify-between focus:outline-none cursor-pointer"
                  >
                    <span>{f.q}</span>
                    <span className={`text-lg transition-smooth ${isOpen ? 'rotate-45 text-orange-cta' : 'text-neutral-slate'}`}>＋</span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-xs text-neutral-slate leading-relaxed font-light animate-in fade-in duration-150">
                      {f.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-gray-50 py-16 px-4 text-center border-t border-border-slate">
        <div className="max-w-xl mx-auto space-y-4">
          <span className="sec-tag justify-center">Incorporate Safely</span>
          <h2 className="text-3xl font-serif font-bold text-primary-navy leading-tight">
            Launch Your Brand Corporate Base
          </h2>
          <p className="text-neutral-slate text-xs font-light max-w-sm mx-auto leading-relaxed">
            Get Udyam/MSME, PAN, TAN and CIN Certificate in 7-10 working days. Unlocks standard 50% brand fee rebates instantly.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenAudit}
              className="bg-orange-cta hover:bg-orange-cta-hover text-white text-xs font-semibold py-3.5 px-8 rounded-lg shadow-md transition-smooth cursor-pointer"
            >
              Book Free Incorporation Consultation &rarr;
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
