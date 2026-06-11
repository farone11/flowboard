import { useState } from 'react';
import { TrendingUp, TrendingDown, Info, ChevronDown, ChevronUp } from 'lucide-react';
import { priceHistory, scenarioTables } from '../data/marketData';
import MiniChart from '../components/MiniChart';

const timeframes = ['1H', '4H', 'Daily', 'Weekly'];

interface LiquidityLevel {
  price: string;
  type: 'resistance' | 'support' | 'poi';
  label: string;
  strength: 'strong' | 'moderate' | 'weak';
  description: string;
}

const liquidityLevels: LiquidityLevel[] = [
  { price: '$3,500', type: 'resistance', label: 'ATH / Distribution Zone', strength: 'strong', description: 'All-time high. Heavy option OI at $3,500 strike. Expect sell-side liquidity sweep then reversal.' },
  { price: '$3,400–3,420', type: 'resistance', label: 'Premium Resistance Cluster', strength: 'strong', description: 'Weekly VWAP + Mar-2026 consolidation high. Prior distribution area with high volume node.' },
  { price: '$3,324', type: 'poi', label: 'Current Spot · POI', strength: 'moderate', description: 'Current price. Intraday range compression — watch for breakout direction confirmation.' },
  { price: '$3,290–3,305', type: 'support', label: 'H4 Demand Block · Entry Zone', strength: 'strong', description: 'Previous high-volume accumulation zone. TI-001 entry zone. Expect institutional bids on retest.' },
  { price: '$3,248', type: 'support', label: 'Swing Low / Invalidation', strength: 'moderate', description: 'TI-001 invalidation level. 1H close below here flips short-term structure bearish.' },
  { price: '$3,220–3,230', type: 'support', label: 'H4 Demand Zone · Secondary', strength: 'moderate', description: 'Weekly pivot + May-2026 gap fill level. Secondary demand pool for long re-entry.' },
];

const structureNotes = [
  { timeframe: 'Monthly', bias: 'Bullish', note: 'Higher highs from Oct-2024. VWAP band support intact. $3,000 pivot held.' },
  { timeframe: 'Weekly', bias: 'Bullish', note: 'Above 20 EMA. Momentum expanding. No divergence on CMF. Watch $3,420 weekly close.' },
  { timeframe: 'Daily', bias: 'Neutral', note: 'Consolidation range $3,290–3,350. Coiling pattern. Breakout direction = key catalyst.' },
  { timeframe: 'H4', bias: 'Neutral', note: 'OB at $3,290. Range compression. Volume declining on H4 = indecision. Watch NY session.' },
  { timeframe: 'H1', bias: 'Bullish', note: 'Higher lows since Jun-09. Minor demand block $3,310. Bulls defending intraday structure.' },
];

const closePrices = priceHistory.map((d) => d.close);

/**
 * Market analysis page with liquidity levels, structure notes, and TradingView embed.
 */
