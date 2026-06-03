import React, { useState } from 'react';

interface Props {
  onOpenAudit: () => void;
}

export default function GlobalTM({ onOpenAudit }: Props) {
  const [activeFaq, setActiveFaq] = useState<number>(0);

  const stats = [
    { icon: '🌍', val: '130+', label: 'Madrid Protocol member countries available for protection' },
    { icon: '📋', val: '1', label: 'Single application through Indian Trademark Registry to WIPO' },
    { icon: '💰', val: '70%', label: 'Cost saving vs direct country-by-country filing route' },
    { icon: '⏱', val: '18mo', label: 'Typical examination period per designated country' },
  ];

  const processFlow = [
    { num: '1', title: 'Indian Base Mark', desc: 'Your Indian trademark application or registration serves as the base. We verify eligibility and prepare the international application.' },
    { num: '2', title: 'Country Selection', desc: 'We advise on which countries to designate based on your market, revenue, and risk profile. You choose, we prepare the designation list.' },
    { num: '3', title: 'WIPO Filing', desc: 'Application filed through IP India to WIPO. WIPO conducts a formality check and notifies each designated country\'s trademark office.' },
    { num: '4', title: 'Country Examination', desc: 'Each country examines the application under local law. We coordinate with local associates where needed to handle objections.' },
  ];

  const regions = [
    {
      region: 'Asia Pacific',
      icon: '🌏',
      countries: ['🇨🇳 China', '🇯🇵 Japan', '🇸🇬 Singapore', '🇦🇺 Australia', '🇰🇷 South Korea', '🇵🇭 Philippines', '🇲🇾 Malaysia', '🇧🇩 Bangladesh'],
    },
    {
      region: 'Europe & UK',
      icon: '🌍',
      countries: ['🇪🇺 European Union', '🇬🇧 United Kingdom', '🇩🇪 Germany', '🇫🇷 France', '🇮🇹 Italy', '🇪🇸 Spain', '🇨🇭 Switzerland', '🇳🇱 Netherlands'],
    },
    {
      region: 'Americas',
      icon: '🌎',
      countries: ['🇺🇸 USA', '🇨🇦 Canada', '🇧🇷 Brazil', '🇲🇽 Mexico', '🇨🇴 Colombia'],
    },
    {
      region: 'Middle East',
      icon: '🌐',
      countries: ['🇦🇪 UAE', '🇸🇦 Saudi Arabia', '🇶🇦 Qatar', '🇧🇭 Bahrain', '🇰🇼 Kuwait', '🇴🇲 Oman'],
    },
    {
      region: 'Africa',
      icon: '🌍',
      countries: ['🇿🇦 South Africa', '🇳🇬 Nigeria', '🇰🇪 Kenya', '🇪🇬 Egypt', '🇲🇦 Morocco'],
    },
    {
      region: 'Direct Filing (Non-Madrid)',
      icon: '🗺️',
      countries: ['🇵🇰 Pakistan', '🇳🇵 Nepal', '🇱🇰 Sri Lanka', '🇲🇲 Myanmar', '🇧🇳 Brunei'],
    },
  ];

  const services = [
    {
      title: 'Madrid Protocol Filing',
      icon: '🌐',
      desc: 'The most cost-efficient route to international trademark protection. One application via Indian Registry to WIPO, covering 130+ member countries.',
      feats: [
        'Base mark verification & eligibility check',
        'Country selection strategy',
        'MM2 application preparation & filing',
        'WIPO communication management',
        'Country examination coordination',
      ],
    },
    {
      title: 'Direct Country Filing',
      icon: '🏛️',
      desc: 'Direct national filing for countries outside Madrid, or where local strategy demands a separate application — USA, Canada, and select markets.',
      feats: [
        'USA (USPTO) trademark filing',
        'UK, Canada, Australia direct filing',
        'GCC countries (UAE, Saudi, Qatar)',
        'Non-Madrid Asia markets',
        'Local attorney network in 50+ countries',
      ],
    },
    {
      title: 'International Enforcement',
      icon: '⚖️',
      desc: 'Cross-border IP enforcement — cease & desist, customs recordal, online platform takedowns, and coordination with local legal counsel.',
      feats: [
        'International C&D notices',
        'Customs border enforcement',
        'Amazon / Alibaba brand protection',
        'WIPO domain dispute (UDRP)',
        'Cross-border litigation coordination',
      ],
    },
  ];

  const faqs = [
    { q: "Do I need a registered Indian trademark to file via Madrid Protocol?", a: "You need either a pending application or a registered trademark in India. The Indian trademark (base mark) must match the international application exactly in terms of mark, owner name, and goods/services. If your Indian mark is still pending, we can file internationally — but if the base mark is refused or abandoned within 5 years, the international registration falls. We advise on timing and risk mitigation." },
    { q: "How long does international trademark registration take?", a: "WIPO typically completes the formality check within 2–3 months of receiving the application. Each designated country then has 12–18 months to examine and raise objections. Total time to registration varies by country — some register within 6 months, others may take 2+ years if objections arise." },
    { q: "What is the cost of Madrid Protocol filing from India?", a: "The WIPO fees are calculated based on the number of countries designated and classes. Typically, the WIPO basic fee is CHF 653 (≈ ₹60,000) for a single class individual mark, plus complementary fees per country (CHF 100–900 depending on the country). Our professional fees are charged separately. We provide a full cost breakdown before filing." },
    { q: "What happens if my trademark is refused in one country?", a: "A refusal in one designated country doesn't affect your protection in other countries. Each country examines the mark independently. Where a refusal or objection arises, you typically have 3 months to respond through a local associate. Our network of partner attorneys in 50+ countries handles these responses." },
  ];

  return (
    <div className="animate-in fade-in duration-200">
      
      {/* Hero */}
      <section className="bg-gray-50/50 border-b border-border-slate py-12 select-none relative overflow-hidden">
        <div className="absolute right-5 top-1/2 -translate-y-1/2 text-8.5xl opacity-5 pointer-events-none">🌍</div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="breadcrumb text-xs text-neutral-slate flex items-center gap-2 mb-4">
            <span className="hover:underline cursor-pointer" onClick={() => window.scrollTo(0,0)}>Home</span>
            <span>/</span>
            <span className="text-primary-navy font-semibold">Global IP</span>
          </div>

          <div className="max-w-3xl">
            <div className="page-tag">🌍 International IP</div>
            <h1 className="font-serif font-bold text-3xl sm:text-5xl text-primary-navy leading-tight mt-2 mb-4">
              Global IP Protection — Madrid Protocol
            </h1>
            <p className="text-neutral-slate font-light text-base leading-relaxed">
              Protect your brand name and trademark globally across 100+ countries with a single application. centally manage renewals and extensions via WIPO.
            </p>
          </div>
        </div>
      </section>

      {/* Madrid Info Block */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Copy Left */}
            <div className="lg:col-span-6 space-y-6">
              <span className="sec-tag">The Madrid System</span>
              <h2 className="sec-h2 text-3xl font-serif text-primary-navy font-bold">One Application. <em>Global Reach.</em></h2>
              <p className="text-neutral-slate text-sm font-light leading-relaxed">
                The Madrid Protocol is an international treaty administered by WIPO which permits brand owners to obtain trademark protections across 130+ designated countries simultaneously using a single application.
              </p>
              <p className="text-neutral-slate text-sm font-light leading-relaxed">
                India joined the Madrid system in 2013. By using your registered Indian mark as a base application, we file centralized filings to WIPO. This bypasses the need for costly local attorneys and individual translation fees in every market.
              </p>
              <div className="flex gap-4 pt-2">
                <button
                  onClick={onOpenAudit}
                  className="bg-orange-cta hover:bg-orange-cta-hover text-white text-xs font-semibold py-3 px-6 rounded-lg shadow-md transition-smooth cursor-pointer"
                >
                  Consult International Partner
                </button>
              </div>
            </div>

            {/* Metrics Right */}
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {stats.map((s) => (
                <div key={s.val} className="bg-gray-50 border border-border-slate p-6 rounded-2xl select-none hover:border-orange-cta/20 transition-smooth">
                  <div className="text-3xl mb-2">{s.icon}</div>
                  <div className="text-3.5xl font-serif font-bold text-primary-navy leading-none mb-1">{s.val}</div>
                  <div className="text-xs text-neutral-slate font-light leading-snug">{s.label}</div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 bg-gray-50/50 border-t border-b border-border-slate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="sec-tag">Procedural stages</span>
            <h2 className="sec-h2 text-3xl font-serif font-bold text-primary-navy mt-1">Laying Your International IP Path</h2>
            <p className="text-neutral-slate text-sm font-light mt-1">A simple, centralized, and fully guided WIPO filing workflow.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {processFlow.map((step) => (
              <div key={step.num} className="bg-white border border-border-slate p-6 rounded-2xl text-center relative z-10 transition-smooth hover:translate-y-[-2px]">
                <div className="w-12 h-12 rounded-full border-2 border-border-slate text-orange-cta bg-white flex items-center justify-center font-serif font-bold text-lg mx-auto mb-5">
                  {step.num}
                </div>
                <h4 className="font-bold text-sm text-primary-navy mb-2">{step.title}</h4>
                <p className="text-xs text-neutral-slate font-light leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Countries Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="sec-tag">Territorial Coverages</span>
            <h2 className="sec-h2 text-3xl font-serif font-bold text-primary-navy mt-1">Key Markets We File In</h2>
            <p className="text-neutral-slate text-sm font-light mt-1">We handle direct filings and Madrid Protocol subsequent designations across all global hubs.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            {regions.map((reg) => (
              <div key={reg.region} className="bg-gray-50/30 border border-border-slate p-6 rounded-2xl">
                <div className="text-3xl mb-2">{reg.icon}</div>
                <h4 className="font-serif font-bold text-lg text-primary-navy mb-4">{reg.region}</h4>
                <div className="flex flex-wrap gap-2">
                  {reg.countries.map((c) => (
                    <span key={c} className="text-xs text-gray-700 bg-white border border-border-slate py-1 px-2.5 rounded-full select-none hover:border-orange-cta/30 transition-smooth">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center text-xs text-neutral-slate bg-gray-50 border border-border-slate p-4 rounded-xl max-w-3xl mx-auto font-light">
            🌍 Don't see your market? WIPO indexes cover 130+ nations. For non-member territories like Pakistan, Nepal or GCC, our attorney team files direct local applications seamlessly.
          </div>
        </div>
      </section>

      {/* Complete IP Services */}
      <section className="py-20 bg-gray-50/50 border-t border-b border-border-slate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="sec-tag">Services</span>
            <h2 className="sec-h2 text-3xl font-serif font-bold text-primary-navy mt-1">Global IP Services</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {services.map((s) => (
              <div key={s.title} className="bg-white border border-border-slate p-6 rounded-2xl flex flex-col justify-between hover:scale-[1.01] transition-smooth">
                <div>
                  <span className="text-3xl block mb-2">{s.icon}</span>
                  <h4 className="font-serif font-bold text-lg text-primary-navy mb-2">{s.title}</h4>
                  <p className="text-xs text-neutral-slate font-light leading-relaxed mb-4">{s.desc}</p>
                  <ul className="text-xs space-y-1.5 text-gray-700 font-light mb-6">
                    {s.feats.map((f, i) => (
                      <li key={i} className="flex gap-2">
                        <span className="text-orange-cta">→</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <button onClick={onOpenAudit} className="text-xs font-semibold text-orange-cta hover:underline text-left cursor-pointer">
                  Inquire Now &rarr;
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison table */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-10">
            <span className="sec-tag">The strategic choice</span>
            <h2 className="sec-h2 text-3xl font-serif font-bold text-primary-navy mt-1">Madrid Protocol vs Direct Filing</h2>
          </div>

          <div className="overflow-x-auto border border-border-slate rounded-2xl">
            <table className="w-full text-xs text-gray-700 border-collapse min-w-[500px]">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border-b border-border-slate p-4 text-left font-bold text-primary-navy text-xs uppercase tracking-wider">Factor</th>
                  <th className="border-b border-border-slate p-4 text-left font-bold text-primary-navy text-xs uppercase tracking-wider">Madrid Protocol</th>
                  <th className="border-b border-border-slate p-4 text-left font-bold text-primary-navy text-xs uppercase tracking-wider">Direct National Filing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-slate leading-relaxed font-light">
                <tr>
                  <td className="p-4 font-bold text-primary-navy">Applications No.</td>
                  <td className="p-4"><span className="text-emerald-500 font-bold">✓</span> Single central filing</td>
                  <td className="p-4">Multiple separate filings</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-primary-navy">Attorney Retainers</td>
                  <td className="p-4"><span className="text-emerald-500 font-bold">✓</span> None (unless contested)</td>
                  <td className="p-4">Required in every market</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-primary-navy">Expense Factor</td>
                  <td className="p-4"><span className="text-emerald-500 font-bold">✓</span> High saving (up to 70%)</td>
                  <td className="p-4">Extremely high overheads</td>
                </tr>
                <tr>
                  <td className="p-4 font-bold text-primary-navy">Centrally Renewed</td>
                  <td className="p-4"><span className="text-emerald-500 font-bold">✓</span> Yes, single task (WIPO)</td>
                  <td className="p-4">No, tracking in each country</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* WIPO FAQ */}
      <section id="global-faq" className="py-20 bg-gray-50/50 border-t border-border-slate">
        <div className="faq-wrap container">
          <div className="faq-header text-center mb-10">
            <span className="sec-tag">IP FAQs</span>
            <h2 className="sec-h2 text-3xl font-serif font-bold text-primary-navy mt-1">International Portfolios</h2>
          </div>
          <div className="border border-border-slate rounded-xl overflow-hidden divide-y divide-border-slate bg-white">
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
      <section className="bg-white py-16 px-4 text-center">
        <div className="max-w-xl mx-auto space-y-4">
          <span className="sec-tag justify-center">Unify Your Brand Protection</span>
          <h2 className="text-3xl font-serif font-bold text-primary-navy leading-tight">
            Claim Your Global Priority
          </h2>
          <p className="text-neutral-slate text-xs font-light max-w-sm mx-auto leading-relaxed">
            Our international advocates build custom Madrid Protocol projection portfolios built for startups and growing exporters.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenAudit}
              className="bg-orange-cta hover:bg-orange-cta-hover text-white text-xs font-semibold py-3.5 px-8 rounded-lg shadow-md transition-smooth cursor-pointer"
            >
              Get Free Global IP Strategy &rarr;
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
