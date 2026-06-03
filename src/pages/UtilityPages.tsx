import React, { useState } from 'react';
import { AppRoute, JobOpening } from '../types';

interface Props {
  subPage: 'faq' | 'privacy' | 'terms' | 'disclaimer' | 'careers' | 'consultation' | 'thankyou';
  onChangeSubPage: (sub: 'faq' | 'privacy' | 'terms' | 'disclaimer' | 'careers' | 'consultation' | 'thankyou') => void;
  onOpenJob: (jobTitle: string) => void;
  onSubmitSuccess: (message: string) => void;
  onGoHome: () => void;
}

export default function UtilityPages({ subPage, onChangeSubPage, onOpenJob, onSubmitSuccess, onGoHome }: Props) {
  const [activeFaq, setActiveFaq] = useState<string>('all');
  const [activeFaqIndex, setActiveFaqIndex] = useState<number>(0);

  // Consultation states
  const [cName, setCName] = useState('');
  const [cMobile, setCMobile] = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cService, setCService] = useState('Trademark Registration');
  const [cTime, setCTime] = useState('Any time — call ASAP');
  const [cNote, setCNote] = useState('');
  const [cPending, setCPending] = useState(false);
  const [cSubmitted, setCSubmitted] = useState(false);

  // Job opening data
  const jobs: JobOpening[] = [
    {
      title: 'IP Paralegal / Trademark Executive',
      type: 'Full-time',
      location: 'Mumbai Office',
      department: 'Legal Operations',
      description: 'Support our IP advocates in filing, tracking, and managing trademark, copyright, and patent applications. You will be the primary point of contact for clients during their portal lifecycle.',
      requirements: [
        '1–3 years experience in trademark application preparation or IP paralegal operations',
        'Direct familiarity with the IP India portal, filing SPICe+ and and Form TM-M systems',
        'Excellent written and spoken English for client communications',
        'Meticulous attention to detail and strong organizer skillsets',
      ]
    },
    {
      title: 'Performance Marketing Manager — AccellX',
      type: 'Full-time',
      location: 'Mumbai / Hybrid',
      department: 'AccellX Growth Platforms',
      description: 'Own, strategize, and scale high-ROAS paid acquisition campaigns across Meta Ads Manager and Google Ads for our premium brand client base.',
      requirements: [
        '3+ years managing active performance media budgets on Meta/Google networks',
        'Demonstrated history with D2C or major e-commerce brands in India',
        'Analytical master of attribution models, GA4, landing page CRO, and CTR optimization',
        'Experience sourcing, scripting, and editing UGC creative hooks',
      ]
    },
    {
      title: 'Ecommerce Operations Executive — AccellX',
      type: 'Full-time',
      location: 'Mumbai Office',
      department: 'AccellX Marketplace Operations',
      description: 'Manage Amazon Seller Central, Flipkart Hub and Quick-commerce listings end-to-end. Maximize marketplace organic ranks and troubleshoot registry errors.',
      requirements: [
        '1–2 years managing seller accounts on Amazon / Flipkart',
        'Knowledge of A+ premium content structures, brand stores, and Sponsored brand metrics',
        'inventory forecasting, dispatch coordination, and FBA warehouse management',
        'Excellent problem solving to fix listing hijackers soon',
      ]
    }
  ];

  // FAQ segments
  const faqCategories = [
    {
      title: 'Trademark Registration',
      slug: 'trademark',
      items: [
        { q: 'How long does trademark registration take in India?', a: 'The complete process takes 12–18 months. However, you receive the TM acknowledgement within 24 hours of filing, which legally allows you to use the ™ symbol immediately on your packaging and website.' },
        { q: 'What is the government fee for trademark registration?', a: 'The government fee is ₹4,500/class for individuals, sole proprietors, and registered MSME/Startups. It is ₹9,000/class for companies. Government fees are passed through directly at cost with zero markup.' },
        { q: 'Can I register a trademark online without visiting any office?', a: 'Yes, 100%. We handle the entire application process remotely. You simply submit scanned copies of ID records via our system, and our registry advocates process everything electronically.' },
      ]
    },
    {
      title: 'Copyright Registration',
      slug: 'copyright',
      items: [
        { q: 'Is copyright registration mandatory in India?', a: 'No. Copyright arises automatically upon creation. However, registration is highly recommended because it acts as prima facie proof of authorship, which is required to file infringement suits and claim damages in court.' },
        { q: 'Can I copyright my software code?', a: 'Yes. Computer software, applications, source code, and backend object codes are protected legally as "literary works" under Section 2(o) of the Indian Copyright Act, 1957.' },
      ]
    },
    {
      title: 'Patent Filing',
      slug: 'patent',
      items: [
        { q: 'What is the difference between provisional and complete specification?', a: 'A provisional specs file secures your priority date. You do not need formal claims drafted yet. You have a strict 12-month limit to file the complete specification. Complete specification defines the precise legal claims governing your invention\'s boundaries.' },
        { q: 'Can software be patented in India?', a: 'Section 3(k) of the Patents Act, 1970 excludes "computer programs per se." However, software coupled with a physical system or producing a novel physical effect (e.g. medical scanners, vehicle fuel optimization, custom encryption) can be patented if drafted carefully.' },
      ]
    }
  ];

  const handleConsultSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!cName || !cMobile) return;
    setCPending(true);
    await new Promise((r) => setTimeout(r, 1100));
    setCPending(false);
    setCSubmitted(true);
    onSubmitSuccess('✅ Consultation request received! We\'ll call you within 2 hours.');
  };

  const handleConsultReset = () => {
    setCName('');
    setCMobile('');
    setCEmail('');
    setCNote('');
    setCSubmitted(false);
  };

  return (
    <div className="animate-in fade-in duration-200">
      
      {/* Tab selectors */}
      <div className="bg-gray-100 border-b border-border-slate py-4 sticky top-16 z-30 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center gap-2 overflow-x-auto">
          <span className="text-xs font-bold text-neutral-slate uppercase tracking-wider mr-2 hidden sm:block">Utility Views:</span>
          {[
            { tag: 'faq', label: 'FAQ hub' },
            { tag: 'privacy', label: 'privacy policy' },
            { tag: 'terms', label: 'terms of service' },
            { tag: 'disclaimer', label: 'disclaimer' },
            { tag: 'careers', label: 'careers & jobs' },
            { tag: 'consultation', label: 'consult booker' },
            { tag: 'thankyou', label: 'thank you check' },
          ].map((tab) => (
            <button
              key={tab.tag}
              onClick={() => onChangeSubPage(tab.tag as any)}
              className={`text-xs font-semibold px-4 py-2 rounded-full border whitespace-nowrap transition-smooth cursor-pointer focus:outline-none ${
                subPage === tab.tag
                  ? 'bg-orange-cta border-orange-cta text-white shadow-sm'
                  : 'bg-white border-border-slate text-neutral-slate hover:border-gray-400'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* ============================================================
           UTILITY SUBPAGE: FAQ
         ============================================================ */}
      {subPage === 'faq' && (
        <div>
          <section className="bg-gray-50/50 border-b border-border-slate py-12 select-none">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <div className="page-tag">Support Center</div>
              <h1 className="font-serif font-bold text-3xl sm:text-4.5xl text-primary-navy leading-tight mt-2 mb-3">
                Everything You Need to <em>Know</em>
              </h1>
              <p className="text-neutral-slate text-sm font-light max-w-md mx-auto">
                Detailed compliance answers prepared of our senior advocat partners. Can&apos;t find your queries? <button onClick={() => onChangeSubPage('consultation')} className="text-orange-cta font-semibold hover:underline">Consult us free &rarr;</button>
              </p>
            </div>
          </section>

          <section className="py-16 bg-white min-h-[500px]">
            <div className="max-w-3xl mx-auto px-4 space-y-12">
              {faqCategories.map((cat) => (
                <div key={cat.slug} className="space-y-4">
                  <h3 className="font-serif font-bold text-lg text-primary-navy border-b border-orange-cta/20 pb-2 mb-4">
                    {cat.title}
                  </h3>
                  <div className="border border-border-slate rounded-xl overflow-hidden divide-y divide-border-slate shadow-sm">
                    {cat.items.map((item, idx) => {
                      const idCode = `${cat.slug}-${idx}`;
                      const isOpen = activeFaq === idCode;
                      return (
                        <div key={idx} className="bg-white">
                          <button
                            onClick={() => setActiveFaq(isOpen ? 'none' : idCode)}
                            className="w-full text-left py-4 px-5 text-sm font-semibold text-primary-navy hover:text-orange-cta flex items-center justify-between focus:outline-none cursor-pointer"
                          >
                            <span>{item.q}</span>
                            <span className={`text-lg transition-smooth ${isOpen ? 'rotate-45 text-orange-cta' : 'text-neutral-slate'}`}>＋</span>
                          </button>
                          {isOpen && (
                            <div className="px-5 pb-5 text-xs text-neutral-slate leading-relaxed font-light anim animate-fade-in animate-duration-150">
                              {item.a}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* ============================================================
           UTILITY SUBPAGE: PRIVACY POLICY
         ============================================================ */}
      {subPage === 'privacy' && (
        <div className="bg-white py-16">
          <div className="max-w-3xl mx-auto px-4 prose prose-sm leading-relaxed font-light text-neutral-slate space-y-6">
            <h1 className="font-serif font-bold text-3xl text-primary-navy">Privacy Policy</h1>
            <p className="text-xs text-neutral-slate/75 last-updated border-b border-border-slate pb-4 mb-6">Last updated: June 1, 2025</p>

            <h2 className="font-bold text-lg text-primary-navy pt-4">1. Scope of collection</h2>
            <p>
              I-Pro Solutions ("we", "our", "us") collects standard personal information (such as Name, Email, and mobile Numbers) voluntarily supplied by you inside our lead and consultation forms. For registered active filings, we collect government-issued identifier documents (such as PAN cards, Aadhaar files, MOAs, and MSME registrations) required strictly for ministry portal uploads.
            </p>

            <h2 className="font-bold text-lg text-primary-navy pt-4">2. Direct Information Use</h2>
            <p>
              All shared records are used exclusively to process your specific legal filings inside the official Trade Marks Registry and other government portals. We never rent, lease, distribute, or sell your documents to secondary third-party marketing networks.
            </p>

            <h2 className="font-bold text-lg text-primary-navy pt-4">3. Database Defense</h2>
            <p>
              We maintain absolute cybersecurity safeguards. Client data records and document scans are hosted securely via Supabase (PostgreSQL AWS channels) protected under full encryption profiles.
            </p>
          </div>
        </div>
      )}

      {/* ============================================================
           UTILITY SUBPAGE: TERMS OF SERVICE
         ============================================================ */}
      {subPage === 'terms' && (
        <div className="bg-white py-16">
          <div className="max-w-3xl mx-auto px-4 prose prose-sm leading-relaxed font-light text-neutral-slate space-y-6">
            <h1 className="font-serif font-bold text-3xl text-primary-navy">Terms of Service</h1>
            <p className="text-xs text-neutral-slate/75 last-updated border-b border-border-slate pb-4 mb-6">Last updated: June 1, 2025</p>

            <h2 className="font-bold text-lg text-primary-navy pt-4">1. Acceptance of terms</h2>
            <p>
              By utilizing indices or registering files on iprosolutions.co.in or partnering with I-Pro Solutions advocates, you agree to comply with corporate regulations on and these Terms of Service completely.
            </p>

            <h2 className="font-bold text-lg text-primary-navy pt-4">2. Status of Service</h2>
            <p>
              We provide brand consultation, class recommendations, and electronic legal filing support under official Power of Attorney (Form TM-48). We maintain court advocacy representational support in official partnership with Admane &amp; Associates law firms.
            </p>

            <h2 className="font-bold text-lg text-primary-navy pt-4">3. Government fees passthru</h2>
            <p>
              Professional consultation fees and official ministry statutory fees are quoted separately. Statutory fees are settled directly at-cost with WIPO or IP India without markup. Professional retainers are non-refundable once portal filing receipts are generated.
            </p>
          </div>
        </div>
      )}

      {/* ============================================================
           UTILITY SUBPAGE: DISCLAIMER
         ============================================================ */}
      {subPage === 'disclaimer' && (
        <div className="bg-white py-16">
          <div className="max-w-3xl mx-auto px-4 prose prose-sm leading-relaxed font-light text-neutral-slate space-y-6">
            <h1 className="font-serif font-bold text-3xl text-primary-navy">Legal Disclaimer</h1>
            <p className="text-xs text-neutral-slate/75 last-updated border-b border-border-slate pb-4 mb-6">Last updated: June 1, 2025</p>

            <h2 className="font-bold text-lg text-primary-navy pt-4">Not Legal advice</h2>
            <p>
              The documentation, Nice class Predictor outputs, blog tutorials, and descriptions found on iprosolutions.co.in serve general brand mapping informational uses only. None of these items constitute direct, binding legal advice.
            </p>
            <p>
              While we run cases centrally with certified advocates under TM-48 guidelines, browsing this public site does not constitute an attorney-client relationship. Clients should consult our senior partners directly for tailored legal risk analysis.
            </p>
          </div>
        </div>
      )}

      {/* ============================================================
           UTILITY SUBPAGE: CAREERS
         ============================================================ */}
      {subPage === 'careers' && (
        <div>
          <section className="bg-gray-50/50 border-b border-border-slate py-12 select-none">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <div className="page-tag">Join Our Team</div>
              <h1 className="font-serif font-bold text-3xl sm:text-4.5xl text-primary-navy leading-tight mt-2 mb-3">
                Build the Future of <em>IP &amp; Growth</em>
              </h1>
              <p className="text-neutral-slate text-sm font-light max-w-md mx-auto">
                Join a premium team of IP advocates, performance marketing specialists, and operations experts scaling brands across India.
              </p>
            </div>
          </section>

          <section className="py-16 bg-white">
            <div className="max-w-3xl mx-auto px-4 space-y-8">
              <div className="bg-gray-50 border p-6 rounded-2xl text-xs sm:text-sm text-neutral-slate font-light leading-relaxed">
                At I-Pro Solutions, we help founders protect and accelerate their businesses. We value high agency, radical transparency, speed, and design craftsmanship. View our current openings below.
              </div>

              {jobs.map((job) => (
                <div key={job.title} className="bg-white border border-border-slate p-6 rounded-2xl hover:border-orange-cta/30 transition-smooth space-y-4">
                  <div className="flex justify-between items-start gap-4 flex-wrap">
                    <div>
                      <h4 className="font-serif font-bold text-lg text-primary-navy leading-snug">{job.title}</h4>
                      <div className="flex gap-2 mt-1 flex-wrap">
                        <span className="text-[10px] bg-orange-50 border border-orange-100 text-orange-600 font-semibold px-2.5 py-0.5 rounded">{job.type}</span>
                        <span className="text-[10px] bg-blue-50 border border-blue-100 text-blue-600 font-semibold px-2.5 py-0.5 rounded">{job.location}</span>
                        <span className="text-[10px] bg-gray-100 border border-gray-200 text-neutral-slate font-semibold px-2.5 py-0.5 rounded">{job.department}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => onOpenJob(job.title)}
                      className="bg-orange-cta hover:bg-orange-cta-hover text-white text-xs font-semibold py-2 px-4 rounded-md transition-smooth cursor-pointer active:scale-98"
                    >
                      Apply Now &rarr;
                    </button>
                  </div>

                  <p className="text-xs text-neutral-slate font-light leading-relaxed">{job.description}</p>
                  
                  <div className="pt-2">
                    <div className="text-xs font-semibold text-primary-navy mb-1.5">Requirements:</div>
                    <ul className="text-xs text-gray-700 font-light space-y-1 pl-4 list-decimal">
                      {job.requirements.map((req, i) => (
                        <li key={i}>{req}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}

              <div className="bg-orange-50/20 border border-dashed border-orange-cta/40 p-8 rounded-2xl text-center space-y-4">
                <div className="text-4xl">📬</div>
                <h4 className="font-serif font-bold text-lg text-primary-navy">Don&apos;t see a perfect fit?</h4>
                <p className="text-xs text-neutral-slate font-light leading-relaxed max-w-sm mx-auto">
                  We are always looking for ambitious CAs, tech-savvy advocates, and performance-based marketing leads. Email your CV to:
                </p>
                <div className="text-xs font-bold text-primary-navy">
                  <a href="mailto:careers@iprosolutions.co.in" className="hover:underline">careers@iprosolutions.co.in</a>
                </div>
              </div>
            </div>
          </section>
        </div>
      )}

      {/* ============================================================
           UTILITY SUBPAGE: CONSULTATION
         ============================================================ */}
      {subPage === 'consultation' && (
        <div>
          <section className="bg-gray-50/50 border-b border-border-slate py-12 select-none">
            <div className="max-w-4xl mx-auto px-4 text-center">
              <div className="page-tag">Immediate support</div>
              <h1 className="font-serif font-bold text-3xl sm:text-4.5xl text-primary-navy leading-tight mt-2 mb-3">
                Book a Free 15-Min Strategy Session
              </h1>
              <p className="text-neutral-slate text-sm font-light max-w-sm mx-auto">
                No legal billing, no obligation. We map out your trademark phonetic conflicts and Nice classes.
              </p>
            </div>
          </section>

          <section className="py-16 bg-white">
            <div className="max-w-6xl mx-auto px-4 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Inf Blocks */}
              <div className="lg:col-span-7 space-y-6">
                <p className="text-neutral-slate text-xs sm:text-sm font-light leading-relaxed">
                  During our brief call, a registered legal advocate will review your proposed trademark name phonetically against registered database classes to isolate objections risks beforehand.
                </p>

                <div className="space-y-3.5 select-none">
                  <div className="flex gap-4 p-4 border border-border-slate rounded-xl">
                    <span className="text-3xl">📞</span>
                    <div>
                      <h4 className="font-bold text-sm text-primary-navy">Phonetic Registry Call</h4>
                      <p className="text-xs text-neutral-slate font-light mt-0.5">Quick 15-minute phone consult auditing brand similarity and trademark viability.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 border border-border-slate rounded-xl">
                    <span className="text-3xl">💬</span>
                    <div>
                      <h4 className="font-bold text-sm text-primary-navy">WhatsApp Support Direct</h4>
                      <p className="text-xs text-neutral-slate font-light mt-0.5">Scans, report sheets, and application receipts sent directly on the spot via chat.</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 border border-border-slate rounded-xl">
                    <span className="text-3xl">🏛️</span>
                    <div>
                      <h4 className="font-bold text-sm text-primary-navy">Mumbai office visit</h4>
                      <p className="text-xs text-neutral-slate font-light mt-0.5">Visit us by appointment at Mazgaon, Mumbai. Central Station link convenience.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Form card */}
              <div className="lg:col-span-5 bg-white border border-border-slate p-6 rounded-2xl shadow-sm">
                <h4 className="font-serif font-bold text-lg text-primary-navy mb-4">Select Call Time</h4>

                {!cSubmitted ? (
                  <form onSubmit={handleConsultSubmit} className="space-y-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate mb-1">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={cName}
                        onChange={(e) => setCName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2 text-sm text-gray-800 transition-smooth"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate mb-1">Mobile *</label>
                      <input
                        type="tel"
                        required
                        value={cMobile}
                        onChange={(e) => setCMobile(e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2 text-sm text-gray-800 transition-smooth"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate mb-1">Email</label>
                      <input
                        type="email"
                        value={cEmail}
                        onChange={(e) => setCEmail(e.target.value)}
                        placeholder="name@email.com"
                        className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2 text-sm text-gray-800 transition-smooth"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate mb-1">Service</label>
                        <select
                          value={cService}
                          onChange={(e) => setCService(e.target.value)}
                          className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-2 py-2 text-sm text-gray-800 transition-smooth"
                        >
                          <option>Trademark Registration</option>
                          <option>Copyright Registration</option>
                          <option>Patent Services</option>
                          <option>AccellX Growth Services</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate mb-1">Pref. Call Time</label>
                        <select
                          value={cTime}
                          onChange={(e) => setCTime(e.target.value)}
                          className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-2 py-2 text-sm text-gray-800 transition-smooth"
                        >
                          <option>Any time — call ASAP</option>
                          <option>Morning (9am–12pm)</option>
                          <option>Afternoon (12pm–3pm)</option>
                          <option>Evening (3pm–6pm)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate mb-1">Note (optional)</label>
                      <textarea
                        value={cNote}
                        onChange={(e) => setCNote(e.target.value)}
                        placeholder="Any specific questions for the advocate?"
                        rows={2}
                        className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2 text-sm text-gray-800 resize-none transition-smooth leading-normal"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={cPending}
                      className="w-full bg-orange-cta hover:bg-orange-cta-hover text-white text-xs font-semibold py-3 rounded-lg transition-smooth cursor-pointer leading-tight active:scale-98"
                    >
                      {cPending ? 'Scheduling Call...' : 'Book Free Strategy Call &rarr;'}
                    </button>
                  </form>
                ) : (
                  <div className="text-center py-6 animate-in fade-in duration-200">
                    <div className="text-4xl mb-3">✅</div>
                    <h5 className="font-bold text-sm text-emerald-600">Booking Confirmed!</h5>
                    <p className="text-xs text-neutral-slate mt-1 max-w-[200px] mx-auto leading-normal mb-6">We will call you during your selected shift shift.</p>
                    <button
                      onClick={handleConsultReset}
                      className="text-xs text-orange-cta hover:underline font-semibold"
                    >
                      Resubmit booking
                    </button>
                  </div>
                )}
              </div>

            </div>
          </section>
        </div>
      )}

      {/* ============================================================
           UTILITY SUBPAGE: THANK YOU
         ============================================================ */}
      {subPage === 'thankyou' && (
        <section className="py-20 bg-white">
          <div className="max-w-2xl mx-auto px-4 text-center space-y-6">
            <div className="text-6xl animate-fade-in animate-duration-300">🎉</div>
            <h1 className="font-serif font-bold text-3xl sm:text-5.5xl text-primary-navy leading-none">
              Thank You!<br />
              <span className="text-accellx-teal italic font-medium">We&apos;ve Got You covered.</span>
            </h1>
            <p className="text-neutral-slate text-sm font-light max-w-sm mx-auto leading-relaxed">
              Your information is securely registered inside our AWS servers. Here is what happens over the next 120 minutes:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
              <div className="bg-gray-50 border p-4 rounded-xl text-center">
                <div className="w-8 h-8 rounded-full bg-orange-cta text-white font-serif font-bold flex items-center justify-center text-xs mx-auto mb-2">1</div>
                <h4 className="font-bold text-xs text-primary-navy">Advocate audit</h4>
                <p className="text-[10.5px] text-neutral-slate mt-1 font-light leading-snug">Phonetic checks initiated across registry classes.</p>
              </div>
              <div className="bg-gray-50 border p-4 rounded-xl text-center">
                <div className="w-8 h-8 rounded-full bg-orange-cta text-white font-serif font-bold flex items-center justify-center text-xs mx-auto mb-2">2</div>
                <h4 className="font-bold text-xs text-primary-navy">Call confirmation</h4>
                <p className="text-[10.5px] text-neutral-slate mt-1 font-light leading-snug">We call to review details of your design.</p>
              </div>
              <div className="bg-gray-50 border p-4 rounded-xl text-center">
                <div className="w-8 h-8 rounded-full bg-orange-cta text-white font-serif font-bold flex items-center justify-center text-xs mx-auto mb-2">3</div>
                <h4 className="font-bold text-xs text-primary-navy">Receipt generation</h4>
                <p className="text-[10.5px] text-neutral-slate mt-1 font-light leading-snug">Filing processed online. Reciept dispatched.</p>
              </div>
            </div>

            <div className="pt-6 flex justify-center gap-3">
              <a
                href="https://wa.me/919324090425"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-emerald-500 hover:bg-emerald-600 text-white font-semibold text-xs py-3 px-6 rounded-lg shadow"
              >
                💬 Priority WhatsApp Chat
              </a>
              <button
                onClick={onGoHome}
                className="border border-border-slate text-neutral-slate hover:bg-gray-100 font-semibold text-xs py-3 px-6 rounded-lg bg-white"
              >
                &larr; Back to home
              </button>
            </div>
          </div>
        </section>
      )}

    </div>
  );
}
