export interface MarketTicker {
  symbol: string;
  price: string;
  change: string;
  changePct: string;
  direction: 'up' | 'down' | 'neutral';
}

export interface MacroIndicator {
  label: string;
  value: string;
  prev: string;
  change: string;
  signal: 'bullish' | 'bearish' | 'neutral';
  description: string;
}

export interface TradeIdea {
  id: string;
  timestamp: string;
  thesis: string;
  direction: 'LONG' | 'SHORT';
  entry: string;
  stopLoss: string;
  target1: string;
  target2: string;
  rr: string;
  conviction: number;
  status: 'active' | 'closed' | 'invalidated';
  pnl?: string;
  catalyst: string;
  timeframe: string;
  tags: string[];
}

export interface ScenarioTable {
  scenario: string;
  probability: number;
  trigger: string;
  target: string;
  direction: 'bullish' | 'bearish' | 'neutral';
}

export const tickerData: MarketTicker[] = [
  { symbol: 'XAU/USD', price: '3,324.50', change: '+18.40', changePct: '+0.56%', direction: 'up' },
  { symbol: 'DXY', price: '104.32', change: '-0.28', changePct: '-0.27%', direction: 'down' },
  { symbol: 'US10Y', price: '4.285%', change: '+0.032', changePct: '+0.75%', direction: 'up' },
  { symbol: 'US10Y REAL', price: '1.82%', change: '+0.015', changePct: '+0.83%', direction: 'up' },
  { symbol: 'GLD ETF', price: '308.44', change: '+1.72', changePct: '+0.56%', direction: 'up' },
  { symbol: 'WTI OIL', price: '78.15', change: '-0.43', changePct: '-0.55%', direction: 'down' },
  { symbol: 'EUR/USD', price: '1.0842', change: '+0.0031', changePct: '+0.29%', direction: 'up' },
  { symbol: 'BTC/USD', price: '67,420', change: '+890', changePct: '+1.34%', direction: 'up' },
  { symbol: 'S&P 500', price: '5,248.40', change: '+12.30', changePct: '+0.23%', direction: 'up' },
  { symbol: 'VIX', price: '14.82', change: '-0.64', changePct: '-4.14%', direction: 'down' },
];

export const macroIndicators: MacroIndicator[] = [
  {
    label: 'Fed Funds Rate',
    value: '5.25–5.50%',
    prev: '5.25–5.50%',
    change: 'Unchanged',
    signal: 'bearish',
    description: 'FOMC hold. Rate cut probability Jun-26: 62% (CME FedWatch). Hawkish bias constrains gold upside via real yield pressure.',
  },
  {
    label: 'US CPI YoY',
    value: '3.2%',
    prev: '3.5%',
    change: '-0.3%',
    signal: 'bullish',
    description: 'Disinflation trend intact. Core PCE 2.7%. Inflation-adjusted gold demand strengthens when real rates decline.',
  },
  {
    label: 'DXY Index',
    value: '104.32',
    prev: '105.10',
    change: '-0.74',
    signal: 'bullish',
    description: 'DXY weakening from 105.10 resistance. Inverse correlation with XAUUSD: -0.78 (30d). Watch 103.50 support.',
  },
  {
    label: 'US 10Y Real Yield',
    value: '1.82%',
    prev: '1.95%',
    change: '-0.13%',
    signal: 'bullish',
    description: 'Declining real yields reduce opportunity cost of holding gold. Key threshold: below 1.50% historically triggers gold breakout.',
  },
  {
    label: 'COT Net Long (Large Specs)',
    value: '+187,342',
    prev: '+164,800',
    change: '+22,542',
    signal: 'bullish',
    description: 'CFTC COT report (Jun-03-26). Large spec net longs rising — momentum buying. Crowding risk emerges above +220K contracts.',
  },
  {
    label: 'GLD ETF Flows (7d)',
    value: '+$1.42B',
    prev: '+$0.38B',
    change: '+$1.04B',
    signal: 'bullish',
    description: 'WGC data. 7-day net inflow acceleration suggests institutional demand. IAU flows confirm at +$284M concurrent.',
  },
  {
    label: 'CME Gold OI',
    value: '512,840 lots',
    prev: '498,200 lots',
    change: '+14,640',
    signal: 'neutral',
    description: 'Open interest expanding with price rise = trend confirmation. OI contraction at resistance would signal distribution.',
  },
  {
    label: 'USD/CNY',
    value: '7.243',
    prev: '7.261',
    change: '-0.018',
    signal: 'bullish',
    description: 'Yuan strengthening reduces FX-adjusted gold cost for Chinese buyers. PBOC reserve diversification continues.',
  },
];

