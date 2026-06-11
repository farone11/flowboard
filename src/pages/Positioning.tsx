import { cotData } from '../data/marketData';
import MiniChart from '../components/MiniChart';

const cotPrices = cotData.map((d) => d.price);
const cotLongs = cotData.map((d) => d.netLong);

const maxLong = Math.max(...cotLongs);
const minLong = Math.min(...cotLongs);
const currentLong = cotLongs[cotLongs.length - 1];
const crowdingPct = ((currentLong - minLong) / (250000 - minLong)) * 100;

const optionsData = [
  { strike: '$3,000', putOI: '24.2K', callOI: '8.4K', netGamma: '-', sentiment: 'floor' },
  { strike: '$3,200', putOI: '18.5K', callOI: '12.1K', netGamma: '-', sentiment: 'support' },
  { strike: '$3,300', putOI: '9.2K', callOI: '15.8K', netGamma: '+', sentiment: 'neutral' },
  { strike: '$3,400', putOI: '5.1K', callOI: '22.4K', netGamma: '+', sentiment: 'resistance' },
  { strike: '$3,500', putOI: '3.4K', callOI: '31.7K', netGamma: '+', sentiment: 'magnet' },
];

/**
 * COMEX positioning, COT breakdown, and options OI page.
 */
export default function Positioning() {
  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      {/* COT headline */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card-dark rounded-xl p-4">
          <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-1">Net Long (Large Specs)</p>
          <p className="font-mono text-2xl font-bold text-white">+187,342</p>
          <div className="mt-2 h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div className="h-full bg-gold-500 rounded-full" style={{ width: `${crowdingPct}%` }} />
          </div>
          <p className="text-[10px] text-gray-600 mt-1">{crowdingPct.toFixed(0)}% toward crowding threshold (+220K)</p>
        </div>
        <div className="card-dark rounded-xl p-4">
          <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-1">Commercials (Hedgers)</p>
          <p className="font-mono text-2xl font-bold text-red-400">-198,450</p>
          <p className="text-[11px] text-gray-500 mt-1">Commercials typically short to hedge production. Extreme positioning = potential reversal signal.</p>
        </div>
        <div className="card-dark rounded-xl p-4">
          <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-1">CME Open Interest</p>
          <p className="font-mono text-2xl font-bold text-white">512,840</p>
          <p className="text-[11px] text-green-400 mt-0.5 font-mono">+14,640 wow</p>
          <p className="text-[11px] text-gray-500 mt-1">OI expansion with rising price = trend confirmation. Watch for OI divergence.</p>
        </div>
      </div>

      {/* COT history chart */}
      <div className="card-dark rounded-xl p-5">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-semibold text-white">COT Net Long History · Large Specs</h3>
            <p className="text-[11px] text-gray-500">CFTC weekly data · Apr–Jun 2026</p>
          </div>
          <div className="text-right">
            <p className="text-[10px] text-gray-600">XAU/USD Price overlay</p>
          </div>
        </div>

        {/* Simple bar chart */}
        <div className="flex items-end gap-2 h-32 mb-3">
          {cotData.map((d, i) => {
            const pct = ((d.netLong - minLong) / (maxLong - minLong)) * 100;
            const isLatest = i === cotData.length - 1;
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <span className="text-[9px] font-mono text-gray-600">{(d.netLong / 1000).toFixed(0)}K</span>
                <div
                  className={`w-full rounded-t transition-all ${isLatest ? 'bg-gold-500' : 'bg-gold-500/30'}`}
                  style={{ height: `${pct}%`, minHeight: '4px' }}
                />
              </div>
            );
          })}
        </div>
        <div className="flex gap-2">
          {cotData.map((d, i) => (
            <div key={i} className="flex-1 text-center text-[9px] font-mono text-gray-600">{d.week}</div>
          ))}
        </div>

        {/* Price line */}
        <div className="mt-4 pt-4 border-t border-white/5">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[11px] text-gray-500">XAUUSD price (same period)</p>
            <MiniChart data={cotPrices} color="#d4941a" height={36} />
          </div>
          <p className="text-[10px] text-gray-600">Correlation: COT net longs ↑ aligns with price trend. Divergence (longs ↑, price ↓) = distribution warning.</p>
        </div>
      </div>

      {/* Options OI */}
      <div className="card-dark rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-white/5">
          <h3 className="text-sm font-semibold text-white">COMEX Options · Open Interest by Strike</h3>
          <p className="text-[11px] text-gray-500">Major strike levels · Jun-2026 expiry. High OI = price magnet / gamma pin zone.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left text-[10px] text-gray-600 uppercase tracking-wider px-5 py-3 font-medium">Strike</th>
                <th className="text-right text-[10px] text-gray-600 uppercase tracking-wider px-5 py-3 font-medium">Put OI</th>
                <th className="text-right text-[10px] text-gray-600 uppercase tracking-wider px-5 py-3 font-medium">Call OI</th>
                <th className="text-right text-[10px] text-gray-600 uppercase tracking-wider px-5 py-3 font-medium">Net Gamma</th>
                <th className="text-right text-[10px] text-gray-600 uppercase tracking-wider px-5 py-3 font-medium">Signal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {optionsData.map((o, i) => (
                <tr
                  key={i}
                  className={`hover:bg-white/[0.02] transition-colors ${o.strike === '$3,300' ? 'bg-gold-500/5' : ''}`}
                >
                  <td className="px-5 py-3 font-mono text-white font-semibold">
                    {o.strike}
                    {o.strike === '$3,300' && (
                      <span className="ml-2 text-[10px] text-gold-400 bg-gold-500/10 border border-gold-500/20 px-1.5 py-0.5 rounded">SPOT</span>
                    )}
                  </td>
                  <td className="px-5 py-3 text-right font-mono text-red-400/80">{o.putOI}</td>
                  <td className="px-5 py-3 text-right font-mono text-green-400/80">{o.callOI}</td>
                  <td className={`px-5 py-3 text-right font-mono font-semibold ${o.netGamma === '+' ? 'text-green-400' : 'text-red-400'}`}>
                    {o.netGamma}
                  </td>
                  <td className="px-5 py-3 text-right">
                    <span className={`text-[10px] px-2 py-0.5 rounded border font-medium ${
                      o.sentiment === 'magnet' || o.sentiment === 'resistance'
                        ? 'text-red-400 bg-red-400/10 border-red-400/20'
                        : o.sentiment === 'support' || o.sentiment === 'floor'
                        ? 'text-green-400 bg-green-400/10 border-green-400/20'
                        : 'text-gray-400 bg-gray-400/10 border-gray-400/20'
                    }`}>
                      {o.sentiment.toUpperCase()}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
