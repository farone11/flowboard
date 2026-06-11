import { BookOpen, Layers, TrendingUp, Shield, BarChart3, Globe, ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface Framework {
  id: string;
  title: string;
  icon: React.ReactNode;
  description: string;
  content: React.ReactNode;
}

/**
 * Institutional framework education page.
 */
export default function Education() {
  const [active, setActive] = useState('hierarchy');

  const frameworks: Framework[] = [
    {
      id: 'hierarchy',
      title: 'Analysis Hierarchy',
      icon: <Layers size={16} />,
      description: 'Macro > Intermarket > Liquidity > Technical',
      content: (
        <div className="space-y-4">
          <p className="text-[12px] text-gray-400 leading-relaxed">
            Institutional XAUUSD analysis follows a strict top-down hierarchy. Technical patterns are the last step, not the first.
          </p>
          <div className="space-y-3">
            {[
              { step: '1', label: 'Macro Layer', color: 'text-red-400 bg-red-400/10 border-red-400/20', desc: 'Fed policy, real yields, USD direction, CPI/PCE data. This defines the multi-month directional bias.' },
              { step: '2', label: 'Intermarket Layer', color: 'text-gold-400 bg-gold-500/10 border-gold-500/20', desc: 'DXY correlation (-0.78 on 30d), bond market signals, equity risk sentiment (VIX), commodity demand proxies.' },
              { step: '3', label: 'Liquidity Layer', color: 'text-blue-400 bg-blue-400/10 border-blue-400/20', desc: 'COT positioning, ETF flows, COMEX OI, options OI by strike. Reveals where institutional money is positioned.' },
              { step: '4', label: 'Technical Layer', color: 'text-green-400 bg-green-400/10 border-green-400/20', desc: 'VWAP, Volume Profile, Market Structure, Demand/Supply Zones. Entry timing only — not directional basis.' },
            ].map((s) => (
              <div key={s.step} className="flex items-start gap-3 p-3 bg-white/[0.02] rounded-lg">
                <span className={`text-[11px] px-2 py-0.5 rounded border font-semibold flex-shrink-0 ${s.color}`}>
                  Layer {s.step}
                </span>
                <div>
                  <p className="text-[12px] text-white font-medium mb-0.5">{s.label}</p>
                  <p className="text-[11px] text-gray-500 leading-relaxed">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'riskframework',
      title: 'Risk Framework',
      icon: <Shield size={16} />,
      description: 'Kelly Criterion + Fixed-Fractional sizing',
      content: (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: 'Max Risk per Idea', value: '0.5% NAV', desc: 'Hard cap regardless of conviction score' },
              { label: 'Portfolio Heat Cap', value: '2.0% NAV', desc: 'Max concurrent open risk across all ideas' },
              { label: 'Min R:R Required', value: '1:2.5', desc: 'Below 2.5 R:R, idea not executed' },
              { label: 'Circuit Breaker', value: '-3% NAV', desc: 'Stop trading. Review. Reset biases.' },
            ].map((m) => (
              <div key={m.label} className="p-3 bg-white/[0.02] rounded-lg border border-white/5">
                <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-1">{m.label}</p>
                <p className="font-mono text-lg font-bold text-gold-400">{m.value}</p>
                <p className="text-[10px] text-gray-600 mt-0.5">{m.desc}</p>
              </div>
            ))}
          </div>
          <div className="p-4 bg-white/[0.02] rounded-lg border border-white/5">
            <p className="text-[11px] text-gray-400 font-semibold mb-2">Kelly Formula (simplified)</p>
            <code className="text-[11px] font-mono text-gold-300 bg-black/30 px-3 py-2 rounded block">
              f* = (bp - q) / b<br />
              where b = R:R, p = win rate, q = 1-p<br />
              Apply half-Kelly: actual size = f* × 0.5
            </code>
          </div>
        </div>
      ),
    },
    {
      id: 'execution',
      title: 'Execution Protocol',
      icon: <TrendingUp size={16} />,
      description: 'Entry zones, invalidation, and scaling',
      content: (
        <div className="space-y-4">
          {[
            {
              title: 'Entry Zone (not a price)',
              desc: 'Enter at a volume-confirmed demand/supply zone, not a single price. Zone width = 0.3–0.8% of spot. Scale in 2–3 tranches over 15–60 min.',
            },
            {
              title: 'Invalidation = 1H Close Basis',
              desc: 'A wick through stop does not invalidate. Only a 1H candle CLOSE beyond the stop level invalidates the thesis. This prevents noise-based exits.',
            },
            {
              title: 'Target = Liquidity Grab',
              desc: 'Targets are set at the next liquidity pool (prior swing highs/lows, equal highs, options OI clusters). Not arbitrary pip counts.',
            },
            {
              title: 'Partial Profit at T1',
              desc: 'Close 50–60% at Target 1. Move SL to breakeven. Let remaining ride to Target 2. This locks P&L while maintaining upside exposure.',
            },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-3 p-3 bg-white/[0.02] rounded-lg">
              <span className="w-5 h-5 rounded-full bg-gold-500/20 text-gold-400 text-[10px] font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                {i + 1}
              </span>
              <div>
                <p className="text-[12px] text-white font-medium mb-0.5">{item.title}</p>
                <p className="text-[11px] text-gray-500 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      ),
    },
    {
      id: 'macrodrivers',
      title: 'Gold Macro Drivers',
      icon: <Globe size={16} />,
      description: 'Real yields, DXY, central banks, geopolitics',
      content: (
        <div className="space-y-4">
          <div className="space-y-3">
            {[
              { driver: 'Real Yields (US10Y - CPI)', direction: 'Inverse', detail: 'When real yields fall → gold rises (lower opportunity cost). R² = 0.82 on 5-year regression. Key threshold: below 1.5% = strong bull signal.' },
              { driver: 'DXY (Dollar Index)', direction: 'Inverse', detail: '30-day correlation: -0.78. Dollar weakness → gold denominated in USD becomes cheaper for foreign buyers. Watch 103.50 and 106.50 as key levels.' },
              { driver: 'Central Bank Demand', direction: 'Structural', detail: 'EM central banks (China, India, Turkey) buying gold at record pace since 2022 as USD reserve diversification. Creates a structural demand floor.' },
              { driver: 'Geopolitical Risk', direction: 'Positive', detail: "Flight-to-safety demand. Gold's role as neutral reserve asset (no counterparty risk). Spikes are typically temporary unless they shift inflation/policy expectations." },
              { driver: 'COT Positioning', direction: 'Momentum/Contrarian', detail: 'Rising net longs = momentum confirmation. But at extremes (+220K contracts historically), crowding risk emerges and positioning becomes a contrarian signal.' },
            ].map((d, i) => (
              <div key={i} className="p-3 bg-white/[0.02] rounded-lg border border-white/5">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[12px] text-white font-medium">{d.driver}</span>
                  <span className="text-[10px] text-gray-600">{d.direction}</span>
                </div>
                <p className="text-[11px] text-gray-500 leading-relaxed">{d.detail}</p>
              </div>
            ))}
          </div>
        </div>
      ),
    },
    {
      id: 'biascheck',
      title: 'Bias Checklist',
      icon: <BarChart3 size={16} />,
      description: 'Pre-trade verification protocol',
      content: (
        <div className="space-y-3">
          <p className="text-[11px] text-gray-500">Run this checklist before every trade idea. Minimum 5/7 checks required to proceed.</p>
          {[
            { check: 'Macro bias aligns with trade direction (Fed, DXY, real yields)' },
            { check: 'COT not at crowding extreme in the same direction as trade' },
            { check: 'ETF flows confirm direction (no divergence vs price)' },
            { check: 'Entry zone is volume-confirmed (prior reaction + OI cluster)' },
            { check: 'R:R ≥ 1:2.5 at current market price' },
            { check: 'Invalidation level is clear and not within noise of entry' },
            { check: 'No major economic events in next 2H that could spike volatility' },
          ].map((c, i) => (
            <label key={i} className="flex items-start gap-3 p-3 bg-white/[0.02] rounded-lg cursor-pointer hover:bg-white/[0.04] transition-colors">
              <input type="checkbox" className="mt-0.5 accent-gold-500 flex-shrink-0" />
              <span className="text-[12px] text-gray-300">{c.check}</span>
            </label>
          ))}
        </div>
      ),
    },
  ];

  const activeFramework = frameworks.find((f) => f.id === active);

  return (
    <div className="flex-1 overflow-y-auto p-6">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Nav */}
        <div className="lg:col-span-1 space-y-1">
          {frameworks.map((f) => (
            <button
              key={f.id}
              onClick={() => setActive(f.id)}
              className={`w-full text-left p-3 rounded-xl transition-all duration-150 ${
                active === f.id
                  ? 'gradient-gold-border'
                  : 'card-dark hover:border-white/10'
              }`}
            >
              <div className="flex items-center gap-2 mb-1">
                <span className={active === f.id ? 'text-gold-400' : 'text-gray-500'}>{f.icon}</span>
                <span className={`text-[12px] font-medium ${active === f.id ? 'text-white' : 'text-gray-300'}`}>{f.title}</span>
                <ChevronRight size={12} className={`ml-auto ${active === f.id ? 'text-gold-400' : 'text-gray-700'}`} />
              </div>
              <p className="text-[10px] text-gray-600">{f.description}</p>
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="lg:col-span-3 card-dark rounded-xl overflow-hidden">
          {activeFramework && (
            <>
              <div className="px-5 py-4 border-b border-white/5 flex items-center gap-3">
                <span className="text-gold-400">{activeFramework.icon}</span>
                <div>
                  <h3 className="text-sm font-semibold text-white">{activeFramework.title}</h3>
                  <p className="text-[11px] text-gray-500">{activeFramework.description}</p>
                </div>
              </div>
              <div className="p-5">{activeFramework.content}</div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