export default function MarketAnalysis() {
  const [activeTimeframe, setActiveTimeframe] = useState('Daily');
  const [expandedLevel, setExpandedLevel] = useState<number | null>(null);

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      {/* TradingView embed */}
      <div className="card-dark rounded-xl overflow-hidden">
        <div className="px-5 py-3 border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h3 className="text-sm font-semibold text-white">XAU/USD · Live Chart</h3>
            <div className="flex gap-1">
              {timeframes.map((tf) => (
                <button
                  key={tf}
                  onClick={() => setActiveTimeframe(tf)}
                  className={`text-[11px] px-2.5 py-1 rounded transition-colors ${
                    activeTimeframe === tf
                      ? 'bg-gold-500/20 text-gold-400 border border-gold-500/30'
                      : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'
                  }`}
                >
                  {tf}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-center gap-2 text-[11px]">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-green-400 font-mono">$3,324.50</span>
            <span className="text-green-400">+0.56%</span>
          </div>
        </div>
        <div className="relative" style={{ paddingBottom: '42%' }}>
          <iframe
            src={`https://www.tradingview.com/widgetembed/?symbol=OANDA%3AXAUUSD&interval=${
              activeTimeframe === 'H1' ? '60' : activeTimeframe === 'H4' ? '240' : activeTimeframe === 'Daily' ? 'D' : 'W'
            }&hidesidetoolbar=0&hidetoptoolbar=0&symboledit=1&saveimage=0&toolbarbg=0f1319&studies=&theme=dark&style=1&timezone=Etc%2FUTC&studies_overrides={}&overrides={}&enabled_features=[]&disabled_features=[]&locale=en&utm_source=market-analysis-cafe`}
            className="absolute inset-0 w-full h-full"
            frameBorder="0"
            allowFullScreen
            title="XAUUSD Chart"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Liquidity levels */}
        <div className="lg:col-span-3 card-dark rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-white/5">
            <h3 className="text-sm font-semibold text-white">Liquidity Map · Key Levels</h3>
            <p className="text-[11px] text-gray-500">POI = Points of Interest · Volume-anchored levels</p>
          </div>
          <div className="divide-y divide-white/5">
            {liquidityLevels.map((level, i) => (
              <div key={i}>
                <button
                  className="w-full px-5 py-3.5 flex items-center gap-4 hover:bg-white/[0.02] transition-colors text-left"
                  onClick={() => setExpandedLevel(expandedLevel === i ? null : i)}
                >
                  <div className="flex-shrink-0 w-24 font-mono text-xs text-white">{level.price}</div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] px-1.5 py-0.5 rounded border flex-shrink-0 ${
                          level.type === 'resistance'
                            ? 'text-red-400 bg-red-400/10 border-red-400/20'
                            : level.type === 'support'
                            ? 'text-green-400 bg-green-400/10 border-green-400/20'
                            : 'text-gold-400 bg-gold-500/10 border-gold-500/20'
                        }`}
                      >
                        {level.type === 'resistance' ? 'RES' : level.type === 'support' ? 'SUP' : 'POI'}
                      </span>
                      <span className="text-xs text-gray-300 truncate">{level.label}</span>
                      <span
                        className={`ml-auto text-[10px] font-mono flex-shrink-0 ${
                          level.strength === 'strong'
                            ? 'text-gold-400'
                            : level.strength === 'moderate'
                            ? 'text-gray-400'
                            : 'text-gray-600'
                        }`}
                      >
                        {level.strength}
                      </span>
                    </div>
                  </div>
                  <span className="text-gray-600 flex-shrink-0">
                    {expandedLevel === i ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
                  </span>
                </button>
                {expandedLevel === i && (
                  <div className="px-5 pb-3.5 bg-white/[0.02]">
                    <p className="text-[11px] text-gray-400 leading-relaxed pl-28">{level.description}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Structure bias */}
        <div className="lg:col-span-2 space-y-4">
          <div className="card-dark rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-white/5">
              <h3 className="text-sm font-semibold text-white">Multi-TF Structure Bias</h3>
            </div>
            <div className="divide-y divide-white/5">
              {structureNotes.map((s, i) => (
                <div key={i} className="px-5 py-3 flex items-start gap-3">
                  <div className="flex-shrink-0 w-14 text-[11px] text-gray-500 font-mono mt-0.5">{s.timeframe}</div>
                  <div className="flex-1">
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded border mr-2 ${
                        s.bias === 'Bullish'
                          ? 'text-green-400 bg-green-400/10 border-green-400/20'
                          : s.bias === 'Bearish'
                          ? 'text-red-400 bg-red-400/10 border-red-400/20'
                          : 'text-gray-400 bg-gray-400/10 border-gray-400/20'
                      }`}
                    >
                      {s.bias.toUpperCase()}
                    </span>
                    <span className="text-[11px] text-gray-500">{s.note}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Scenario probabilities */}
          <div className="card-dark rounded-xl p-5">
            <h3 className="text-sm font-semibold text-white mb-4">Scenario Probability</h3>
            <div className="space-y-3">
              {scenarioTables.map((s, i) => (
                <div key={i}>
                  <div className="flex justify-between mb-1">
                    <span className="text-[11px] text-gray-400">{s.scenario}</span>
                    <span
                      className={`text-[11px] font-mono ${
                        s.direction === 'bullish' ? 'text-green-400' : s.direction === 'bearish' ? 'text-red-400' : 'text-gray-400'
                      }`}
                    >
                      {s.probability}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        s.direction === 'bullish' ? 'bg-green-400' : s.direction === 'bearish' ? 'bg-red-400' : 'bg-gray-400'
                      }`}
                      style={{ width: `${s.probability}%` }}
                    />
                  </div>
                  <p className="text-[10px] text-gray-600 mt-0.5">{s.target}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
