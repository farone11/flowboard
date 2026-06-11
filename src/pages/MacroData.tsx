import { Info, TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { macroIndicators, cotData, etfFlows } from '../data/marketData';
import MiniChart from '../components/MiniChart';

const dxyHistory = [105.82, 105.41, 105.10, 104.88, 104.62, 104.45, 104.32];
const realYieldHistory = [1.95, 1.91, 1.88, 1.86, 1.84, 1.83, 1.82];
const cotNetLongs = cotData.map((d) => d.netLong);
const gldFlows = etfFlows.map((d) => d.gld);

const centralBankData = [
  { country: 'China (PBOC)', holding: '2,262t', qtrChange: '+23t', trend: 'up' },
  { country: 'India (RBI)', holding: '822t', qtrChange: '+9t', trend: 'up' },
  { country: 'Turkey (TCMB)', holding: '570t', qtrChange: '+18t', trend: 'up' },
  { country: 'Russia (CBR)', holding: '2,333t', qtrChange: '0t', trend: 'neutral' },
  { country: 'USA (Fed)', holding: '8,133t', qtrChange: '0t', trend: 'neutral' },
  { country: 'Germany (Buba)', holding: '3,352t', qtrChange: '0t', trend: 'neutral' },
];

const fedWatchData = [
  { meeting: 'Jul-26', cutProb: '18%', holdProb: '82%' },
  { meeting: 'Sep-26', cutProb: '62%', holdProb: '38%' },
  { meeting: 'Nov-26', cutProb: '71%', holdProb: '29%' },
  { meeting: 'Dec-26', cutProb: '84%', holdProb: '16%' },
];

/**
 * Macro data page — DXY, real yields, COT, ETF flows, central bank holdings.
 */
export default function MacroData() {
  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      {/* Macro indicators grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {macroIndicators.map((m, i) => (
          <div key={i} className="card-dark rounded-xl p-4 hover:border-white/10 transition-all">
            <div className="flex items-start justify-between mb-3">
              <div>
                <p className="text-[10px] text-gray-600 uppercase tracking-wider font-medium mb-0.5">{m.label}</p>
                <p className="font-mono text-xl font-semibold text-white">{m.value}</p>
              </div>
              <span
                className={`text-[10px] px-2 py-0.5 rounded border font-medium flex-shrink-0 mt-1 ${
                  m.signal === 'bullish'
                    ? 'text-green-400 bg-green-400/10 border-green-400/20'
                    : m.signal === 'bearish'
                    ? 'text-red-400 bg-red-400/10 border-red-400/20'
                    : 'text-gray-400 bg-gray-400/10 border-gray-400/20'
                }`}
              >
                {m.signal === 'bullish' ? 'BULLISH GOLD' : m.signal === 'bearish' ? 'BEARISH GOLD' : 'NEUTRAL'}
              </span>
            </div>
            <div className="flex items-center gap-3 mb-3">
              <div
                className={`flex items-center gap-1 text-[11px] font-mono ${
                  m.signal === 'bullish' ? 'text-green-400' : m.signal === 'bearish' ? 'text-red-400' : 'text-gray-500'
                }`}
              >
                {m.signal === 'bullish' ? <TrendingUp size={11} /> : m.signal === 'bearish' ? <TrendingDown size={11} /> : <Minus size={11} />}
                {m.change} vs prev
              </div>
              <span className="text-gray-700">·</span>
              <span className="text-[11px] text-gray-600">Prev: <span className="font-mono text-gray-400">{m.prev}</span></span>
            </div>
            <p className="text-[11px] text-gray-500 leading-relaxed">{m.description}</p>
          </div>
        ))}
      </div>

      {/* Three-column: DXY, Real Yield, COT */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="card-dark rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[11px] text-gray-500 uppercase tracking-wider">DXY Trend</p>
            <span className="text-[10px] text-green-400 bg-green-400/10 border border-green-400/20 px-1.5 py-0.5 rounded">GOLD BULLISH</span>
          </div>
          <p className="font-mono text-2xl font-bold text-white mb-0.5">104.32</p>
          <p className="text-[11px] text-green-400 font-mono mb-3">-0.74 from recent high</p>
          <MiniChart data={dxyHistory} color="#ef4444" height={48} />
          <p className="text-[10px] text-gray-600 mt-2">7-day trend ↓ · Target: 103.50 support</p>
        </div>

        <div className="card-dark rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[11px] text-gray-500 uppercase tracking-wider">US 10Y Real Yield</p>
            <span className="text-[10px] text-green-400 bg-green-400/10 border border-green-400/20 px-1.5 py-0.5 rounded">GOLD BULLISH</span>
          </div>
          <p className="font-mono text-2xl font-bold text-white mb-0.5">1.82%</p>
          <p className="text-[11px] text-green-400 font-mono mb-3">-0.13% MTD</p>
          <MiniChart data={realYieldHistory} color="#ef4444" height={48} />
          <p className="text-[10px] text-gray-600 mt-2">Falling real yields = gold tailwind. Key: {'<'}1.50% trigger</p>
        </div>

        <div className="card-dark rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[11px] text-gray-500 uppercase tracking-wider">COT Net Long</p>
            <span className="text-[10px] text-green-400 bg-green-400/10 border border-green-400/20 px-1.5 py-0.5 rounded">MOMENTUM</span>
          </div>
          <p className="font-mono text-2xl font-bold text-white mb-0.5">+187,342</p>
          <p className="text-[11px] text-green-400 font-mono mb-3">+22,542 week-on-week</p>
          <MiniChart data={cotNetLongs} color="#d4941a" height={48} />
          <p className="text-[10px] text-gray-600 mt-2">Crowding risk threshold: +220K contracts</p>
        </div>
      </div>

      {/* ETF flows + Fed Watch */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* ETF flows */}
        <div className="card-dark rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/5">
            <h3 className="text-sm font-semibold text-white">ETF Flows (GLD / IAU)</h3>
            <p className="text-[11px] text-gray-500">WGC data · Daily net inflows $B · Last 5 sessions</p>
          </div>
          <div className="p-5">
            <div className="space-y-2">
              {etfFlows.map((f, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-[11px] font-mono text-gray-500 w-12">{f.date}</span>
                  <div className="flex-1 flex items-center gap-2">
                    <div className="flex-1 h-4 bg-white/5 rounded overflow-hidden relative">
                      <div
                        className={`h-full rounded transition-all ${f.gld >= 0 ? 'bg-green-400/60' : 'bg-red-400/60'}`}
                        style={{ width: `${Math.abs(f.gld) * 40}%`, maxWidth: '100%' }}
                      />
                    </div>
                    <span className={`text-[11px] font-mono w-14 text-right ${f.gld >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                      {f.gld >= 0 ? '+' : ''}{f.gld.toFixed(2)}B
                    </span>
                  </div>
                  <div className="flex items-center gap-2 w-24">
                    <div className="flex-1 h-4 bg-white/5 rounded overflow-hidden">
                      <div
                        className={`h-full rounded ${f.iau >= 0 ? 'bg-blue-400/60' : 'bg-red-400/60'}`}
                        style={{ width: `${Math.abs(f.iau) * 200}%`, maxWidth: '100%' }}
                      />
                    </div>
                    <span className={`text-[11px] font-mono w-12 text-right ${f.iau >= 0 ? 'text-blue-400' : 'text-red-400'}`}>
                      {f.iau >= 0 ? '+' : ''}{f.iau.toFixed(2)}B
                    </span>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex gap-4 mt-3 pt-3 border-t border-white/5">
              <div className="flex items-center gap-1.5 text-[10px] text-gray-500">
                <div className="w-2 h-2 rounded-sm bg-green-400/60" /> GLD (SPDR)
              </div>
              <div className="flex items-center gap-1.5 text-[10px] text-gray-500">
                <div className="w-2 h-2 rounded-sm bg-blue-400/60" /> IAU (iShares)
              </div>
            </div>
          </div>
        </div>

        {/* Fed Watch probabilities */}
        <div className="card-dark rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/5">
            <h3 className="text-sm font-semibold text-white">CME FedWatch · Cut Probabilities</h3>
            <p className="text-[11px] text-gray-500">Implied from Fed Funds futures. Rate cut = gold bullish catalyst.</p>
          </div>
          <div className="divide-y divide-white/5">
            {fedWatchData.map((f, i) => (
              <div key={i} className="px-5 py-3.5 flex items-center gap-4">
                <span className="text-[11px] font-mono text-gray-300 w-14">{f.meeting}</span>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-400 rounded-full"
                        style={{ width: f.cutProb }}
                      />
                    </div>
                    <span className="text-[11px] font-mono text-green-400 w-10 text-right">{f.cutProb}</span>
                    <span className="text-[10px] text-gray-600">cut</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gray-600 rounded-full"
                        style={{ width: f.holdProb }}
                      />
                    </div>
                    <span className="text-[11px] font-mono text-gray-500 w-10 text-right">{f.holdProb}</span>
                    <span className="text-[10px] text-gray-600">hold</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Central bank holdings */}
      <div className="card-dark rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-white/5">
          <h3 className="text-sm font-semibold text-white">Central Bank Gold Reserves</h3>
          <p className="text-[11px] text-gray-500">WGC Q1-2026. Net buyers = structural demand floor for gold.</p>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-[12px]">
            <thead>
              <tr className="border-b border-white/5">
                <th className="text-left text-[10px] text-gray-600 uppercase tracking-wider px-5 py-3 font-medium">Central Bank</th>
                <th className="text-right text-[10px] text-gray-600 uppercase tracking-wider px-5 py-3 font-medium">Holding</th>
                <th className="text-right text-[10px] text-gray-600 uppercase tracking-wider px-5 py-3 font-medium">QoQ Change</th>
                <th className="text-right text-[10px] text-gray-600 uppercase tracking-wider px-5 py-3 font-medium">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {centralBankData.map((cb, i) => (
                <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                  <td className="px-5 py-3 text-gray-200">{cb.country}</td>
                  <td className="px-5 py-3 text-right font-mono text-white">{cb.holding}</td>
                  <td className={`px-5 py-3 text-right font-mono ${cb.trend === 'up' ? 'text-green-400' : 'text-gray-500'}`}>
                    {cb.qtrChange}
                  </td>
                  <td className="px-5 py-3 text-right">
                    {cb.trend === 'up' ? (
                      <span className="text-green-400 text-[10px] px-1.5 py-0.5 rounded bg-green-400/10 border border-green-400/20">BUYING</span>
                    ) : (
                      <span className="text-gray-500 text-[10px] px-1.5 py-0.5 rounded bg-gray-400/10 border border-gray-400/20">STABLE</span>
                    )}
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
