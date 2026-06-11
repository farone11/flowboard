import { TrendingUp, TrendingDown, ArrowRight, AlertCircle, Zap, Shield } from 'lucide-react';
import StatCard from '../components/StatCard';
import MiniChart from '../components/MiniChart';
import { macroIndicators, scenarioTables, tradeIdeas, priceHistory } from '../data/marketData';

const closePrices = priceHistory.map((d) => d.close);
const highPrices = priceHistory.map((d) => d.high);

const bullishCount = macroIndicators.filter((m) => m.signal === 'bullish').length;
const bearishCount = macroIndicators.filter((m) => m.signal === 'bearish').length;
const neutralCount = macroIndicators.filter((m) => m.signal === 'neutral').length;

/**
 * Main dashboard overview page.
 */
export default function Dashboard() {
  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      {/* Hero Metric Strip */}
      <div className="gradient-gold-border rounded-xl p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[11px] text-gray-500 uppercase tracking-widest mb-1">XAU/USD Spot · COMEX Jun-11 2026</p>
            <div className="flex items-end gap-3">
              <span className="font-mono text-4xl font-bold text-white">$3,324.50</span>
              <div className="flex items-center gap-1 text-green-400 text-sm font-mono mb-1">
                <TrendingUp size={14} />
                <span>+$18.40</span>
                <span className="text-green-500/70">(+0.56%)</span>
              </div>
            </div>
            <p className="text-[11px] text-gray-500 mt-1">
              Intraday range: <span className="text-white font-mono">$3,302.10</span> – <span className="text-white font-mono">$3,347.80</span>
            </p>
          </div>
          <div className="text-right">
            <div className="mb-2">
              <MiniChart data={closePrices} color="#d4941a" height={52} />
            </div>
            <p className="text-[10px] text-gray-600 font-mono">9-day close · Jun 1–11</p>
          </div>
        </div>

        {/* Signal bar */}
        <div className="mt-4 flex gap-2">
          <div className="flex-1 h-1.5 rounded-full bg-green-400/30 overflow-hidden">
            <div className="h-full bg-green-400 rounded-full" style={{ width: `${(bullishCount / macroIndicators.length) * 100}%` }} />
          </div>
          <div className="flex gap-4 text-[10px] font-mono">
            <span className="text-green-400">{bullishCount} BULL</span>
            <span className="text-red-400">{bearishCount} BEAR</span>
            <span className="text-gray-500">{neutralCount} NTRL</span>
          </div>
        </div>
        <p className="text-[10px] text-gray-600 mt-1">{bullishCount}/{macroIndicators.length} macro indicators bullish gold</p>
      </div>

      {/* Key metrics grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard
          label="DXY Index"
          value="104.32"
          change="-0.27% vs prev"
          changeType="positive"
          signal="bullish"
        />
        <StatCard
          label="US 10Y Real Yield"
          value="1.82%"
          change="-0.13% MTD"
          changeType="positive"
          signal="bullish"
        />
        <StatCard
          label="COT Net Long"
          value="+187,342"
          change="+22,542 wow"
          changeType="positive"
          signal="bullish"
        />
        <StatCard
          label="GLD Flows (7d)"
          value="+$1.42B"
          change="+$1.04B vs prev"
          changeType="positive"
          signal="bullish"
        />
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Scenario table */}
        <div className="lg:col-span-2 card-dark rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-white">Q3-2026 Scenario Matrix</h3>
              <p className="text-[11px] text-gray-500">Base · Bull · Bear probability-weighted targets</p>
            </div>
            <span className="text-[10px] text-gray-600 font-mono">Updated Jun-11 2026</span>
          </div>
          <div className="divide-y divide-white/5">
            {scenarioTables.map((s, i) => (
              <div key={i} className="px-5 py-4 flex items-start gap-4 hover:bg-white/[0.02] transition-colors">
                <div className="flex-shrink-0">
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center text-lg font-mono font-bold ${
                      s.direction === 'bullish'
                        ? 'bg-green-400/10 text-green-400'
                        : s.direction === 'bearish'
                        ? 'bg-red-400/10 text-red-400'
                        : 'bg-gray-400/10 text-gray-400'
                    }`}
                  >
                    {s.probability}%
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-medium text-white">{s.scenario}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded border ${
                        s.direction === 'bullish'
                          ? 'text-green-400 bg-green-400/10 border-green-400/20'
                          : s.direction === 'bearish'
                          ? 'text-red-400 bg-red-400/10 border-red-400/20'
                          : 'text-gray-400 bg-gray-400/10 border-gray-400/20'
                      }`}
                    >
                      {s.direction.toUpperCase()}
                    </span>
                    <span className="ml-auto font-mono text-sm font-semibold text-gold-400">{s.target}</span>
                  </div>
                  <p className="text-[11px] text-gray-500 leading-relaxed">{s.trigger}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Active trade ideas */}
        <div className="card-dark rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/5">
            <h3 className="text-sm font-semibold text-white">Active Ideas</h3>
            <p className="text-[11px] text-gray-500">Open trade frameworks</p>
          </div>
          <div className="divide-y divide-white/5">
            {tradeIdeas.map((t) => (
              <div key={t.id} className="px-5 py-4 hover:bg-white/[0.02] transition-colors">
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`text-[11px] px-2 py-0.5 rounded font-semibold ${
                      t.direction === 'LONG'
                        ? 'bg-green-400/10 text-green-400 border border-green-400/20'
                        : 'bg-red-400/10 text-red-400 border border-red-400/20'
                    }`}
                  >
                    {t.direction}
                  </span>
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded ${
                      t.status === 'active'
                        ? 'text-gold-400 bg-gold-500/10 border border-gold-500/20'
                        : t.status === 'closed'
                        ? 'text-gray-400 bg-gray-400/10 border border-gray-400/20'
                        : 'text-red-400 bg-red-400/10 border border-red-400/20'
                    }`}
                  >
                    {t.status.toUpperCase()}
                  </span>
                </div>
                <p className="text-[11px] text-gray-300 leading-relaxed mb-2">{t.thesis}</p>
                <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[10px] font-mono">
                  <span className="text-gray-600">Entry</span>
                  <span className="text-white text-right">{t.entry}</span>
                  <span className="text-gray-600">SL</span>
                  <span className="text-red-400 text-right">{t.stopLoss.split(' ')[0]}</span>
                  <span className="text-gray-600">R:R</span>
                  <span className="text-gold-400 text-right">{t.rr}</span>
                </div>
                {t.pnl && (
                  <div className={`mt-2 text-[10px] font-mono ${t.pnl.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>
                    PnL: {t.pnl}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Risk framework banner */}
      <div className="card-dark rounded-xl p-4 border-l-2 border-gold-500">
        <div className="flex gap-3">
          <Shield size={16} className="text-gold-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-xs font-semibold text-gold-400 mb-1">Position Sizing Framework</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-[11px]">
              <div>
                <span className="text-gray-600">Max NAV per idea</span>
                <p className="font-mono text-white mt-0.5">0.5%</p>
              </div>
              <div>
                <span className="text-gray-600">Portfolio heat cap</span>
                <p className="font-mono text-white mt-0.5">2.0%</p>
              </div>
              <div>
                <span className="text-gray-600">Min R:R required</span>
                <p className="font-mono text-gold-400 mt-0.5">1:2.5</p>
              </div>
              <div>
                <span className="text-gray-600">Invalidation rule</span>
                <p className="font-mono text-white mt-0.5">1H close basis</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
