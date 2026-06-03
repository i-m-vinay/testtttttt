import React from 'react';

interface Props {
  onOpenAudit: () => void;
}

export default function About({ onOpenAudit }: Props) {
  const stats = [
    { val: '10,000+', label: 'Trademark Registrations since 2017' },
    { val: '98%', label: 'Success rate across all IP filings' },
    { val: '100+', label: 'Countries served via Madrid Protocol' },
    { val: '7+', label: 'Years of IP expertise & advocacy' },
  ];

  const milestones = [
    { year: '2017 — Founded', title: 'I-Pro Solutions Launched in Mumbai', desc: 'Founded by Vinay, Tanu, and Tejas with a clear target — make IP registration transparent, affordable, and expert-led for growing Indian businesses.' },
    { year: '2019 — Scale', title: '1,000 Trademarks Filed', desc: 'Crossed the 1,000 trademark milestone. Expanded service catalog to include copyrights, patents, and global filings via the WIPO system.' },
    { year: '2021 — Partnership', title: 'Admane & Associates Partnership', desc: 'Formalised our strategic partnership with Admane & Associates, supplying professional litigation and court representation for legal IP conflicts.' },
    { year: '2023 — AccellX Integration', title: 'Launch of AccellX Platform', desc: 'Introduced AccellX — I-Pro\'s digital operations arm providing high- ROAS performance campaigns and branding alongside legal safekeeping.' },
    { year: '2025 — Today', title: '10,000+ Registrations Pan-India', desc: 'Now representing trademark portfolios for 10,000+ businesses nationwide, driven by transparency and advocacy.' },
  ];

  const founders = [
    {
      avatar: 'V',
      name: 'Vinay Sharma',
      role: 'Co-founder — Marketing & Strategy',
      bio: 'Vinay supervises D2C strategy and leads the AccellX operations team. With deep experience in e-commerce channels, he bridges legal safekeeping with commercial expansion.',
      tags: ['Growth Strategy', 'E-commerce', 'Performance Ads', 'AccellX'],
    },
    {
      avatar: 'T',
      name: 'Tanu Rathore',
      role: 'Co-founder — Operations',
      bio: 'Tanu manages all operational pipelines and process delivery systems. She guarantees that application drafting, filing receipts, and status trackings are completed seamlessly.',
      tags: ['Operations', 'Case management', 'Client delivery', 'Process design'],
    },
    {
      avatar: 'T',
      name: 'Tejas Admane',
      role: 'Co-founder — Legal & Finance',
      bio: 'Tejas is a registered IP advocate running all legal prosecutions. He manages the firm\'s registry objections, oppositions, and serves as our liaison to Admane & Associates.',
      tags: ['IP Law', 'Trademark prosecution', 'Patent Agent', 'Court litigation'],
    },
  ];

  const values = [
    { icon: '🏆', title: 'Quality Excellence', desc: 'Meticulous attention to detail in every search report, claim draft, and registrar reply.' },
    { icon: '💎', title: 'Radical Transparency', desc: 'Fixed Professional and Govt fees quoted upfront. No hidden surcharges or administrative markups.' },
    { icon: '🤝', title: 'Client Partnership', desc: 'Dedicated counsel advocates assigned to you from day one until your final certificate arrives.' },
    { icon: '⚡', title: 'Speed with Precision', desc: 'Receipt timelines stamped in 48 hours. Responses and status updates processed within 2 hours.' },
  ];

  const credentials = [
    { icon: '🏛️', bold: 'IP India Registered', desc: 'CGPDTM Authorised Agents' },
    { icon: '⚖️', bold: 'Bar Council', desc: 'Registered Legal Advocates' },
    { icon: '🌍', bold: 'Madrid Protocol', desc: 'WIPO International Filings' },
    { icon: '🏢', bold: 'MCA Portal', desc: 'Company Incorporation Agents' },
    { icon: '🤝', bold: 'Admane & Associates', desc: 'Litigation Court Partners' },
  ];

  return (
    <div className="animate-in fade-in duration-200">
      
      {/* Header */}
      <section className="bg-gray-50/50 border-b border-border-slate py-12 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="breadcrumb text-xs text-neutral-slate flex items-center gap-2 mb-4">
            <span className="hover:underline cursor-pointer" onClick={() => window.scrollTo(0, 0)}>Home</span>
            <span>/</span>
            <span className="text-primary-navy font-semibold">About Us</span>
          </div>

          <div className="max-w-3xl">
            <div className="page-tag">Our Story</div>
            <h1 className="font-serif font-bold text-3xl sm:text-5xl text-primary-navy leading-tight mt-2 mb-4">
              Protecting Innovation, Empowering Businesses
            </h1>
            <p className="text-neutral-slate font-light text-base leading-relaxed">
              I-Pro Solutions was founded in 2017 with a singular mission — make enterprise-grade IP consulting accessible, transparent, and result-oriented for Indian businesses.
            </p>
          </div>
        </div>
      </section>

      {/* Narrative + Stats */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <span className="sec-tag">Who We Are</span>
              <h2 className="sec-h2 text-3xl font-serif text-primary-navy font-bold leading-tight">Built by legal specialists.<br /><em>Driven by actual growth.</em></h2>
              <p className="text-neutral-slate text-sm font-light leading-relaxed">
                As India's first integrated IP and ecommerce growth dashboard, we combine registered Bar Council advocacy with specialized performance marketing. We ensure your brand is legally ring-fenced as you scale commercially.
              </p>
              <p className="text-neutral-slate text-sm font-light leading-relaxed">
                Headquartered in Mazgaon, Mumbai, we serve clients online across 28+ states. Whether you're a startup registering your first ™ or a global exporter securing Madrid Protocol patents, a registered agent manages your cases directly.
              </p>
              <div className="pt-2 flex gap-4">
                <button
                  onClick={onOpenAudit}
                  className="bg-orange-cta hover:bg-orange-cta-hover text-white text-xs font-semibold py-3 px-6 rounded-lg shadow-md transition-smooth cursor-pointer active:scale-98"
                >
                  Consult Our Founders
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.val} className="bg-gray-50 border border-border-slate p-5 rounded-2xl select-none hover:border-orange-cta/20 transition-smooth">
                  <div className="text-3.5xl font-serif font-bold text-orange-cta leading-none mb-1.5">{s.val}</div>
                  <div className="text-xs text-neutral-slate font-light leading-snug">{s.label}</div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Story Timeline */}
      <section className="py-20 bg-gray-50/50 border-t border-b border-border-slate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 select-none">
            <span className="sec-tag">Corporate Journey</span>
            <h2 className="sec-h2 text-3xl font-serif text-primary-navy font-bold mt-1">From Startup to India's Trusted Partner</h2>
            <p className="text-neutral-slate text-sm font-light mt-1">Consistency in quality advocacy representing over 10,000 trademarks.</p>
          </div>

          <div className="relative border-l border-orange-cta/20 pl-7 space-y-10 max-w-2xl mx-auto">
            {milestones.map((m, idx) => (
              <div key={idx} className="relative transition-smooth hover:translate-x-1">
                <span className="absolute -left-[49px] top-0 w-10 h-10 rounded-full border border-orange-cta bg-white text-orange-cta font-serif font-bold text-center flex items-center justify-center select-none shadow">
                  {m.year.slice(2, 4)}
                </span>
                <span className="text-[10px] font-bold uppercase tracking-wider text-orange-cta block mb-1">{m.year}</span>
                <h4 className="font-serif font-bold text-lg text-primary-navy leading-snug mb-1">{m.title}</h4>
                <p className="text-xs text-neutral-slate leading-relaxed font-light">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet the Founders */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 select-none">
            <span className="sec-tag">The Leaders</span>
            <h2 className="sec-h2 text-3xl font-serif text-primary-navy font-bold mt-1">Meet Our Founders</h2>
            <p className="text-neutral-slate text-sm font-light mt-1">Three distinct subject experts aligning security and scale.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {founders.map((f) => (
              <div key={f.name} className="border border-border-slate p-8 rounded-2xl flex flex-col justify-between hover:scale-[1.01] hover:border-orange-cta/20 transition-smooth bg-white">
                <div>
                  <div className="w-14 h-14 bg-gray-50 border-2 border-border-slate text-orange-cta font-serif font-bold text-xl flex items-center justify-center rounded-full mb-6">
                    {f.avatar}
                  </div>
                  <h4 className="font-serif font-bold text-xl text-primary-navy mb-0.5">{f.name}</h4>
                  <div className="text-xs text-neutral-slate font-medium mb-4">{f.role}</div>
                  <p className="text-xs text-neutral-slate font-light leading-relaxed mb-6">{f.bio}</p>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border-slate/50">
                  {f.tags.map((tag) => (
                    <span key={tag} className="text-[10px] text-neutral-slate bg-gray-50 border border-border-slate py-1 px-2.5 rounded-full">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Core values block */}
      <section className="py-20 bg-gray-50/50 border-t border-b border-border-slate select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="sec-tag">Our Guidelines</span>
            <h2 className="sec-h2 text-3xl font-serif text-primary-navy font-bold mt-1">Values We Stand For</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white border border-border-slate p-6 rounded-2xl text-center">
                <span className="text-3xl block mb-3">{v.icon}</span>
                <h4 className="font-bold text-sm text-primary-navy mb-1.5">{v.title}</h4>
                <p className="text-xs text-neutral-slate leading-relaxed font-light">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Block with Admane */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <span className="sec-tag">Registry Enforcement</span>
              <h2 className="sec-h2 text-3xl font-serif text-primary-navy font-bold mt-1">Partnered with Admane &amp; Associates</h2>
              <p className="text-neutral-slate text-sm font-light leading-relaxed">
                Certain complex trademark disputes require representation beyond the Patent &amp; Trademark Registry. Through our formal partnership with Admane &amp; Associates, we facilitate legal dispute representation directly before high courts and custom borders.
              </p>
              <div className="bg-gray-50 border border-border-slate p-4 rounded-xl text-xs flex gap-3 text-neutral-slate">
                <span className="text-lg">⚖️</span>
                <div>
                  <strong>Admane &amp; Associates Advocates</strong>
                  <span className="block text-[11px] text-neutral-slate/85 mt-0.5">Specialized IP Litigators · High Court Hearings · Infringement Damages</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 bg-white border border-border-slate rounded-2xl p-6 shadow-sm">
              <h4 className="font-serif font-bold text-lg text-primary-navy mb-1">Admane &amp; Associates</h4>
              <p className="text-[11px] text-orange-cta font-medium uppercase mb-4 tracking-wider">Official Legal Partner</p>
              
              <div className="space-y-2 text-xs text-gray-700 font-light">
                <div className="flex gap-2"><span>•</span><span>Trademark Infringement Civl Suits</span></div>
                <div className="flex gap-2"><span>•</span><span>High Court Injunction Motions</span></div>
                <div className="flex gap-2"><span>•</span><span>Custom/Border Pirate Takedowns</span></div>
                <div className="flex gap-2"><span>•</span><span>Counterfeit Custom Actions</span></div>
                <div className="flex gap-2"><span>•</span><span>Cease &amp; Desist Enforcement</span></div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Affiliations badges */}
      <section className="py-14 bg-gray-50/50 border-t border-b border-border-slate select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center text-[11px] font-bold text-neutral-slate uppercase tracking-widest mb-8">
            Credentials &amp; Affiliations
          </div>
          <div className="flex flex-wrap gap-4 justify-center">
            {credentials.map((c, i) => (
              <div key={i} className="bg-white border border-border-slate p-4 rounded-xl flex items-center gap-3 w-56 shadow-sm hover:border-orange-cta/20 transition-smooth">
                <span className="text-2xl">{c.icon}</span>
                <div className="text-left text-xs leading-tight">
                  <span className="font-bold text-primary-navy block">{c.bold}</span>
                  <span className="text-[10px] text-neutral-slate block font-light mt-0.5">{c.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="bg-white py-16 px-4 text-center">
        <div className="max-w-xl mx-auto space-y-4">
          <span className="sec-tag justify-center">Talk directly to counsel</span>
          <h2 className="text-3xl font-serif font-bold text-primary-navy leading-tight">
            Protect Your Intellectual Equity
          </h2>
          <p className="text-neutral-slate text-xs font-light max-w-sm mx-auto leading-relaxed">
            Get an instant phone consult with our founder advocates. We review your case context under total confidentiality. No strings attached.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenAudit}
              className="bg-orange-cta hover:bg-orange-cta-hover text-white text-xs font-semibold py-3.5 px-8 rounded-lg shadow-md transition-smooth cursor-pointer"
            >
              Request Free Strategy Call &rarr;
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