export const tradeIdeas: TradeIdea[] = [
  {
    id: 'TI-001',
    timestamp: '2026-06-11 06:30 UTC',
    thesis: 'DXY breakdown from 105 + declining real yields → XAUUSD retest ATH $3,500 zone',
    direction: 'LONG',
    entry: '$3,290–3,305',
    stopLoss: '$3,248 (1H close)',
    target1: '$3,380',
    target2: '$3,450',
    rr: '1:2.8',
    conviction: 72,
    status: 'active',
    catalyst: 'DXY weakness + Fed pivot pricing Q4-2026',
    timeframe: 'H4–Daily',
    tags: ['macro', 'trend-follow', 'high-conviction'],
  },
  {
    id: 'TI-002',
    timestamp: '2026-06-10 14:00 UTC',
    thesis: 'Fade gap fill at $3,350 premium zone. OI crowding + RSI divergence on 4H',
    direction: 'SHORT',
    entry: '$3,346–3,352',
    stopLoss: '$3,368 (1H close)',
    target1: '$3,315',
    target2: '$3,290',
    rr: '1:2.5',
    conviction: 55,
    status: 'closed',
    pnl: '+$38.40 (+1.16%)',
    catalyst: 'Short-term OI crowding + intraday liquidity sweep',
    timeframe: 'H1–H4',
    tags: ['counter-trend', 'liquidity', 'scalp'],
  },
  {
    id: 'TI-003',
    timestamp: '2026-06-09 08:15 UTC',
    thesis: 'USD strength spike on NFP beat → Gold selloff to H4 demand $3,220 POI',
    direction: 'SHORT',
    entry: '$3,310–3,315',
    stopLoss: '$3,332 (1H close)',
    target1: '$3,262',
    target2: '$3,225',
    rr: '1:2.7',
    conviction: 48,
    status: 'invalidated',
    pnl: '-$18.00 (-0.54%)',
    catalyst: 'NFP miss — thesis invalidated. Gold held above $3,300.',
    timeframe: 'H4',
    tags: ['macro-event', 'counter-trend'],
  },
];

export const scenarioTables: ScenarioTable[] = [
  {
    scenario: 'Base Case',
    probability: 60,
    trigger: 'DXY holds <104.80, real yields stable 1.75-1.90%, no major geopolitical shock',
    target: '$3,350–3,420',
    direction: 'bullish',
  },
  {
    scenario: 'Bull Case',
    probability: 25,
    trigger: 'Fed signals Sep-26 cut, DXY breaks <103.50, COT net longs push +220K',
    target: '$3,480–3,550',
    direction: 'bullish',
  },
  {
    scenario: 'Bear Case',
    probability: 15,
    trigger: 'CPI re-acceleration above 3.8%, DXY breakout >106.50, risk-off USD demand spike',
    target: '$3,180–3,240',
    direction: 'bearish',
  },
];

export const cotData = [
  { week: 'Apr-08', netLong: 148200, price: 3180 },
  { week: 'Apr-15', netLong: 152400, price: 3215 },
  { week: 'Apr-22', netLong: 158700, price: 3248 },
  { week: 'Apr-29', netLong: 155300, price: 3225 },
  { week: 'May-06', netLong: 161800, price: 3267 },
  { week: 'May-13', netLong: 168500, price: 3290 },
  { week: 'May-20', netLong: 172100, price: 3305 },
  { week: 'May-27', netLong: 176400, price: 3318 },
  { week: 'Jun-03', netLong: 187342, price: 3324 },
];

export const priceHistory = [
  { date: 'Jun-01', open: 3280, high: 3310, low: 3272, close: 3295 },
  { date: 'Jun-02', open: 3295, high: 3328, low: 3288, close: 3322 },
  { date: 'Jun-03', open: 3322, high: 3335, low: 3305, close: 3312 },
  { date: 'Jun-04', open: 3312, high: 3318, low: 3291, close: 3298 },
  { date: 'Jun-05', open: 3298, high: 3315, low: 3285, close: 3308 },
  { date: 'Jun-06', open: 3308, high: 3340, low: 3302, close: 3334 },
  { date: 'Jun-09', open: 3334, high: 3348, low: 3318, close: 3324 },
  { date: 'Jun-10', open: 3324, high: 3352, low: 3315, close: 3342 },
  { date: 'Jun-11', open: 3342, high: 3358, low: 3330, close: 3324 },
];

export const etfFlows = [
  { date: 'Jun-05', gld: -0.12, iau: -0.04 },
  { date: 'Jun-06', gld: 0.42, iau: 0.11 },
  { date: 'Jun-09', gld: 0.68, iau: 0.18 },
  { date: 'Jun-10', gld: 0.32, iau: 0.09 },
  { date: 'Jun-11', gld: 1.42, iau: 0.28 },
];
