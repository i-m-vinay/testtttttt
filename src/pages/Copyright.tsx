import React, { useState } from 'react';
import LeadForm from '../components/LeadForm';

interface Props {
  onOpenAudit: () => void;
  onSubmitSuccess: (message: string) => void;
}

export default function Copyright({ onOpenAudit, onSubmitSuccess }: Props) {
  const [activeFaq, setActiveFaq] = useState<number>(0);

  const works = [
    { icon: '💻', title: 'Software & Source Code', desc: 'Code scripts, database maps, SaaS algorithms, app package layers — registered as literary works.' },
    { icon: '📖', title: 'Manuscripts & Literary', desc: 'Manuscript books, novels, training manuals, scientific studies, blog entries, screenplays.' },
    { icon: '🎵', title: 'Musical & Sound Scores', desc: 'Acoustic recordings, background scores, melodies, songs, podcasts, commercial voice recordings.' },
    { icon: '🎨', title: 'Artistic Paintings & Logos', desc: 'Original illustrations, paintings, vector logos, photos, graphic vectors, commercial print designs.' },
    { icon: '🎬', title: 'Cinematograph & Videos', desc: 'Films, documentaries, short clips, commercials, OTT original footage, YouTube channel videos.' },
    { icon: '🌐', title: 'Website Materials', desc: 'Unique website content, graphic layouts, user interface files, proprietary digital assets.' },
  ];

  const benefits = [
    { num: '01', title: 'Prima Facie Proof in Court', desc: 'Your Certificate of Registration acts as legal evidence in civil proceedings, shifting the burden of proof to the copycat infringer.' },
    { num: '02', title: 'Platform DMCA Takedown Shield', desc: 'Instantly file and force platform takedowns on YouTube, Instagram, Facebook, and Web hosts with certified WIPO-recognized receipts.' },
    { num: '03', title: 'Global Recognition in 180+ Countries', desc: 'Since India is a core member of the Berne Convention, your registration is automatically valid in 180+ countries globally.' },
    { num: '04', title: 'Royalty & Assignment Valuation', desc: 'Build a secondary revenue stream by licensing, selling, or leasing your registered copyright safely through certified deeds.' },
  ];

  const processFlow = [
    { day: 'Day 1 — Assessment', title: 'Confidential Material Evaluation', desc: 'Our IP expert assesses the original creative work and classifies it under the correct category of the Copyright Act.' },
    { day: 'Day 1–2 — Preparation', title: 'Drafting Form XIV Statements', desc: 'We compile the Statement of Particulars and prepare Statement of Further Particulars required by the Registrar of Copyrights.' },
    { day: 'Day 3 — Submission', title: 'Official Portal Filing & Diary Receipt', desc: 'We file your application online, securing your official Diary Number (your priority receipt) in 2–3 working days.' },
    { day: '30-Day Mandatory Wait', title: 'Wait Period for Third-Party Objections', desc: 'A statutory 30-day wait period is observed to allow any third party to lodge objections regarding authorship similarity.' },
    { day: '6–12 Months — Grant', title: 'Registry Examination & Sealing', desc: 'The examiner reviews the work. If satisfied, the final Certificate of Copyright is sealed and issued digitally.' },
  ];

  const docsNeeded = [
    { title: 'Digital Copy of the Creative Work' },
    { title: 'PAN Card / Identity proof of the Author' },
    { title: 'Aadhaar Card / Passport scan' },
    { title: 'Certificate of Incorporation (if Company applicant)' },
    { title: 'Udyam Certificate (if claiming MSME benefit)' },
    { title: 'Signed Power of Attorney (we provide template)' },
    { title: 'NOC from Publisher/Employer (if applicable)' },
    { title: 'Deed of Assignment (if applicant differs from author)' },
  ];

  const faqs = [
    { q: "Is copyright registration mandatory in India?", a: "No. Copyright in India arises automatically upon creation of an original work. However, registration is highly recommended because it acts as prima facie proof of ownership in a civil court, which is generally required to file infringement suits and claim damages." },
    { q: "How long does copyright protection last in India?", a: "For literary, dramatic, musical, and artistic works, copyright lasts for the author's lifetime plus 60 years. For cinematograph films, sound recordings, and photographs, the protection is 60 years from the date of first publication." },
    { q: "Can I protect computer software code via copyright?", a: "Yes. Computer software, applications, source code, and compiled compilations are explicitly protected as 'literary works' under Section 2(o) of the Indian Copyright Act, 1957. We regularly handle code registrations for startups." },
    { q: "What is the Berne Convention benefit?", a: "India is a member of the Berne Convention, an international treaty. This means any copyright registered with our Indian Copyright Office is automatically recognized and protected in over 180 member countries worldwide (including the USA, UK, EU, and Australia) without separate local filings." }
  ];

  return (
    <div className="animate-in fade-in duration-200">
      
      {/* Page Header */}
      <section className="bg-gray-50/50 border-b border-border-slate py-12 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="breadcrumb text-xs text-neutral-slate flex items-center gap-2 mb-4">
            <span className="hover:underline cursor-pointer" onClick={() => window.scrollTo(0,0)}>Home</span>
            <span>/</span>
            <span className="text-primary-navy font-semibold">Copyrights</span>
          </div>

          <div className="max-w-3xl">
            <div className="page-tag">© Copyright Registration</div>
            <h1 className="font-serif font-bold text-3xl sm:text-5xl text-primary-navy leading-tight mt-2 mb-4">
              Secure Your Creative Assets &amp; Code
            </h1>
            <p className="text-neutral-slate font-light text-base leading-relaxed">
              Register source codes, literary guides, auditory files, motion films or paintings under the Indian Copyright Act, 1957. Secure global priority under the Berne Convention.
            </p>
          </div>
        </div>
      </section>

      {/* Main Body Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Left Content Area */}
            <div className="lg:col-span-8 space-y-16">
              
              {/* Works section */}
              <div>
                <span className="sec-tag">Protected Mediums</span>
                <h2 className="block-title mt-1 mb-6">Works We <em>Register</em></h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {works.map((w) => (
                    <div key={w.title} className="bg-gray-50/30 border border-border-slate p-5 rounded-2xl transition-smooth hover:border-orange-cta/20">
                      <span className="text-3xl block mb-2 select-none">{w.icon}</span>
                      <h4 className="font-bold text-sm text-primary-navy mb-1">{w.title}</h4>
                      <p className="text-xs text-neutral-slate font-light leading-relaxed">{w.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits Section */}
              <div>
                <span className="sec-tag">Why Register</span>
                <h2 className="block-title mt-1 mb-6">The Power of a <em>Registered Copyright</em></h2>
                <div className="space-y-4">
                  {benefits.map((b) => (
                    <div key={b.num} className="bg-white border border-border-slate p-5 rounded-2xl flex gap-4 items-start transition-smooth hover:translate-x-1">
                      <span className="font-serif font-bold text-xl text-orange-cta leading-none">{b.num}</span>
                      <div>
                        <h4 className="font-bold text-sm text-primary-navy mb-1">{b.title}</h4>
                        <p className="text-xs text-neutral-slate font-light leading-relaxed">{b.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Documents Needed */}
              <div>
                <span className="sec-tag">Legal Checklists</span>
                <h2 className="block-title mt-1 mb-6">Documents <em>Required</em></h2>
                <p className="text-sm text-neutral-slate mb-6 font-light leading-relaxed">
                  We prepare the comprehensive Form XIV registry paperwork. You only need to share scanned copies of the following items:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {docsNeeded.map((doc, idx) => (
                    <div key={idx} className="flex gap-2.5 items-center bg-gray-50/50 border border-border-slate py-3 px-4 rounded-xl">
                      <span className="w-5 h-5 rounded-full bg-orange-50 text-orange-cta flex items-center justify-center font-bold text-xs select-none">✓</span>
                      <span className="text-xs text-gray-700 font-light">{doc.title}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Process timeline */}
              <div>
                <span className="sec-tag">The Timeline</span>
                <h2 className="block-title mt-1 mb-6">The Filing &amp; Sealing <em>Process</em></h2>
                <div className="relative border-l border-orange-cta/20 pl-7 space-y-8 ml-3">
                  {processFlow.map((step, idx) => (
                    <div key={idx} className="relative">
                      <span className="absolute -left-[45px] top-0 w-8 h-8 rounded-full border border-orange-cta bg-white text-orange-cta font-serif font-bold text-xs flex items-center justify-center select-none shadow">
                        {idx + 1}
                      </span>
                      <span className="inline-block bg-orange-50 border border-orange-200 text-orange-600 px-2.5 py-0.5 rounded text-[10px] uppercase font-bold tracking-wider mb-1">
                        {step.day}
                      </span>
                      <h4 className="font-bold text-sm text-primary-navy mb-1">{step.title}</h4>
                      <p className="text-xs text-neutral-slate leading-relaxed font-light">{step.desc}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* FAQs Collapsible Accordion */}
              <div>
                <span className="sec-tag">FAQ list</span>
                <h2 className="block-title mt-1 mb-6">Copyright <em>FAQs</em></h2>
                <div className="border border-border-slate rounded-xl overflow-hidden divide-y divide-border-slate">
                  {faqs.map((f, i) => {
                    const isOpen = activeFaq === i;
                    return (
                      <div key={i} className="bg-white">
                        <button
                          onClick={() => setActiveFaq(isOpen ? -1 : i)}
                          className="w-full text-left py-4 px-5 text-sm font-semibold text-primary-navy hover:text-orange-cta flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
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

            {/* Sidebar Form Right */}
            <div className="lg:col-span-4 lg:sticky lg:top-24">
              <div className="bg-gray-50 border border-border-slate p-4 rounded-xl mb-4 text-xs text-neutral-slate font-light leading-relaxed select-none">
                <div className="font-semibold text-primary-navy mb-1 flex items-center gap-1.5">
                  📁 Official Filing Index:
                </div>
                Diary Number is stamped in <strong>48 business hours</strong>. Lifetime copyright secured.
              </div>
              <LeadForm serviceName="Copyright Registration" onSubmitSuccess={onSubmitSuccess} />
            </div>

          </div>
        </div>
      </section>

      {/* Enforcement & litigation sub-section */}
      <section id="cr-infringement" className="py-20 bg-gray-50/50 border-t border-b border-border-slate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="sec-tag">Litigation Support</span>
            <h2 className="sec-h2 text-3xl font-serif font-bold text-primary-navy mt-1">Copyright Infringement Action</h2>
            <p className="text-neutral-slate text-sm font-light mt-1">Has your code or publication been cloned? We run the enforcement protocol.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white border border-border-slate p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <span className="text-3xl block mb-3">✉</span>
                <h4 className="font-bold text-base text-primary-navy mb-2">legal Cease &amp; Desist</h4>
                <p className="text-neutral-slate text-xs leading-relaxed font-light mb-4">
                  A formal, authoritative warning drafted by our registered legal advocates, demanding immediate takedown of copycat code or materials.
                </p>
              </div>
              <button onClick={onOpenAudit} className="text-xs font-semibold text-orange-cta hover:underline text-left cursor-pointer">
                Issue Notice &rarr;
              </button>
            </div>

            <div className="bg-white border border-border-slate p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <span className="text-3xl block mb-3">🚫</span>
                <h4 className="font-bold text-base text-primary-navy mb-2">UGC &amp; DMCA Takedown</h4>
                <p className="text-neutral-slate text-xs leading-relaxed font-light mb-4">
                  Enforcing platform restrictions on YouTube, Google search, AWS hosts, and Instagram servers to clear leaked source code or graphics.
                </p>
              </div>
              <button onClick={onOpenAudit} className="text-xs font-semibold text-orange-cta hover:underline text-left cursor-pointer">
                File Takedown &rarr;
              </button>
            </div>

            <div className="bg-white border border-border-slate p-6 rounded-2xl flex flex-col justify-between">
              <div>
                <span className="text-3xl block mb-3">⚖️</span>
                <h4 className="font-bold text-base text-primary-navy mb-2">Court Advocacy &amp; Suits</h4>
                <p className="text-neutral-slate text-xs leading-relaxed font-light mb-4">
                  Escalating serious infringement breaches to the civil court of law for injunctions and financial damages, partnered with Admane &amp; Associates.
                </p>
              </div>
              <button onClick={onOpenAudit} className="text-xs font-semibold text-orange-cta hover:underline text-left cursor-pointer">
                Consult Advocate &rarr;
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="bg-white py-16 px-4 text-center">
        <div className="max-w-xl mx-auto space-y-4">
          <span className="sec-tag justify-center">Protect Your Intellectual Property</span>
          <h2 className="text-3xl font-serif font-bold text-primary-navy leading-tight">
            Stop Copycats In Their Tracks
          </h2>
          <p className="text-neutral-slate text-xs font-light max-w-sm mx-auto leading-relaxed">
            Get an official Copyright Diary Registration Number in 48 hours. Secure priority ownership across 180+ member countries.
          </p>
          <div className="pt-2">
            <button
              onClick={onOpenAudit}
              className="bg-orange-cta hover:bg-orange-cta-hover text-white text-xs font-semibold py-3.5 px-8 rounded-lg shadow-md transition-smooth cursor-pointer"
            >
              Consult Copyright Partner &rarr;
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}
