import React, { useState } from 'react';

const CLASS_MAP: Record<string, [string, string]> = {
  clothing: ['Class 25', 'Clothing, footwear, headgear'],
  apparel: ['Class 25', 'Clothing, footwear, headgear'],
  fashion: ['Class 25', 'Clothing, footwear, headgear'],
  software: ['Class 9 & 42', 'Computer software (Cl.9) + IT services (Cl.42)'],
  app: ['Class 9 & 42', 'Mobile/web applications + software services'],
  technology: ['Class 9 & 42', 'Technology products + IT consulting services'],
  saas: ['Class 42', 'Software as a service, technology services'],
  food: ['Class 29, 30, 43', 'Food products (Cl.29/30) + restaurant services (Cl.43)'],
  restaurant: ['Class 43', 'Restaurant, café, food & drink services'],
  cafe: ['Class 43', 'Restaurant, café, food & drink services'],
  beverages: ['Class 32, 33', 'Non-alcoholic (Cl.32) / alcoholic beverages (Cl.33)'],
  trading: ['Class 35', 'Trading, import-export, retail/wholesale services'],
  import: ['Class 35', 'Import-export, wholesale/retail trade services'],
  export: ['Class 35', 'Import-export, wholesale/retail trade services'],
  education: ['Class 41', 'Education, training, coaching services'],
  coaching: ['Class 41', 'Educational/coaching services, training institutes'],
  institute: ['Class 41', 'Educational institutions and training services'],
  finance: ['Class 36', 'Financial services, banking, insurance'],
  insurance: ['Class 36', 'Insurance, financial, monetary services'],
  banking: ['Class 36', 'Banking, financial and monetary services'],
  jewellery: ['Class 14', 'Jewellery, watches, precious metals and stones'],
  jewelry: ['Class 14', 'Jewellery, watches, precious metals'],
  healthcare: ['Class 44', 'Medical, health care, beauty care services'],
  hospital: ['Class 44', 'Healthcare and medical services'],
  pharma: ['Class 5', 'Pharmaceutical, medical and veterinary preparations'],
  medicine: ['Class 5', 'Pharmaceutical preparations and healthcare products'],
  construction: ['Class 37 & 42', 'Construction services (Cl.37) + engineering (Cl.42)'],
  'real estate': ['Class 36 & 37', 'Real estate + construction services'],
  marketing: ['Class 35 & 38', 'Advertising/marketing (Cl.35) + communication (Cl.38)'],
  advertising: ['Class 35', 'Advertising, business management, marketing services'],
  agency: ['Class 35', 'Advertising and business consulting services'],
  cosmetics: ['Class 3', 'Cosmetics, personal care, perfumery'],
  beauty: ['Class 3 & 44', 'Cosmetics (Cl.3) + beauty care services (Cl.44)'],
  ecommerce: ['Class 35', 'Online retail, e-commerce, marketplace services'],
  amazon: ['Class 35', 'Online retail, marketplace services'],
  electronics: ['Class 9', 'Electrical, electronic apparatus and instruments'],
  furniture: ['Class 20', 'Furniture, mirrors, picture frames'],
  toys: ['Class 28', 'Toys, games, sporting articles'],
  sports: ['Class 28 & 41', 'Sports equipment (Cl.28) + sports training (Cl.41)'],
  logistics: ['Class 39', 'Transport, packaging, storage, logistics services'],
  travel: ['Class 39 & 43', 'Travel/transport (Cl.39) + accommodation (Cl.43)'],
  hotel: ['Class 43', 'Hotel, accommodation, food and drink services'],
  legal: ['Class 45', 'Legal services, security services'],
  consulting: ['Class 35 & 42', 'Business consulting (Cl.35) + technical (Cl.42)'],
};

interface Props {
  onOpenAudit: () => void;
}

