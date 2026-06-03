import React, { useState } from 'react';

// ============================================================
// FREE AUDIT MODAL
// ============================================================
interface AuditProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitSuccess: (message: string) => void;
  defaultService?: string;
}

export function AuditModal({ isOpen, onClose, onSubmitSuccess, defaultService }: AuditProps) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [service, setService] = useState(defaultService || 'Trademark Registration — Basic (₹6,999)');
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !mobile) return;
    setPending(true);
    await new Promise((r) => setTimeout(r, 1000));
    setPending(false);
    setSuccess(true);
    onSubmitSuccess('✅ Request Received! We will call you within 2 hours.');
  };

  const handleModalClose = () => {
    setName('');
    setMobile('');
    setSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[2000] bg-primary-navy/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-border-slate w-full max-w-[460px] rounded-2xl p-7 relative shadow-2xl animate-in fade-in-50 zoom-in-95 duration-200">
        <button
          onClick={handleModalClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-800 transition-smooth flex items-center justify-center focus:outline-none cursor-pointer"
        >
          ✕
        </button>

        {!success ? (
          <>
            <h2 className="font-serif font-bold text-2xl text-primary-navy mb-2 leading-tight">Get Your Free Trademark Audit</h2>
            <p className="text-neutral-slate text-[13px] mb-6 leading-relaxed">
              Our registered legal advocates review your brand name availability and recommend the right protection strategy — no cost, no obligations.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate/85 mb-1.5">Full Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  required
                  className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2.5 text-[14px] text-gray-800 transition-smooth"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate/85 mb-1.5">Mobile Number *</label>
                <input
                  type="tel"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="+91 XXXXX XXXXX"
                  required
                  className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2.5 text-[14px] text-gray-800 transition-smooth"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate/85 mb-1.5">Service Interested In</label>
                <select
                  value={service}
                  onChange={(e) => setService(e.target.value)}
                  className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2.5 text-[14px] text-gray-800 transition-smooth"
                >
                  <option>Trademark Registration — Basic (₹6,999)</option>
                  <option>Trademark Registration — Smart (₹12,499)</option>
                  <option>Trademark Registration — End to End (₹14,499)</option>
                  <option>Trademark Objection Reply</option>
                  <option>Trademark Renewal</option>
                  <option>Trademark Search Only</option>
                  <option>Copyright Registration</option>
                  <option>Patent Services</option>
                  <option>Business Setup India</option>
                  <option>AccellX Growth Services</option>
                  <option>General Consultation</option>
                </select>
              </div>

              <button
                type="submit"
                disabled={pending}
                className="w-full bg-orange-cta hover:bg-orange-cta-hover text-white font-semibold py-3 rounded-lg text-[14px] transition-smooth cursor-pointer active:scale-98 shadow-md"
              >
                {pending ? 'Submitting...' : 'Request Free Audit & Consultation →'}
              </button>

              <div className="text-center text-[11.5px] text-neutral-slate mt-2.5">
                ✓ We will call you within 2 hours! 🔒 Confidential. No spam.
              </div>
            </form>
          </>
        ) : (
          <div className="text-center py-6">
            <div className="text-5xl mb-4">✅</div>
            <h2 className="font-sans font-bold text-xl text-emerald-600 mb-2">Request Received Successfully!</h2>
            <p className="text-gray-600 text-sm max-w-sm mx-auto leading-relaxed mb-6">
              Our registered IP advocates are already checking the registry. We will call you within 2 working hours.
            </p>
            <div className="bg-gray-50 p-4 rounded-xl text-xs text-gray-500">
              For urgent queries, chat with us on WhatsApp at{' '}
              <a
                href="https://wa.me/919324090425?text=Hi%20I%20just%20submitted%20the%20Free%20Audit%20form"
                target="_blank"
                rel="noopener noreferrer"
                className="text-orange-cta hover:underline font-semibold"
              >
                +91 93240 90425
              </a>
              .
            </div>
            <button
              onClick={handleModalClose}
              className="mt-6 border border-border-slate text-neutral-slate hover:bg-gray-100 font-semibold py-2 px-6 rounded-lg text-xs cursor-pointer transition-smooth"
            >
              Close Window
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// OFFERS MODAL
// ============================================================
interface OffersProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitSuccess: (message: string) => void;
}

export function OffersModal({ isOpen, onClose, onSubmitSuccess }: OffersProps) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [service, setService] = useState('Trademark + FREE Website Bundle');
  const [pending, setPending] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !mobile) return;
    setPending(true);
    await new Promise((r) => setTimeout(r, 1100));
    setPending(false);
    onSubmitSuccess('🎁 Offer claimed successfully! We will call you in 2 hours.');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[2000] bg-primary-navy/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-border-slate w-full max-w-[500px] rounded-2xl p-7 relative shadow-2xl animate-in fade-in-50 zoom-in-95 duration-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-800 transition-smooth flex items-center justify-center focus:outline-none cursor-pointer"
        >
          ✕
        </button>

        <h2 className="font-serif font-bold text-2.5xl text-primary-navy mb-1 text-center">🎁 Limited Time Offers</h2>
        <p className="text-neutral-slate text-[13px] mb-5 text-center leading-relaxed">
          Scale your business legally and digitally under our brand bundle.
        </p>

        {/* Highlight Offer mini-grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 select-none">
          <div className="bg-orange-50/50 border border-orange-200/50 p-3.5 rounded-xl text-center">
            <div className="text-2xl mb-1">🌐</div>
            <div className="font-bold text-[13px] text-primary-navy">FREE Static Website</div>
            <div className="text-[11px] text-neutral-slate">worth ₹10,000 · With any Trademark</div>
          </div>
          <div className="bg-emerald-50/50 border border-emerald-200/50 p-3.5 rounded-xl text-center">
            <div className="text-2xl mb-1">🔎</div>
            <div className="font-bold text-[13px] text-primary-navy">FREE Availability Search</div>
            <div className="text-[11px] text-neutral-slate">phoned phonetic audit by registry advocates</div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate/85 mb-1.5">Full Name *</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              required
              className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2.5 text-[14px] text-gray-800 transition-smooth"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate/85 mb-1.5">Mobile Number *</label>
            <input
              type="tel"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="+91 XXXXX XXXXX"
              required
              className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2.5 text-[14px] text-gray-800 transition-smooth"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate/85 mb-1.5">Select Offer Bundle</label>
            <select
              value={service}
              onChange={(e) => setService(e.target.value)}
              className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2.5 text-[14px] text-gray-800 transition-smooth"
            >
              <option>Trademark + FREE Website Bundle</option>
              <option>Trademark Registration only — ₹6,999</option>
              <option>Free Trademark Availability Audit</option>
              <option>Copyright Registration — Freelancer Package</option>
              <option>Patent Prior Art Search — Startup Tech</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={pending}
            className="w-full bg-orange-cta hover:bg-orange-cta-hover text-white font-semibold py-3 rounded-lg text-[14px] transition-smooth cursor-pointer active:scale-98 shadow-md"
          >
            {pending ? 'Claiming...' : '🎁 Claim My Free Offers & Consultation →'}
          </button>

          <p className="text-center text-[11px] text-neutral-slate">
            🔒 Safe &amp; Secure. Offers valid for new clients. No marketing spam.
          </p>
        </form>
      </div>
    </div>
  );
}

// ============================================================
// JOB APPLICATION MODAL
// ============================================================
interface JobProps {
  isOpen: boolean;
  onClose: () => void;
  jobTitle: string;
  onSubmitSuccess: (message: string) => void;
}

export function JobModal({ isOpen, onClose, jobTitle, onSubmitSuccess }: JobProps) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [cvLink, setCvLink] = useState('');
  const [note, setNote] = useState('');
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !mobile || !email) return;
    setPending(true);
    await new Promise((r) => setTimeout(r, 1100));
    setPending(false);
    setSuccess(true);
    onSubmitSuccess('🎉 Application Received! We will respond within 48 hours.');
  };

  const handleModalClose = () => {
    setName('');
    setMobile('');
    setEmail('');
    setCvLink('');
    setNote('');
    setSuccess(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[2000] bg-primary-navy/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white border border-border-slate w-full max-w-[460px] rounded-2xl p-7 relative shadow-2xl animate-in fade-in-50 zoom-in-95 duration-200">
        <button
          onClick={handleModalClose}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-500 hover:text-gray-800 transition-smooth flex items-center justify-center focus:outline-none cursor-pointer"
        >
          ✕
        </button>

        {!success ? (
          <>
            <h2 className="font-serif font-bold text-xl text-primary-navy mb-1 leading-snug">Apply for Position</h2>
            <div className="inline-block bg-orange-50 border border-orange-200 text-orange-600 font-semibold text-xs px-3 py-1 rounded-md mb-5">
              Role: {jobTitle}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate/85 mb-1">Full Name *</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your full name"
                  required
                  className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2 text-[13.5px] text-gray-800 transition-smooth"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate/85 mb-1">Mobile *</label>
                  <input
                    type="tel"
                    value={mobile}
                    onChange={(e) => setMobile(e.target.value)}
                    placeholder="+91 XXXXX XXXXX"
                    required
                    className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2 text-[13.5px] text-gray-800 transition-smooth"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate/85 mb-1">Email *</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@email.com"
                    required
                    className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2 text-[13.5px] text-gray-800 transition-smooth"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate/85 mb-1">LinkedIn / Portfoilo / CV URL</label>
                <input
                  type="url"
                  value={cvLink}
                  onChange={(e) => setCvLink(e.target.value)}
                  placeholder="https://linkedin.com/in/username"
                  className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2 text-[13.5px] text-gray-800 transition-smooth"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-slate/85 mb-1">Why I-Pro Solutions? (optional)</label>
                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Brief pitch about what excites you about this role..."
                  rows={3}
                  className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2 text-[13.5px] text-gray-800 transition-smooth resize-none leading-relaxed"
                />
              </div>

              <button
                type="submit"
                disabled={pending}
                className="w-full bg-orange-cta hover:bg-orange-cta-hover text-white font-semibold py-3 rounded-lg text-[14px] transition-smooth cursor-pointer active:scale-98 shadow-md"
              >
                {pending ? 'Submitting Application...' : 'Submit Application & Notify HR →'}
              </button>

              <div className="text-center text-[10.5px] text-neutral-slate">
                Or email directly with CV: <a href="mailto:careers@iprosolutions.co.in" className="text-orange-cta hover:underline font-semibold">careers@iprosolutions.co.in</a>
              </div>
            </form>
          </>
        ) : (
          <div className="text-center py-6">
            <div className="text-5xl mb-4">🎉</div>
            <h2 className="font-sans font-bold text-xl text-primary-navy mb-2">Application Received!</h2>
            <p className="text-gray-600 text-sm max-w-sm mx-auto leading-relaxed mb-6">
              Thank you for applying. Our talent acquisition team will review your background and reach out within 48 hours is there is alignment.
            </p>
            <button
              onClick={handleModalClose}
              className="border border-border-slate text-neutral-slate hover:bg-gray-100 font-semibold py-2 px-8 rounded-lg text-xs cursor-pointer transition-smooth"
            >
              Close Window
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
