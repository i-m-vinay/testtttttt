import React, { useState } from 'react';

interface Props {
  onOpenAudit: () => void;
}

export default function Accellx({ onOpenAudit }: Props) {
  const [activeFaq, setActiveFaq] = useState<number>(0);

  const metrics = [
    { val: '+280%', label: 'Average Revenue Growth across active AccellX D2C portfolios' },
    { val: '−30%', label: 'Reduction in blended Customer Acquisition Cost within 90 days' },
    { val: '3×', label: 'Average Return on Ad Spend (ROAS) on Meta + Google shopping' },
    { val: '12 Weeks', label: 'From foundational setup onboards to first live campaign launch' },
  ];

  const valueProps = [
    { icon: '🔗', title: 'Unified Growth Stack', desc: 'We take full operational control of ad networks, graphic designs, copy draftings, and Web conversion diagnostics. No multi-agency friction.' },
    { icon: '📊', title: 'Fractional CMO Team', desc: 'Continuous weekly review metrics map, weekly strategy stands, and monthly P&amp;L reconciliation led by brand growth partners.' },
    { icon: '🛡️', title: 'IP-Legally Protected Scale', desc: 'As I-Pro Solutions legal clients, your global digital expansion is fully integrated with active trademark watch shields centrally.' },
  ];

  const pillars = [
    {
      num: 'Pillar 1',
      title: 'Growth Consulting',
      desc: 'Deep financial diagnosis before budget expenditures. We scrutinize product margins, analyze competitor funnels, set up blended attribution frameworks, and draft clear 90-day action plans.',
      feats: ['blended CAC/LTV audits', 'competitor ad spend maps', 'funnel conversion diagnostics', '90-day sprint mapping'],
      leftMini: { title: 'economics audit', desc: 'margin diagnostics' },
      rightMini: { title: 'attribution modeling', desc: 'multi-channel tracking' },
      reverse: false,
    },
    {
      num: 'Pillar 2',
      title: 'Ecommerce Operations',
      desc: 'Complete commercial operations management for Amazon, Flipkart, Myntra, and modern quick-commerce corridors like Zepto and Blinkit. We manage listings, reviews, and supply chain FCs.',
      feats: ['Amazon listing optimization', 'eE-store design & EBC A+', 'inventory reorder forecasting', 'quick-commerce onboarding'],
      leftMini: { title: 'FC coordination', desc: 'Seller Central ops' },
      rightMini: { title: 'A+ content', desc: 'graphic templates' },
      reverse: true,
    },
    {
      num: 'Pillar 3',
      title: 'Performance Marketing',
      desc: 'Centralized Meta, Google, and performance network buying governed by single attribution. Our creative team produces high-converting video hooks, static copy variants, and UGC clips.',
      feats: ['Meta full-funnel buyers', 'Google Performance Max campaigns', 'leverage static copy variance', 'UGC script sourcing'],
      leftMini: { title: 'UGC shoots', desc: 'high-retention video' },
      rightMini: { title: 'blended ROAS', desc: 'unified scale ratios' },
      reverse: false,
    },
    {
      num: 'Pillar 4',
      title: 'Brand & Content',
      desc: 'Bespoke corporate identity guidelines, modern vector packaging designs, and high-frequency monthly social reels to elevate your brand as a protected luxury asset.',
      feats: ['brand visual guidelines', 'print packaging layouts', 'monthly content reels calendar', 'influencer campaign ops'],
      leftMini: { title: 'reels calendars', desc: 'retaining audience' },
      rightMini: { title: 'UX web development', desc: 'Shopify CRO setups' },
      reverse: true,
    },
  ];

  const retainerPlans = [
    {
      tier: 'Starter',
      price: '24,999',
      desc: 'Ideal for early-stage brands looking for focus and foundation.',
      feats: [
        'growth consulting & strategy',
        '1 primary platform (Meta or Google)',
        'monthly content calendar (10 posts)',
        'bi-weekly strategy standups',
        'standard analytics reports',
      ],
      isPopular: false,
    },
    {
      tier: 'Growth',
      price: '59,999',
      desc: 'Comprehensive multi-channel scaling for D2C brands.',
      feats: [
        'full growth consulting & strategy',
        'Meta + Google unified campaigns',
        'ecommerce ops (1 primary registry)',
        'monthly content calendar (20 posts)',
        'weekly strategy standup & P&amp;L review',
        'dedicated AccellX account manager',
      ],
      isPopular: true,
    },
    {
      tier: 'Enterprise',
      price: 'Custom',
      desc: 'Bespoke full-funnel and supply chain solutions.',
      feats: [
        'all 4 AccellX pillars fully active',
        'multi-marketplace ecommerce ops',
        'premium brand guidelines & packaging',
        'DPIIT Startup IP legal support bundle',
        'SLA-backed target outcomes',
        'board meeting & corporate reporting',
      ],
      isPopular: false,
    },
  ];

  const testimonials = [
    { text: '"AccellX completely resolved our multi-agency friction. Our CAC dropped by 28% while overall e-store revenue grew 3×. The integrated model is a game-changer."', author: 'Nidhi Sharma', biz: 'Founder, NudgeSkin (Skincare D2C)' },
    { text: '"Their Amazon operations team is exceptional. Listings, reviews, and Sponsored Ads managed flawlessly — we hit ₹12L/month in within 90 days of onboarding."', author: 'Rohit Bansal', biz: 'CEO, RapidFit (Athleisure & Fitness)' },
    { text: '"Collaborating with them for brand design and incorporating under I-Pro was seamlessly efficient. One dedicated partner managing all our legal and marketing bases."', author: 'Priya Venkatesan', biz: 'Co-founder, Pura Organics' },
  ];

  return (
    <div className="animate-in fade-in duration-200 bg-slate-50">
      
      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200 py-20 relative overflow-hidden select-none">
        <div className="absolute right-[-40px] top-1/2 -translate-y-1/2 font-serif font-bold text-9.5xl text-accellx-teal opacity-5 pointer-events-none tracking-tight whitespace-nowrap">
          AccellX ✦
        </div>

        <div className="max-w-7xl mx-auto px-6 sm:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Copy Left */}
            <div className="lg:col-span-7 space-y-6">
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-accellx-teal border-l-2 border-accellx-teal pl-3 mb-2 inline-block">✦ AccellX Growth Platform</span>
              <h1 className="font-sans font-black text-4xl sm:text-6.5xl text-primary-navy leading-[0.95] tracking-tighter">
                Your Brand Growth <br className="hidden sm:inline" />
                <span className="text-slate-400 font-serif font-light italic">Fully Accountable.</span>
              </h1>
              <p className="text-slate-600 text-sm sm:text-base font-light font-sans max-w-xl leading-relaxed">
                Reconcile your growth. AccellX integrates performance buying, retail operations, visual branding, and analytics under a unified cross-channel strategy.
              </p>
              <div className="flex gap-4 flex-wrap pt-2">
                <button
                  onClick={onOpenAudit}
                  className="bg-accellx-teal hover:bg-neutral-800 text-white text-xs font-bold uppercase tracking-widest py-3.5 px-8 rounded-sm shadow-md transition-smooth cursor-pointer leading-tight active:scale-98"
                >
                  Book Growth Audit Call
                </button>
              </div>
            </div>

            {/* Metrics Right */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {metrics.map((m) => (
                <div key={m.val} className="bg-slate-50/50 border border-slate-250 p-6 rounded-sm">
                  <div className="text-accellx-teal font-sans font-black text-3.5xl leading-none mb-2 tracking-tighter">{m.val}</div>
                  <div className="text-slate-500 font-light text-xs leading-relaxed">{m.label}</div>
                </div>
              ))}
            </div>

          </div>
        </div>
      </section>

      {/* Why AccellX section */}
      <section className="py-20 bg-slate-50/50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-accellx-teal border-l-2 border-accellx-teal pl-3 mb-2 inline-block">The Structural Difference</span>
            <h2 className="text-3xl sm:text-5xl font-sans font-black tracking-tighter text-primary-navy leading-[0.95] mt-1">One Team. One P&amp;L.</h2>
            <p className="text-slate-500 text-sm font-light mt-3">
              We eliminate traditional agency silos, operating as your unified fractional CMO partner.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {valueProps.map((p) => (
              <div key={p.title} className="bg-white border border-slate-200 p-6 rounded-sm">
                <span className="text-3xl block mb-3 select-none">{p.icon}</span>
                <h4 className="font-bold text-[16px] text-primary-navy mb-2 font-sans">{p.title}</h4>
                <p className="text-slate-500 text-xs font-light leading-relaxed font-sans">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pillars detailing */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary-navy border-l-2 border-primary-navy pl-3 mb-2 inline-block">The Growth Stack</span>
            <h2 className="text-3xl sm:text-5xl font-sans font-black tracking-tighter text-primary-navy leading-[0.95] mt-1">Four Pillars, Unified</h2>
            <p className="text-slate-500 text-sm font-light mt-3">We synchronize our execution across these core commercial domains.</p>
          </div>

          <div className="space-y-16">
            {pillars.map((p) => (
              <div key={p.num} className={`grid grid-cols-1 lg:grid-cols-12 gap-10 items-start ${p.reverse ? 'lg:flex-row-reverse' : ''}`}>
                
                {/* Copy block */}
                <div className={`lg:col-span-6 ${p.reverse ? 'lg:order-2' : ''} space-y-4`}>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-accellx-teal">{p.num}</div>
                  <h3 className="font-sans font-black text-2xl sm:text-3xl text-primary-navy mt-1 tracking-tighter">{p.title}</h3>
                  <p className="text-xs text-slate-500 font-light leading-relaxed">{p.desc}</p>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs pt-2">
                    {p.feats.map((f, idx) => (
                      <div key={idx} className="flex gap-2 items-center text-slate-650 font-light">
                        <span className="text-accellx-teal font-extrabold">&rarr;</span>
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 flex gap-3">
                    <button
                      onClick={onOpenAudit}
                      className="bg-accellx-teal hover:bg-neutral-800 text-white text-[10px] font-bold uppercase tracking-widest py-3 px-5 rounded-sm transition-smooth cursor-pointer"
                    >
                      Book Strategy Consultation
                    </button>
                  </div>
                </div>

                {/* Cards block */}
                <div className={`lg:col-span-6 ${p.reverse ? 'lg:order-1' : ''} grid grid-cols-1 sm:grid-cols-2 gap-4`}>
                  <div className="bg-slate-50 border border-slate-200 p-5 rounded-sm">
                    <div className="text-sm font-bold text-primary-navy mb-1 capitalize tracking-tight font-sans">{p.leftMini.title}</div>
                    <div className="text-xs text-slate-500 font-light leading-relaxed font-sans">{p.leftMini.desc}</div>
                  </div>
                  <div className="bg-slate-50 border border-slate-200 p-5 rounded-sm">
                    <div className="text-sm font-bold text-primary-navy mb-1 capitalize tracking-tight font-sans">{p.rightMini.title}</div>
                    <div className="text-xs text-slate-500 font-light leading-relaxed font-sans">{p.rightMini.desc}</div>
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Retainer pricing cards */}
      <section className="py-20 bg-slate-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-accellx-teal border-l-2 border-accellx-teal pl-3 mb-2 inline-block">Retainers</span>
            <h2 className="text-3xl sm:text-5xl font-sans font-black tracking-tighter text-primary-navy leading-[0.95] mt-1">Growth Partnerships Pricing</h2>
            <p className="text-slate-500 text-sm font-light mt-1">Monthly recurring engagement retainers. Performance commissions extra dynamically.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {retainerPlans.map((plan) => (
              <div
                key={plan.tier}
                className={`bg-white border p-8 rounded-sm flex flex-col justify-between relative transition-smooth hover:scale-[1.01] ${
                  plan.isPopular
                    ? 'border-accellx-teal shadow-xl shadow-accellx-teal/5'
                    : 'border-slate-200 hover:border-accellx-teal'
                }`}
              >
                {plan.isPopular && (
                  <div className="absolute top-0 inset-x-0 bg-accellx-teal text-white text-center text-[10px] font-bold uppercase tracking-[0.2em] py-2 rounded-t-sm">
                    Most Popular
                  </div>
                )}

                <div className={plan.isPopular ? 'mt-4' : ''}>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">{plan.tier}</div>
                  <div className="text-4xl font-extrabold text-primary-navy tracking-tight leading-none mb-2">
                    {plan.price !== 'Custom' && <span>₹</span>}{plan.price}
                  </div>
                  <p className="text-[11.5px] text-slate-500 font-light leading-relaxed mb-6 pb-6 border-b border-slate-150">
                    {plan.desc}
                  </p>

                  <ul className="space-y-3.5 text-xs text-slate-600 leading-relaxed font-light mb-8">
                    {plan.feats.map((feat, idx) => (
                      <li key={idx} className="flex gap-2.5 items-start">
                        <span className="text-accellx-teal font-extrabold text-sm leading-none mt-0.5">✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={onOpenAudit}
                  className={`w-full py-3.5 text-[10px] font-bold uppercase tracking-widest rounded-sm transition-smooth cursor-pointer ${
                    plan.isPopular
                      ? 'bg-accellx-teal hover:bg-neutral-800 text-white shadow-md'
                      : 'border border-slate-100 text-accellx-teal hover:bg-emerald-50/10'
                  }`}
                >
                  Apply Growth Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white border-t border-b border-slate-200 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-primary-navy border-l-2 border-primary-navy pl-3 mb-2 inline-block">P&amp;L outcomes</span>
            <h2 className="text-3xl sm:text-5xl font-sans font-black tracking-tighter text-primary-navy leading-[0.95] mt-1">What Partners Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <div key={i} className="bg-slate-50/50 border border-slate-200 p-6 rounded-sm flex flex-col justify-between">
                <div>
                  <div className="text-amber-500 text-xs mb-3 tracking-widest">★★★★★</div>
                  <p className="text-xs text-slate-600 leading-relaxed font-light italic mb-6 font-sans">{t.text}</p>
                </div>
                <div className="flex gap-2.5 items-center pt-4 border-t border-slate-150">
                  <div className="w-8 h-8 rounded-full bg-slate-200 text-primary-navy font-black flex items-center justify-center text-xs">
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-primary-navy font-sans">{t.author}</h4>
                    <p className="text-[10px] text-slate-400 font-sans">{t.biz}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-slate-50 border-t border-slate-200 py-16 px-4 text-center">
        <div className="max-w-xl mx-auto space-y-4">
          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-accellx-teal border-l-2 border-accellx-teal pl-3 mb-2 inline-block">Audit Your Acquisition Funnel</span>
          <h2 className="text-3xl sm:text-5xl font-sans font-black tracking-tighter text-primary-navy leading-[0.95]">
            Ready to Accelerate Growth?
          </h2>
          <p className="text-slate-500 text-xs font-light max-w-sm mx-auto leading-relaxed">
            Get a complimentary 30-minute discovery call with our AccellX lead partner. We scrutiny your ad networks and map out potential ROAS boosts.
          </p>
          <div className="pt-4">
            <button
              onClick={onOpenAudit}
              className="bg-accellx-teal hover:bg-neutral-800 text-white text-[10px] font-bold uppercase tracking-widest py-3.5 px-8 rounded-sm shadow-md transition-smooth cursor-pointer"
            >
              Get Free Discovery Call &rarr;
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
