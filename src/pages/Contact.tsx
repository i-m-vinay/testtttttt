import React, { useState } from 'react';
import ApplicationTracker from '../components/ApplicationTracker';

interface Props {
  onOpenAudit: () => void;
  onSubmitSuccess: (message: string) => void;
}

export default function Contact({ onOpenAudit, onSubmitSuccess }: Props) {
  const [activeFaq, setActiveFaq] = useState<number>(0);
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('General Consultation');
  const [message, setMessage] = useState('');
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !mobile) return;
    setPending(true);
    await new Promise((r) => setTimeout(r, 1200));
    setPending(false);
    setSuccess(true);
    onSubmitSuccess('✅ Message Received! We will get back to you within 2 hours.');
  };

  const handleReset = () => {
    setName('');
    setMobile('');
    setEmail('');
    setMessage('');
    setSuccess(false);
  };

  const hours = [
    { day: 'Monday', time: '9:00 AM – 6:00 PM' },
    { day: 'Tuesday', time: '9:00 AM – 6:00 PM' },
    { day: 'Wednesday', time: '9:00 AM – 6:00 PM' },
    { day: 'Thursday', time: '9:00 AM – 6:00 PM' },
    { day: 'Friday', time: '9:00 AM – 6:00 PM' },
    { day: 'Saturday', time: 'Closed', closed: true },
    { day: 'Sunday', time: 'Closed', closed: true },
  ];

  const faqs = [
    { q: "How quickly do you respond?", a: "We respond to all form inquiries within 2 hours on business days (Mon–Fri, 9am–6pm IST). For immediate assistance, WhatsApp us directly — we typically respond in under 15 minutes." },
    { q: "Do I need to visit your physical Mumbai office?", a: "No, 100% of our operations are completed digitally. Scanned copies can be submitted online. There is no need to visit our offices physically." },
    { q: "Is the initial consultation completely free?", a: "Yes, our audit and first strategic recommendations are completely free. You only pay standard government stamp duties and service packages once you decide to file." },
  ];

  return (
    <div className="animate-in fade-in duration-200">
      
      {/* Header */}
      <section className="bg-gray-50/50 border-b border-border-slate py-12 select-none">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="breadcrumb text-xs text-neutral-slate flex items-center gap-2 mb-4">
            <span className="hover:underline cursor-pointer" onClick={() => window.scrollTo(0,0)}>Home</span>
            <span>/</span>
            <span className="text-primary-navy font-semibold">Contact</span>
          </div>

          <div className="max-w-3xl">
            <div className="page-tag">Get In Touch</div>
            <h1 className="font-serif font-bold text-3xl sm:text-5xl text-primary-navy leading-tight mt-2 mb-4">
              We&apos;re Here to Help You
            </h1>
            <p className="text-neutral-slate font-light text-base leading-relaxed">
              Have an trademark question or need an urgent filing update? Book a free consultation or chat with our team.
            </p>
          </div>
        </div>
      </section>

      {/* Main Grid */}
      <section id="contact-main" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            {/* Form Left */}
            <div className="lg:col-span-8 bg-white border border-border-slate p-6 sm:p-8 rounded-2xl shadow-sm">
              <h3 className="font-serif font-bold text-2xl text-primary-navy mb-1.5 text-center sm:text-left">Send Us a Message</h3>
              <p className="text-neutral-slate text-xs sm:text-sm font-light leading-relaxed mb-8 text-center sm:text-left">
                We prepare phonetic reports and outline your classes before any payment. Fill in your details.
              </p>

              {!success ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate mb-1.5">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your full name"
                        className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2.5 text-sm text-gray-800 transition-smooth"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate mb-1.5">Mobile Number *</label>
                      <input
                        type="tel"
                        required
                        value={mobile}
                        onChange={(e) => setMobile(e.target.value)}
                        placeholder="+91 XXXXX XXXXX"
                        className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2.5 text-sm text-gray-800 transition-smooth"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate mb-1.5">Email Address</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@email.com"
                      className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2.5 text-sm text-gray-800 transition-smooth"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate mb-1.5">Selected Specialty</label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-3 py-2.5 text-sm text-gray-800 transition-smooth cursor-pointer"
                    >
                      <option>Trademark Registration</option>
                      <option>Copyright Registration</option>
                      <option>Patent Services</option>
                      <option>Global IP Madrid</option>
                      <option>Company Incorporation India</option>
                      <option>AccellX Growth Services</option>
                      <option>General Consultation</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate mb-1.5">Consultation Note</label>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Brief details about your brand or question..."
                      rows={5}
                      className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2.5 text-sm text-gray-800 transition-smooth resize-none leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={pending}
                    className="w-full bg-orange-cta hover:bg-orange-cta-hover text-white font-semibold py-3.5 rounded-lg text-sm transition-smooth cursor-pointer active:scale-98 shadow-md"
                  >
                    {pending ? 'Sending Message...' : 'Send Message — Get Free Consultation →'}
                  </button>

                  <div className="text-center text-[11px] text-neutral-slate font-light mt-3">
                    🔒 Protected under advocate confidentiality rules. No spam.
                  </div>
                </form>
              ) : (
                <div className="text-center py-10 animate-in fade-in zoom-in-95 duration-200">
                  <div className="text-5xl mb-4">✅</div>
                  <h4 className="font-serif font-bold text-xl text-primary-navy">Message Received!</h4>
                  <p className="text-sm text-neutral-slate max-w-sm mx-auto leading-relaxed mt-2 mb-6">
                    Our advisors have received your query. We will contact you within 2 working hours.
                  </p>
                  <button
                    onClick={handleReset}
                    className="text-xs font-semibold hover:underline text-orange-cta focus:outline-none cursor-pointer"
                  >
                    Send another message
                  </button>
                </div>
              )}
            </div>

            {/* Sidebar Right */}
            <div className="lg:col-span-4 contact-sidebar">
              
              <div className="cinfo-card bg-gray-50/50 border border-border-slate p-6 rounded-2xl">
                <h4 className="font-bold text-sm text-primary-navy uppercase tracking-wider mb-5">Support details</h4>
                <div className="space-y-5 text-xs text-gray-700 font-light">
                  <div className="flex gap-3">
                    <span className="text-lg">📍</span>
                    <div>
                      <div className="font-bold text-primary-navy mb-0.5">Office Address</div>
                      <div>102, Ahmed Manor, Mazgaon,<br />Mumbai - 400010, Maharashtra</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-lg">📞</span>
                    <div>
                      <div className="font-bold text-primary-navy mb-0.5">phone</div>
                      <div><a href="tel:+919324090425" className="hover:underline font-normal text-primary-navy">+91 93240 90425</a></div>
                      <div className="text-[10px] text-neutral-slate mt-0.5">Mon–Fri, 9am–6pm IST</div>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-lg">✉</span>
                    <div>
                      <div className="font-bold text-primary-navy mb-0.5">Email</div>
                      <div><a href="mailto:help@iprosolutions.co.in" className="hover:underline font-normal text-primary-navy">help@iprosolutions.co.in</a></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="wa-card bg-emerald-500/5 border border-emerald-300/30 p-6 rounded-2xl text-center">
                <div className="text-3xl mb-2">💬</div>
                <h4 className="font-bold text-sm text-emerald-800">Support Chat</h4>
                <p className="text-[11.5px] text-neutral-slate mt-1 mb-4 leading-relaxed font-light">We respond in under 15 minutes during standard office business hours.</p>
                <a
                  href="https://wa.me/919324090425"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block bg-emerald-500 text-white font-semibold py-2.5 rounded-lg text-xs hover:bg-emerald-600 transition-smooth text-center cursor-pointer shadow"
                >
                  Open WhatsApp Chat
                </a>
              </div>

              <div className="hours-card bg-white border border-border-slate p-6 rounded-2xl">
                <h4 className="font-bold text-xs text-primary-navy uppercase tracking-wider mb-4 flex items-center gap-2">
                  <span className="hours-dot" />
                  Business Hours
                </h4>
                <div className="space-y-2 text-xs">
                  {hours.map((h) => (
                    <div key={h.day} className="flex justify-between items-center">
                      <span className="text-neutral-slate font-light">{h.day}</span>
                      <span className={h.closed ? 'text-neutral-slate font-light' : 'text-gray-800 font-medium'}>{h.time}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        </div>
      </section>

      {/* TRACK APPLICATION SECTION (uses dedicated component) */}
      <section id="track" className="py-20 bg-gray-50/50 border-t border-b border-border-slate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="sec-tag">Registry monitoring</span>
            <h2 className="sec-h2 text-3xl font-serif font-bold text-primary-navy mt-1">Check Application Status</h2>
            <p className="text-neutral-slate text-sm font-light mt-1">If you have filed with us or another partner, enter your application index below.</p>
          </div>
          <div className="max-w-2xl mx-auto">
            <ApplicationTracker />
          </div>
        </div>
      </section>

      {/* Contact FAQ */}
      <section id="contact-faq" className="py-20 bg-white">
        <div className="cfaq-inner container">
          <div className="text-center max-w-2xl mx-auto mb-12 select-none">
            <span className="sec-tag">Common Queries</span>
            <h2 className="sec-h2 text-3xl font-serif font-bold text-primary-navy mt-1">Before You Contact Us</h2>
          </div>
          <div className="border border-border-slate rounded-xl overflow-hidden divide-y divide-border-slate max-w-3xl mx-auto shadow-sm">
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
                    <div className="px-5 pb-5 text-xs text-neutral-slate leading-relaxed font-light anim animate-fade-in animate-duration-150">
                      {f.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Office Section mapped with directions card */}
      <section id="office" className="py-20 bg-gray-50/50 border-t border-border-slate">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <span className="sec-tag">Mumbai HQ</span>
              <h2 className="text-3xl font-serif font-bold text-primary-navy">Our Strategic Office</h2>
              <p className="text-neutral-slate text-sm font-light leading-relaxed font-sans">
                Our main consulting office is located at Mazgaon, Mumbai. While we process 100% of registrations and ad audits remotely, clients are welcome to schedule visual consultations.
              </p>
              
              <div className="space-y-3 font-light text-xs text-gray-700">
                <div className="bg-white border p-4 rounded-xl flex gap-3">
                  <span>🚇</span>
                  <div>
                    <strong>Nearest Rail Station:</strong> Byculla Central Line railway station is a short 10-minute walk.
                  </div>
                </div>
                <div className="bg-white border p-4 rounded-xl flex gap-3">
                  <span>🚗</span>
                  <div>
                    <strong>Transit Access:</strong> Easy bridge linkages from Eastern Express Freeway and South Mumbai corridors.
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-border-slate p-8 rounded-2xl text-center shadow-sm flex flex-col justify-center items-center">
              <span className="text-5xl mb-4 select-none">🗺️</span>
              <h3 className="font-serif font-bold text-lg text-primary-navy mb-1">Byculla - Mazgaon Headquarters</h3>
              <p className="text-neutral-slate text-xs font-light max-w-xs leading-relaxed mb-6">
                102, Ahmed Manor, Mazgaon, Mumbai – 400010
              </p>
              <a
                href="https://maps.google.com/?q=Ahmed+Manor+Mazgaon+Mumbai+400010"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-orange-cta hover:bg-orange-cta-hover text-white text-xs font-semibold py-2.5 px-6 rounded-lg shadow-md transition-smooth"
              >
                Directions in Google Maps
              </a>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