export default function TrademarkClassPredictor({ onOpenAudit }: Props) {
  const [query, setQuery] = useState('');
  const [activeChip, setActiveChip] = useState('');
  const [result, setResult] = useState<{ classes: string; desc: string } | null>(null);
  const [searched, setSearched] = useState(false);

  const chips = [
    { label: 'Clothing', val: 'Clothing' },
    { label: 'Software / App', val: 'Software / App' },
    { label: 'Food & Beverages', val: 'Food & Beverages' },
    { label: 'Trading / Import-Export', val: 'Trading / Import-Export' },
    { label: 'Education / Coaching', val: 'Education / Coaching' },
    { label: 'Finance / Insurance', val: 'Finance / Insurance' },
    { label: 'Restaurant / Cafe', val: 'Restaurant / Cafe' },
    { label: 'Jewellery', val: 'Jewellery' },
    { label: 'Healthcare & Salons', val: 'Healthcare / Hospital' },
    { label: 'Cosmetics / Beauty', val: 'Cosmetics / Beauty' },
  ];

  const handlePredict = (searchVal: string) => {
    const q = searchVal.toLowerCase().trim();
    if (!q) {
      setResult(null);
      setSearched(false);
      return;
    }

    setSearched(true);
    let foundMatch: [string, string] | null = null;

    for (const [key, val] of Object.entries(CLASS_MAP)) {
      if (q.includes(key)) {
        foundMatch = val;
        break;
      }
    }

    if (foundMatch) {
      setResult({
        classes: foundMatch[0],
        desc: foundMatch[1],
      });
    } else {
      setResult(null);
    }
  };

  const handleChipClick = (label: string, val: string) => {
    setActiveChip(label);
    setQuery(val);
    handlePredict(val);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    if (!val) {
      setResult(null);
      setSearched(false);
      setActiveChip('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handlePredict(query);
  };

  return (
    <div className="bg-white border border-border-slate rounded-2xl overflow-hidden shadow-sm">
      <div className="bg-primary-navy/5 px-6 py-5 border-b border-border-slate">
        <h3 className="text-primary-navy font-bold text-base flex items-center gap-2">
          🎯 Trademark Class Predictor
        </h3>
        <p className="text-neutral-slate text-xs mt-0.5 font-light">
          Powered by all 45 Nice Classification classes · Instant results · Free forever
        </p>
      </div>

      {/* Input Form */}
      <form onSubmit={handleSubmit} className="px-6 pt-5">
        <div className="relative">
          <input
            type="text"
            value={query}
            onChange={handleInputChange}
            placeholder="Type your business activity... (e.g. skin ointments, online apparel)"
            className="w-full bg-gray-50 border border-border-slate focus:border-orange-cta outline-none rounded-lg pl-4 pr-32 py-3 text-sm text-gray-800 transition-smooth"
          />
          <button
            type="submit"
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-orange-cta hover:bg-orange-cta-hover text-white text-xs font-semibold px-4 py-2 rounded-md transition-smooth cursor-pointer"
          >
            Find Class &rarr;
          </button>
        </div>
      </form>

      {/* Chips list */}
      <div className="px-6 py-4 flex flex-wrap gap-2 border-b border-border-slate">
        {chips.map((c) => (
          <button
            key={c.label}
            type="button"
            onClick={() => handleChipClick(c.label, c.val)}
            className={`text-xs px-3 py-1.5 rounded-full border transition-smooth cursor-pointer ${
              activeChip === c.label
                ? 'bg-orange-50 border-orange-cta text-orange-cta font-medium'
                : 'bg-gray-50 border-border-slate text-neutral-slate hover:border-gray-400 hover:text-primary-navy'
            }`}
          >
            {c.label}
          </button>
        ))}
      </div>

      {/* Results Box */}
      <div className="px-6 py-5 min-h-[50px] flex items-center">
        {!searched ? (
          <div className="text-xs text-neutral-slate flex items-center gap-2 font-mono">
            🔍 Enter your activity or click any quick-chip above to calculate your class automatically.
          </div>
        ) : result ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-lg p-3 text-emerald-800 text-xs w-full flex items-center gap-3">
            <span className="text-xl">✅</span>
            <div>
              <div className="font-semibold text-sm">Recommended: <span className="underline">{result.classes}</span></div>
              <div className="text-emerald-700/90 mt-0.5">{result.desc}</div>
            </div>
          </div>
        ) : (
          <div className="bg-amber-50 border border-amber-200 text-amber-800 text-xs rounded-lg p-3 w-full flex items-center gap-3">
            <span className="text-lg">⚠️</span>
            <div>
              Could not auto-detect Nice class for &ldquo;<span className="font-semibold">{query}</span>&rdquo;.
              <button
                type="button"
                onClick={onOpenAudit}
                className="text-orange-cta font-medium ml-1 underline hover:text-orange-cta-hover cursor-pointer ml-1"
              >
                Consult our IP advocates free &rarr;
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Footer trigger */}
      <div className="px-6 py-4 bg-gray-50 border-t border-border-slate flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-neutral-slate">
        <span>Found your class? Register with us starting from ₹6,999 — govt fee included.</span>
        <button
          onClick={onOpenAudit}
          className="bg-orange-cta text-white font-semibold py-1.5 px-3.5 rounded-md hover:bg-orange-cta-hover transition-smooth text-xs select-none cursor-pointer text-center"
        >
          Register Now
        </button>
      </div>
    </div>
  );
}
