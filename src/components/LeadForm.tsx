import React, { useState } from 'react';

interface Props {
  serviceName: string;
  isPatentForm?: boolean;
  onSubmitSuccess: (message: string) => void;
}

export default function LeadForm({ serviceName, isPatentForm = false, onSubmitSuccess }: Props) {
  const [name, setName] = useState('');
  const [mobile, setMobile] = useState('');
  const [message, setMessage] = useState('');
  const [selectedService, setSelectedService] = useState(serviceName);
  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !mobile) return;

    setPending(true);
    await new Promise((r) => setTimeout(r, 1100));
    setPending(false);
    setSubmitted(true);
    onSubmitSuccess('✅ Consultation Booked! We will call you within 2 hours.');
  };

  const handleReset = () => {
    setName('');
    setMobile('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <div className="bg-white border border-border-slate rounded-2xl p-6 sm:p-7 shadow-sm">
      <h3 className="font-serif font-bold text-xl text-primary-navy mb-1 leading-snug">
        {isPatentForm ? 'Free Patent Consultation' : 'Free Brand Consultation'}
      </h3>
      <p className="text-neutral-slate text-[12.5px] leading-relaxed mb-5 font-light">
        {isPatentForm
          ? "Describe your invention confidentially — our IP advocates will assess copyright & patentabilty for you free."
          : "Get a phonetic registry search, class recommendation, and transparent quote from our advocates — 100% free."}
      </p>

      {!submitted ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-[11px] font-semibold text-neutral-slate uppercase tracking-wider mb-1">Full Name *</label>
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
            <label className="block text-[11px] font-semibold text-neutral-slate uppercase tracking-wider mb-1">Mobile Number *</label>
            <input
              type="tel"
              required
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="+91 XXXXX XXXXX"
              className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2.5 text-sm text-gray-800 transition-smooth"
            />
          </div>

          {isPatentForm ? (
            <div>
              <label className="block text-[11px] font-semibold text-neutral-slate uppercase tracking-wider mb-1">Brief Invention Description</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your invention in 2-3 sentences. Highly confidential."
                rows={3}
                className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2.5 text-sm text-gray-800 transition-smooth resize-none leading-relaxed"
              />
            </div>
          ) : (
            <div>
              <label className="block text-[11px] font-semibold text-neutral-slate uppercase tracking-wider mb-1">Your Message (optional)</label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="What can we help you with?"
                rows={3}
                className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-2.5 text-sm text-gray-800 transition-smooth resize-none leading-relaxed"
              />
            </div>
          )}

          <div>
            <label className="block text-[11px] font-semibold text-neutral-slate uppercase tracking-wider mb-1">Selected Service</label>
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-3 py-2.5 text-sm text-gray-800 transition-smooth"
            >
              <option>Trademark Registration</option>
              <option>Copyright Registration</option>
              <option>Patent Services</option>
              <option>Global IP / Madrid Protocol</option>
              <option>Business Setup India</option>
              <option>AccellX Growth Platfrom</option>
              <option>General Consultation</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={pending}
            className="w-full bg-orange-cta hover:bg-orange-cta-hover text-white text-sm font-semibold py-3 rounded-lg transition-smooth cursor-pointer active:scale-98 shadow-md shadow-orange-cta/15"
          >
            {pending ? 'Submitting...' : 'Get Free Assessment →'}
          </button>

          <div className="text-center text-[10.5px] text-neutral-slate font-light mt-2.5">
            🔒 Fully Confidential. No spam. We respond in 2 hours!
          </div>
        </form>
      ) : (
        <div className="text-center py-6 animate-in fade-in zoom-in-95 duration-200">
          <div className="text-4xl mb-3">✅</div>
          <h4 className="font-bold text-base text-emerald-600 mb-1">Request Received!</h4>
          <p className="text-xs text-neutral-slate max-w-xs mx-auto leading-relaxed mb-6">
            Thank you. An IP lawyer is reviewing your request. We will contact you within 2 working hours.
          </p>
          <button
            onClick={handleReset}
            className="text-xs font-semibold hover:underline text-orange-cta focus:outline-none cursor-pointer"
          >
            Submit another query
          </button>
        </div>
      )}
    </div>
  );
}
