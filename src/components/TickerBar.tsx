import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { tickerData } from '../data/marketData';

/**
 * Horizontal auto-scrolling ticker bar for key market prices.
 */
export default function TickerBar() {
  const doubled = [...tickerData, ...tickerData];

  return (
    <div className="bg-surface-400 border-b border-white/5 h-9 overflow-hidden flex items-center">
      <div className="flex-shrink-0 px-3 h-full flex items-center border-r border-white/5 bg-gold-500/10">
        <span className="text-[10px] font-medium text-gold-400 uppercase tracking-widest whitespace-nowrap">Live</span>
      </div>
      <div className="flex-1 overflow-hidden relative">
        <div className="flex gap-0 animate-ticker whitespace-nowrap">
          {doubled.map((t, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-5 border-r border-white/5 h-9"
            >
              <span className="text-[11px] font-medium text-gray-300">{t.symbol}</span>
              <span className="text-[11px] font-mono text-white">{t.price}</span>
              <span
                className={`text-[10px] font-mono flex items-center gap-0.5 ${
                  t.direction === 'up'
                    ? 'text-green-400'
                    : t.direction === 'down'
                    ? 'text-red-400'
                    : 'text-gray-500'
                }`}
              >
                {t.direction === 'up' ? (
                  <TrendingUp size={10} />
                ) : t.direction === 'down' ? (
                  <TrendingDown size={10} />
                ) : (
                  <Minus size={10} />
                )}
                {t.changePct}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
