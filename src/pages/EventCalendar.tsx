import { Calendar, AlertTriangle, Zap, Clock } from 'lucide-react';

interface EconEvent {
  date: string;
  time: string;
  event: string;
  actual?: string;
  forecast: string;
  previous: string;
  impact: 'high' | 'medium' | 'low';
  goldBias: 'bullish' | 'bearish' | 'neutral';
  note: string;
}

const events: EconEvent[] = [
  {
    date: 'Jun-11',
    time: '12:30 UTC',
    event: 'US CPI MoM',
    forecast: '0.2%',
    previous: '0.4%',
    impact: 'high',
    goldBias: 'bullish',
    note: 'Below-forecast print = disinflation narrative intact → gold bullish via real yield decline.',
  },
  {
    date: 'Jun-11',
    time: '18:00 UTC',
    event: 'FOMC Meeting Minutes',
    forecast: 'N/A',
    previous: 'N/A',
    impact: 'high',
    goldBias: 'neutral',
    note: 'Watch for dovish pivot signals. Any cut language = gold positive. Hawkish = USD strength headwind.',
  },
  {
    date: 'Jun-12',
    time: '12:30 UTC',
    event: 'US PPI MoM',
    forecast: '0.1%',
    previous: '0.5%',
    impact: 'medium',
    goldBias: 'bullish',
    note: 'Producer price moderation supports Fed cut timeline. Secondary gold catalyst.',
  },
  {
    date: 'Jun-13',
    time: '12:30 UTC',
    event: 'US Retail Sales',
    forecast: '0.3%',
    previous: '-0.1%',
    impact: 'medium',
    goldBias: 'bearish',
    note: 'Strong retail = resilient consumer → delays Fed cuts → USD strength → gold headwind.',
  },
  {
    date: 'Jun-18',
    time: '14:00 UTC',
    event: 'FOMC Rate Decision',
    forecast: 'Hold 5.25-5.50%',
    previous: '5.25-5.50%',
    impact: 'high',
    goldBias: 'neutral',
    note: 'Market expects hold. Event risk: forward guidance. Dot plot revision = key catalyst.',
  },
  {
    date: 'Jun-18',
    time: '14:30 UTC',
    event: 'Fed Press Conference (Powell)',
    forecast: 'N/A',
    previous: 'N/A',
    impact: 'high',
    goldBias: 'neutral',
    note: 'Real-time market mover. Dovish tone → gold spike. Watch DXY reaction for confirmation.',
  },
  {
    date: 'Jun-25',
    time: '12:30 UTC',
    event: 'US PCE Price Index',
    forecast: '2.6%',
    previous: '2.7%',
    impact: 'high',
    goldBias: 'bullish',
    note: "Fed's preferred inflation gauge. Core PCE cooling toward 2% = significant gold catalyst.",
  },
  {
    date: 'Jul-03',
    time: '12:30 UTC',
    event: 'US NFP (Nonfarm Payrolls)',
    forecast: '175K',
    previous: '228K',
    impact: 'high',
    goldBias: 'neutral',
    note: 'Labor market cooling supports rate cuts. Miss = gold bullish. Beat = short-term gold headwind.',
  },
];

const impactColors = {
  high: 'text-red-400 bg-red-400/10 border-red-400/20',
  medium: 'text-gold-400 bg-gold-500/10 border-gold-500/20',
  low: 'text-gray-400 bg-gray-400/10 border-gray-400/20',
};

const biasColors = {
  bullish: 'text-green-400',
  bearish: 'text-red-400',
  neutral: 'text-gray-400',
};

/**
 * Economic event calendar with impact ratings and gold bias.
 */
export default function EventCalendar() {
  const todayEvents = events.filter((e) => e.date === 'Jun-11');
  const upcomingEvents = events.filter((e) => e.date !== 'Jun-11');

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6">
      {/* Today's events */}
      {todayEvents.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <div className="w-2 h-2 rounded-full bg-gold-400 animate-pulse-gold" />
            <h2 className="text-sm font-semibold text-gold-400 uppercase tracking-wider">Today · Jun-11 2026</h2>
          </div>
          <div className="space-y-3">
            {todayEvents.map((event, i) => (
              <div key={i} className="gradient-gold-border rounded-xl p-4">
                <EventRow event={event} isToday />
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Upcoming */}
      <div>
        <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-3">Upcoming Events</h2>
        <div className="card-dark rounded-xl overflow-hidden">
          <div className="divide-y divide-white/5">
            {upcomingEvents.map((event, i) => (
              <div key={i} className="hover:bg-white/[0.02] transition-colors">
                <EventRow event={event} />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="card-dark rounded-xl p-4">
        <p className="text-[11px] text-gray-600 uppercase tracking-wider mb-3 font-medium">Impact Legend</p>
        <div className="flex gap-4 flex-wrap">
          <div className="flex items-center gap-1.5 text-[11px]">
            <span className={`px-2 py-0.5 rounded border text-[10px] ${impactColors.high}`}>HIGH</span>
            <span className="text-gray-600">Major market mover. Expect XAUUSD volatility ±$15–40.</span>
          </div>
          <div className="flex items-center gap-1.5 text-[11px]">
            <span className={`px-2 py-0.5 rounded border text-[10px] ${impactColors.medium}`}>MED</span>
            <span className="text-gray-600">Secondary catalyst. Watch for confirmation.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function EventRow({ event, isToday }: { event: EconEvent; isToday?: boolean }) {
  return (
    <div className={`px-5 py-4 ${isToday ? '' : ''}`}>
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0 text-center">
          <p className="text-[11px] font-mono text-gray-500">{event.date}</p>
          <p className="text-[11px] font-mono text-gray-400 font-medium">{event.time}</p>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="text-sm font-medium text-white">{event.event}</span>
            <span className={`text-[10px] px-1.5 py-0.5 rounded border font-medium ${
              event.impact === 'high' ? 'text-red-400 bg-red-400/10 border-red-400/20' :
              event.impact === 'medium' ? 'text-gold-400 bg-gold-500/10 border-gold-500/20' :
              'text-gray-400 bg-gray-400/10 border-gray-400/20'
            }`}>
              {event.impact.toUpperCase()}
            </span>
            <span className={`text-[10px] font-medium ml-auto ${
              event.goldBias === 'bullish' ? 'text-green-400' :
              event.goldBias === 'bearish' ? 'text-red-400' :
              'text-gray-500'
            }`}>
              {event.goldBias === 'bullish' ? '▲ Gold Bullish' :
               event.goldBias === 'bearish' ? '▼ Gold Bearish' :
               '— Neutral'}
            </span>
          </div>
          <div className="flex gap-4 text-[11px] font-mono mb-2">
            <span className="text-gray-600">Fcst: <span className="text-gray-300">{event.forecast}</span></span>
            <span className="text-gray-600">Prev: <span className="text-gray-400">{event.previous}</span></span>
            {event.actual && (
              <span className="text-gray-600">Actual: <span className="text-gold-400 font-semibold">{event.actual}</span></span>
            )}
          </div>
          <p className="text-[11px] text-gray-500 leading-relaxed">{event.note}</p>
        </div>
      </div>
    </div>
  );
}
