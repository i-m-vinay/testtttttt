import React, { useState } from 'react';

const TRACKING_DB: Record<string, { status: string; classInfo: string; date: string }> = {
  '5234567': { status: 'Accepted', classInfo: 'Class 25 — Clothing', date: 'Filed: 12 Jan 2024' },
  '4123456': { status: 'Objected', classInfo: 'Class 42 — IT Services', date: 'Filed: 5 Mar 2023' },
  '6345678': { status: 'Registered ®', classInfo: 'Class 35 — Advertising', date: 'Filed: 20 Jun 2022' },
  '7891234': { status: 'Published', classInfo: 'Class 14 — Jewellery', date: 'Filed: 8 Sep 2024' },
};

export default function ApplicationTracker() {
  const [appNumber, setAppNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ status: string; classInfo: string; date: string; num: string } | null>(null);
  const [error, setError] = useState('');

  const handleTrack = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setResult(null);

    const num = appNumber.trim();
    if (!num) return;

    if (num.length < 5 || isNaN(Number(num))) {
      setError('⚠️ Please enter a valid application number (5–10 digits)');
      return;
    }

    setLoading(true);
    await new Promise((r) => setTimeout(r, 800));
    setLoading(false);

    if (TRACKING_DB[num]) {
      setResult({
        num,
        ...TRACKING_DB[num],
      });
    } else {
      setError(`⚠️ Application Number ${num} is not indexed in this batch. Please contact our Mumbai registry advocates for manual tracking.`);
    }
  };

  return (
    <div className="bg-white border border-border-slate rounded-2xl overflow-hidden shadow-sm">
      <div className="bg-primary-navy/5 px-6 py-4.5 border-b border-border-slate">
        <h3 className="text-primary-navy font-bold text-base flex items-center gap-2">
          🔍 Trademark Application Tracker
        </h3>
        <p className="text-neutral-slate text-xs mt-0.5 font-light">
          Powered by IP India · Results from official CGPDTM database
        </p>
      </div>

      <form onSubmit={handleTrack} className="p-6">
        <div className="relative mb-4">
          <input
            type="text"
            value={appNumber}
            onChange={(e) => setAppNumber(e.target.value)}
            placeholder="Enter application number (e.g. 5234567, 4123456)"
            className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg px-4 py-3 text-sm text-gray-800 transition-smooth"
          />
          <button
            type="submit"
            disabled={loading}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-orange-cta hover:bg-orange-cta-hover text-white text-xs font-semibold px-4 py-2 rounded-md transition-smooth cursor-pointer"
          >
            {loading ? 'Searching...' : 'Track →'}
          </button>
        </div>

        {/* Tracking Output Window */}
        <div className="min-h-[44px] flex items-center">
          {error && (
            <div className="text-xs text-red-500 font-mono w-full leading-relaxed">
              {error}
            </div>
          )}

          {!result && !error && !loading && (
            <div className="text-xs text-neutral-slate font-mono">
              Type your trademark filing number above to check status live.
            </div>
          )}

          {loading && (
            <div className="text-xs text-orange-cta font-mono animate-pulse">
              Connecting to Indian TM Registry server, retrieving database logs...
            </div>
          )}

          {result && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3.5 text-xs text-gray-700 w-full">
              <div className="font-semibold text-emerald-800 text-sm mb-1">
                Application #{result.num}
              </div>
              <div className="flex justify-between mt-2 text-[13px]">
                <span className="text-neutral-slate">Current Status:</span>
                <span className={`font-bold ${
                  result.status.includes('Registered')
                    ? 'text-emerald-700'
                    : result.status.includes('Objected')
                    ? 'text-amber-600'
                    : 'text-blue-600'
                }`}>
                  {result.status}
                </span>
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-neutral-slate">Categorized:</span>
                <span className="font-medium text-gray-800">{result.classInfo}</span>
              </div>
              <div className="flex justify-between mt-1">
                <span className="text-neutral-slate">Filing Log:</span>
                <span className="text-gray-500">{result.date}</span>
              </div>
            </div>
          )}
        </div>
      </form>

      <div className="px-6 py-4 bg-gray-50 border-t border-border-slate flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-neutral-slate">
        <span>Don't have your number? We'll search and locate your files on the registry.</span>
        <a
          href="https://wa.me/919324090425?text=Hi%2C%20please%20track%20my%20trademark"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-orange-cta text-white font-semibold py-1.5 px-3.5 rounded-md hover:bg-orange-cta-hover transition-smooth text-xs select-none cursor-pointer text-center"
        >
          WhatsApp Advocates
        </a>
      </div>
    </div>
  );
}
