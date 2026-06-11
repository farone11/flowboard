-- ============================================================
-- XAUUSD Trading Dashboard — Supabase Schema
-- Migration: 20260611000000_init
-- Tables: trade_ideas, market_notes, price_alerts
-- ============================================================

-- Enable UUID extension (already on by default in Supabase, but safe to call)
create extension if not exists "uuid-ossp";

-- ============================================================
-- TABLE: trade_ideas
-- ============================================================
create table if not exists public.trade_ideas (
  id           uuid primary key default uuid_generate_v4(),
  title        text not null,
  direction    text not null check (direction in ('LONG', 'SHORT')),
  entry_zone   text not null,
  stop_loss    text not null,
  target_1     text not null,
  target_2     text not null,
  rr           text not null,
  thesis       text not null,
  catalyst     text not null,
  timeframe    text not null default 'H4–Daily',
  conviction   integer not null default 65 check (conviction between 0 and 100),
  status       text not null default 'active' check (status in ('active', 'closed', 'invalidated')),
  pnl          text,
  tags         text[] not null default '{}',
  created_at   timestamptz not null default now()
);

-- Index for fast ordering by created_at
create index if not exists idx_trade_ideas_created_at on public.trade_ideas (created_at desc);
-- Index for filtering by status
create index if not exists idx_trade_ideas_status on public.trade_ideas (status);

-- Enable Row Level Security
alter table public.trade_ideas enable row level security;

-- Public read + write (no auth required for this dashboard)
create policy "Allow all operations on trade_ideas"
  on public.trade_ideas
  for all
  using (true)
  with check (true);

-- ============================================================
-- TABLE: market_notes
-- ============================================================
create table if not exists public.market_notes (
  id          uuid primary key default uuid_generate_v4(),
  date        date not null,
  title       text not null,
  body        text not null,
  tags        text[] not null default '{}',
  sentiment   text not null default 'neutral' check (sentiment in ('bullish', 'bearish', 'neutral')),
  created_at  timestamptz not null default now()
);

-- Indexes
create index if not exists idx_market_notes_date on public.market_notes (date desc);
create index if not exists idx_market_notes_created_at on public.market_notes (created_at desc);
create index if not exists idx_market_notes_sentiment on public.market_notes (sentiment);

-- Enable Row Level Security
alter table public.market_notes enable row level security;

create policy "Allow all operations on market_notes"
  on public.market_notes
  for all
  using (true)
  with check (true);

-- ============================================================
-- TABLE: price_alerts
-- ============================================================
create table if not exists public.price_alerts (
  id            uuid primary key default uuid_generate_v4(),
  price         numeric(12, 2) not null,
  label         text not null,
  direction     text not null check (direction in ('above', 'below')),
  type          text not null default 'custom' check (type in ('support', 'resistance', 'poi', 'custom')),
  active        boolean not null default true,
  triggered_at  timestamptz,
  created_at    timestamptz not null default now()
);

-- Indexes
create index if not exists idx_price_alerts_active on public.price_alerts (active desc);
create index if not exists idx_price_alerts_price on public.price_alerts (price asc);

-- Enable Row Level Security
alter table public.price_alerts enable row level security;

create policy "Allow all operations on price_alerts"
  on public.price_alerts
  for all
  using (true)
  with check (true);

-- ============================================================
-- SEED DATA — optional starter rows for testing
-- Comment out this section if you want a clean database
-- ============================================================

-- Sample trade ideas
insert into public.trade_ideas (title, direction, entry_zone, stop_loss, target_1, target_2, rr, thesis, catalyst, timeframe, conviction, status, tags)
values
  (
    'Bullion Demand Retest', 'LONG',
    '3,290 – 3,310', '3,265', '3,370', '3,420',
    '1:2.5',
    'Price retesting the weekly demand block at 3,290–3,310 after a clean break of 3,350 resistance. Institutional order flow shows accumulation. DXY softening supports upside continuation.',
    'FOMC minutes release + CPI softer-than-expected narrative',
    'H4–Daily', 72, 'active',
    array['xauusd','demand-block','fomc','weekly-bias']
  ),
  (
    'Daily OB Short Fade', 'SHORT',
    '3,350 – 3,365', '3,385', '3,295', '3,245',
    '1:2.8',
    'Daily order block rejection at 3,350–3,365. Structure shows equal highs swept. Bearish engulfing candle on 4H with volume divergence.',
    'DXY bounce + NFP beat potential',
    'H4', 58, 'active',
    array['xauusd','order-block','liquidity-sweep','nfp']
  )
on conflict do nothing;

-- Sample market notes
insert into public.market_notes (date, title, body, tags, sentiment)
values
  (
    current_date,
    'XAU/USD Daily Bias – Bullish Structure Intact',
    'Gold holding above the 3,300 psychological level after yesterday''s strong close. DXY showing weakness below 104.50. Real yields retreating — supportive for gold. Watch for a retest of 3,310 before continuation to 3,370 target. Key risk: hotter CPI could reverse momentum.',
    array['daily-bias','dxy','real-yields','structure'],
    'bullish'
  ),
  (
    current_date - interval '1 day',
    'Macro Setup – Risk-Off Creeping In',
    'Geopolitical tensions resurfacing. Safe-haven flows entering gold and JPY. COT data shows non-commercial longs increased by 22k contracts. Seasonality favors gold in Q2. Watch the 3,350 resistance — a clean break opens 3,420.',
    array['macro','cot','geopolitical','seasonality'],
    'bullish'
  )
on conflict do nothing;

-- Sample price alerts
insert into public.price_alerts (price, label, direction, type, active)
values
  (3370.00, 'Weekly Resistance / Equal Highs', 'above', 'resistance', true),
  (3350.00, 'Daily Order Block Top',            'above', 'poi',        true),
  (3310.00, 'Demand Zone Midline',              'below', 'support',    true),
  (3290.00, 'Weekly Demand Block',              'below', 'support',    true),
  (3265.00, 'Structural Stop Level',            'below', 'support',    true),
  (3420.00, 'Monthly Breakout Target',          'above', 'resistance', true),
  (3245.00, 'H4 Bearish Target',                'below', 'support',    true)
on conflict do nothing;
