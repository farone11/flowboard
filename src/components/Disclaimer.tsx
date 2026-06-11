import { useState, useEffect } from 'react';
import { AlertTriangle, X } from 'lucide-react';

const STORAGE_KEY = 'mac_disclaimer_accepted';

/**
 * One-time disclaimer modal on first visit.
 * Stored in localStorage so it only shows once.
 */
export default function Disclaimer() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem(STORAGE_KEY);
    if (!accepted) setVisible(true);
  }, []);

  const accept = () => {
    localStorage.setItem(STORAGE_KEY, '1');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" />
      <div className="relative w-full max-w-lg bg-surface-200 rounded-2xl border border-white/10 shadow-2xl overflow-hidden animate-slide-up">
        {/* Gold top bar */}
        <div className="h-1 w-full bg-gradient-to-r from-gold-700 via-gold-400 to-gold-700" />

        <div className="px-6 pt-6 pb-2 flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-yellow-500/10 flex items-center justify-center flex-shrink-0">
            <AlertTriangle size={20} className="text-yellow-400" />
          </div>
          <div>
            <h2 className="text-base font-semibold text-white mb-1">Important Disclaimer</h2>
            <p className="text-[11px] text-gray-500 font-mono uppercase tracking-wider">Market Analysis Cafe · Educational Use Only</p>
          </div>
        </div>

        <div className="px-6 py-4 space-y-3 text-[12px] text-gray-400 leading-relaxed">
          <p>
            <span className="text-white font-medium">Market Analysis Cafe</span> is an{' '}
            <span className="text-gold-400">educational and informational platform</span> designed
            for institutional-style XAUUSD (Gold) market analysis. All content, trade ideas,
            macro frameworks, and data presented herein are strictly for educational purposes.
          </p>
          <p>
            <span className="text-yellow-400 font-medium">Nothing on this platform constitutes financial advice,
            investment advice, trading advice, or any other type of advice.</span> Trade ideas and
            frameworks are analytical models, not recommendations to buy or sell any financial
            instrument.
          </p>
          <p>
            Trading and investing in financial markets involves substantial risk of loss. Past
            performance is not indicative of future results. You should consult a licensed
            financial advisor before making any investment decisions.
          </p>
          <p className="text-gray-600">
            By clicking "I Understand", you acknowledge that you have read, understood, and
            agree to these terms.
          </p>
        </div>

        <div className="px-6 pb-6 flex gap-3">
          <button
            onClick={accept}
            className="flex-1 py-2.5 rounded-xl bg-gold-500 text-black text-sm font-semibold hover:bg-gold-400 transition-colors"
          >
            I Understand
          </button>
        </div>
      </div>
    </div>
  );
}
