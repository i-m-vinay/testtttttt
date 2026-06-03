import React, { useState } from 'react';
import LeadForm from '../components/LeadForm';

interface Props {
  onOpenAudit: () => void;
  onSubmitSuccess: (message: string) => void;
}

export default function Patents({ onOpenAudit, onSubmitSuccess }: Props) {
  const [activeFaq, setActiveFaq] = useState<number>(0);

  const patentTypes = [
    {
      title: 'Provisional Spec',
      dur: 'Secured in 48 hours',
      desc: 'Lowest cost. Secures your priority filing date immediately. Gives you a strict 12-month window to refine the engineering blueprints before submitting complete claims.',
      feats: ['Establishes immediate priority date', 'Strict 12-month extension limit', 'Allows Patent Pending status', 'Lower upfront filing costs'],
      isRec: true,
    },
    {
      title: 'Complete Spec',
      dur: 'Granted for 20 years',
      desc: 'Contains detailed technical specification sheets alongside explicit Claims defining the precise legal boundaries of your novel industrial invention.',
      feats: ['Full claims drafting included', 'Technical draft audits', 'Prerequisite for examinations', 'Unlocks full exclusive rights'],
      isRec: false,
    },
    {
      title: 'PCT International',
      dur: 'Protect in 150+ countries',
      desc: 'Saves upfront per-country attorney retainers. File a single Patent Cooperation Treaty application and obtain priority booking rights across 150+ countries.',
      feats: ['Single application entry', '30-month national entry window', 'WIPO International Search Report', 'Delays local filing overheads'],
      isRec: false,
    },
  ];

  const patentabilityItems = [
    { title: 'Invention must be Novel', desc: 'The technical solution must not have been disclosed publicly anywhere in the world prior to the priority filing date.' },
    { title: 'Invention must have Inventive Step', desc: 'The improvement must not be obvious to a person normally skilled or educated in that specific engineering domain.' },
    { title: 'Industrial Applicability', desc: 'The invention must be capable of being produced, manufactured, or utilized inside an actual workshop or industry.' },
  ];

  const nonPatentableItems = [
    { title: 'Discoveries of Nature', desc: 'Mere discoveries of existing natural compounds, scientific principles, or abstract mathematical models.' },
    { title: 'Software Per Se', desc: 'Computer code as such is excluded by Section 3(k). To be patentable, software must produce a tangible technical effect.' },
    { title: 'Business Methods & Rules', desc: 'Abstract financial rules, gameplay manuals, mental acts, or methods of playing sports/games.' },
  ];

  const searchAudits = [
    { title: 'Patentability Search', icon: '🔍', desc: 'Deep phonetics, keyword, and classification checks across global USPTO, EPO, and WIPO indexes before paying filing fees.' },
    { title: 'Freedom to Operate (FTO)', icon: '⚠️', desc: 'Verifying whether your engineered device can be manufactured or distributed in target territories without infringing live patents.' },
    { title: 'Landscape Mapping', icon: '🗺️', desc: 'Competitor clustering, R&D trend maps, and white space identification to orient intellectual designs safely.' },
  ];

  const timeline = [
    { step: '01', label: ' Confidential Evaluation', desc: 'We review your invention disclosure sheets under strict NDA terms, assessing commercial parameters and core classes.' },
    { step: '02', label: ' Prior Art Search Report', desc: 'Our patent agents search WIPO, USPTO, EPO, and IP India databanks to ensure no identical filings hinder your priority.' },
    { step: '03', label: ' Blueprints & Specification Drafting', desc: 'We draft the technical specs, abstract, summary, and claims, coordinating with you for draft reviews.' },
    { step: '04', label: ' Portal Filing receipt', desc: 'Application is processed in the IP India patent portal. Official application reference is generated. "Patent Pending" status is secured.' },
    { step: '05', label: ' Examination & Response', desc: 'Filing Request for Examination (RFE). Examiner issues First Examination Report (FER). We respond to clarify claims.' },
  ];

  const documents = [
    { text: 'Invention Disclosure Sheet detailing technical novelty' },
    { text: 'Full Name, Address, and credentials of all Inventors' },
    { text: 'Signed Power of Attorney authorizing our Patent Agent' },
    { text: 'Details of prior priority filiings (if convention claim)' },
    { text: 'Flowcharts, CAD diagrams, or structural drawings (PDF)' },
    { text: 'DPIIT/MSME certificate (for 80% Govt fee rebate)' },
  ];

  const faqs = [
    { q: "What is the difference between provisional and complete specification?", a: "A provisional specifications file secures your priority date. You do not need formal claims drafted yet. You have a strict 12-month limit to file the complete specification. Complete specification defines the precise legal claims governing your invention's boundaries." },
    { q: "Can I patent software or computer apps in India?", a: "Section 3(k) of the Patents Act, 1970 excludes 'computer programs per se.' However, software coupled with a physical system or producing a novel physical effect (e.g. medical scanners, vehicle fuel optimization, custom encryption) can be patented if drafted carefully." },
    { q: "What is the MSME / Startup rebate for patent filings?", a: "The government offers an incredible 80% discount on patent filing and examination fees to MSME-registered startups and solo inventors. The basic filing fee is ₹1,600 (instead of ₹8,000 for corporates)." },
    { q: "How long does it take to get a patent granted in India?", a: "Standard examination takes 3–5 years. However, recognized startups, MSMEs, and women applicants can request Expedited Examination. This fast-tracks the process, reducing Grant timeline to 12–24 months." },
  ];

  const countries = [
    '🇺🇸 USA', '🇪🇺 European patent office (EPO)', '🇨🇳 China', '🇯🇵 Japan', '🇬🇧 UK', '🇦🇺 Australia', '🇨🇦 Canada', '🇸🇬 Singapore', '🇰🇷 South Korea', '🇧🇷 Brazil', '🇦🇪 UAE'
  ];

  return (
    <div className="animate-in fade-in duration-200">
      
      {/* Header */}
      <section className="bg-gray-50/50 border-b border-border-slate py-12 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="breadcrumb text-xs text-neutral-slate flex items-center gap-2 mb-4">
            <span className="hover:underline cursor-pointer" onClick={() => window.scrollTo(0, 0)}>Home</span>
            <span>/</span>
            <span className="text-primary-navy font-semibold">Patents</span>
          </div>

          <div className="max-w-3xl">
            <div className="page-tag">💡 Patent Services</div>
            <h1 className="font-serif font-bold text-3xl sm:text-5xl text-primary-navy leading-tight mt-2 mb-4">
              Patent Filing in India
            </h1>
            <p className="text-neutral-slate font-light text-base leading-relaxed">
              Confidential, CA &amp; Patent Agent-led prior art reviews, provisional specs, detailed claims drafting, and international PCT representation. Secure your 20-year monopoly.
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-8 space-y-16">
              
              {/* Types of patents cards */}
              <div>
                <span className="sec-tag">Filing Options</span>
                <h2 className="block-title mt-1 mb-6">Choose Your Patent <em>Filing Path</em></h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {patentTypes.map((t) => (
                    <div
                      key={t.title}
                      className={`border p-6 rounded-2xl flex flex-col justify-between relative transition-smooth hover:scale-[1.02] ${
                        t.isRec ? 'border-orange-cta bg-orange-50/5 shadow-md' : 'border-border-slate'
                      }`}
                    >
                      {t.isRec && (
                        <div className="absolute top-0 inset-x-0 bg-orange-cta text-white text-[9.5px] font-bold uppercase tracking-wider py-1 text-center">
                          Rec. First Step
                        </div>
                      )}
                      <div className={t.isRec ? 'mt-3' : ''}>
                        <div className="text-2xl mb-3">📄</div>
                        <h4 className="font-serif font-bold text-lg text-primary-navy">{t.title}</h4>
                        <div className="text-[10px] text-orange-cta font-semibold uppercase mt-0.5 tracking-wide">{t.dur}</div>
                        <p className="text-xs text-neutral-slate font-light leading-relaxed mt-2.5 mb-5">{t.desc}</p>
                      </div>
                      <div className="space-y-2">
                        <ul className="text-[11px] text-gray-700 space-y-1.5 font-light mb-4">
                          {t.feats.map((f, i) => (
                            <li key={i} className="flex gap-1.5 items-center">
                              <span className="text-emerald-500 font-bold">✓</span>
                              <span>{f}</span>
                            </li>
                          ))}
                        </ul>
                        <button
                          onClick={onOpenAudit}
                          className="w-full text-center py-2 bg-primary-navy/5 text-primary-navy text-xs font-semibold rounded-lg hover:bg-primary-navy/10 transition-smooth cursor-pointer"
                        >
                          Select Path
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Patentability criteria must vs cannot */}
              <div>
                <span className="sec-tag">Requisite parameters</span>
                <h2 className="block-title mt-1 mb-6">What Can Be Patented <em>In India?</em></h2>
                <p className="text-sm text-neutral-slate font-light leading-relaxed mb-6">
                  Indian legal standards governing patentability are regulated strictly under Section 3 of the Patents Act, 1970. Your design must pass key requirements.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Must be */}
                  <div className="bg-emerald-50/40 border-l-4 border-emerald-500 p-6 rounded-r-2xl border-y border-r border-border-slate">
                    <h4 className="text-emerald-800 font-bold text-sm mb-4 flex items-center gap-1.5">
                      ✓ Core Requirements:
                    </h4>
                    <div className="space-y-4">
                      {patentabilityItems.map((item, idx) => (
                        <div key={idx}>
                          <div className="text-xs font-bold text-gray-800">{item.title}</div>
                          <p className="text-[11px] text-neutral-slate mt-0.5 font-light leading-relaxed">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Cannot be */}
                  <div className="bg-red-50/40 border-l-4 border-red-500 p-6 rounded-r-2xl border-y border-r border-border-slate">
                    <h4 className="text-red-800 font-bold text-sm mb-4 flex items-center gap-1.5">
                      ✕ Explicitly Excluded:
                    </h4>
                    <div className="space-y-4">
                      {nonPatentableItems.map((item, idx) => (
                        <div key={idx}>
                          <div className="text-xs font-bold text-gray-800">{item.title}</div>
                          <p className="text-[11px] text-neutral-slate mt-0.5 font-light leading-relaxed">{item.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Search reports */}
              <div>
                <span className="sec-tag">R&amp;D audit checks</span>
                <h2 className="block-title mt-1 mb-6">Global Prior Art Searches</h2>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {searchAudits.map((item) => (
                    <div key={item.title} className="bg-gray-50/30 border border-border-slate p-5 rounded-2xl font-light">
                      <span className="text-2xl block mb-2">{item.icon}</span>
                      <h4 className="font-bold text-xs text-primary-navy tracking-tight">{item.title}</h4>
                      <p className="text-[11px] text-neutral-slate leading-relaxed mt-1.5">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process timeline list */}
              <div>
                <span className="sec-tag">The Timeline</span>
                <h2 className="block-title mt-1 mb-6">Roadmap to Grant Certificate</h2>
                <div className="space-y-4">
                  {timeline.map((step) => (
                    <div key={step.step} className="flex gap-4 p-4 border border-border-slate rounded-xl transition-smooth hover:translate-x-1">
                      <div className="w-10 h-10 rounded-full bg-orange-50 border border-orange-200 text-orange-600 font-serif font-bold flex items-center justify-center flex-shrink-0 text-base">
                        {step.step}
                      </div>
                      <div>
                        <h4 className="font-bold text-sm text-primary-navy">{step.label}</h4>
                        <p className="text-xs text-neutral-slate leading-relaxed font-light mt-0.5">{step.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Checklist checklist */}
              <div>
                <span className="sec-tag">Filing checklists</span>
                <h2 className="block-title mt-1 mb-6">Documents <em>Required</em></h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {documents.map((doc, idx) => (
                    <div key={idx} className="flex gap-2.5 items-center bg-gray-50/60 border border-border-slate p-4 rounded-xl">
                      <span className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 font-bold flex items-center justify-center text-xs">✓</span>
                      <span className="text-xs text-gray-700 font-light">{doc.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQ collapsible */}
              <div>
                <span className="sec-tag">Advocacy guides</span>
                <h2 className="block-title mt-1 mb-6">Patent Filing <em>FAQs</em></h2>
                <div className="border border-border-slate rounded-xl overflow-hidden divide-y divide-border-slate">
                  {faqs.map((f, idx) => {
                    const isOpen = activeFaq === idx;
                    return (
                      <div key={idx} className="bg-white">
                        <button
                          onClick={() => setActiveFaq(isOpen ? -1 : idx)}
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

            </div>

            {/* Sidebar form right */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="bg-primary-navy text-white p-5 rounded-xl border border-white/5 space-y-4 shadow-sm mb-4">
                <h4 className="font-bold text-sm tracking-tight border-b border-white/10 pb-2">Quick Facts Sidebar</h4>
                <div className="space-y-2.5 text-xs">
                  <div className="flex justify-between"><span className="text-gray-400">Provisional spec:</span><span className="font-medium text-orange-200">48 hrs</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Govt fee (rebate):</span><span>₹1,600</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Standard grant:</span><span>3–5 years</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Expedited grant:</span><span className="font-medium text-emerald-400">12–24 mos</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Monopoly protection:</span><span>20 years</span></div>
                  <div className="flex justify-between"><span className="text-gray-400">Filing mode:</span><span>100% online</span></div>
                </div>
              </div>
              <LeadForm serviceName="Patent Services" isPatentForm={true} onSubmitSuccess={onSubmitSuccess} />
            </div>

          </div>
        </div>
      </section>

      {/* PCT international section */}
      <section id="pct" className="py-20 bg-gray-50/50 border-t border-b border-border-slate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="sec-tag">WIPO Priority</span>
            <h2 className="sec-h2 text-3xl font-serif font-bold text-primary-navy mt-1">PCT Filing — Protecting Inoverride Globally</h2>
            <p className="text-neutral-slate text-sm font-light mt-1">
              Obtain priority booking rights in up to 150+ countries via the Patent Cooperation Treaty. Safe strategy to test global markets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white border border-border-slate p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <span className="text-3xl block mb-2">📋</span>
                <h4 className="font-serif font-bold text-lg text-primary-navy">WIPO National Phase Advantage</h4>
                <p className="text-neutral-slate text-xs mt-3 leading-relaxed font-light">
                  Rather than paying individual attorney translation and submission retainers immediately, PCT delays the territorial costs. You obtain a strict 2.5-year window from your origin filing date to test commercial fit.
                </p>
              </div>
            </div>

            <div className="bg-white border border-border-slate p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <span className="text-3xl block mb-2">🌍</span>
                <h4 className="font-serif font-bold text-lg text-primary-navy">Bespoke attorney filing paths</h4>
                <p className="text-neutral-slate text-xs mt-3 leading-relaxed font-light mb-4">
                  We handle direct country filings and subsequent national entries across all key international territories through our linked IP associates:
                </p>
                <div className="flex flex-wrap gap-2">
                  {countries.map((c) => (
                    <span key={c} className="text-xs text-neutral-slate bg-gray-50 border border-border-slate py-1 px-3 rounded-full hover:border-gray-400 transition-smooth select-none">
                      {c}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-white py-16 px-4 text-center">
        <div className="max-w-xl mx-auto space-y-4">
          <span className="sec-tag justify-center">Monopolise Your Technology</span>
          <h2 className="text-3xl font-serif font-bold text-primary-navy leading-tight">
            Draft High-Yield Specs Today
          </h2>
          <p className="text-neutral-slate text-xs font-light max-w-sm mx-auto leading-relaxed">
            Confidential evaluation with our registered IP attorneys and patent draft specialists under NDA terms.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenAudit}
              className="bg-orange-cta hover:bg-orange-cta-hover text-white text-xs font-semibold py-3.5 px-8 rounded-lg shadow-md transition-smooth cursor-pointer"
            >
              Get Free Confidentail Evaluation &rarr;
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
