# Market Analysis Cafe — Backend Setup

## Stack
- **Frontend**: React 18 + TypeScript + Vite + Tailwind CSS
- **Backend**: Supabase (PostgreSQL + REST API + Realtime)

---

## Supabase Tables

The app requires 3 tables in your Supabase project:

| Table | Purpose |
|---|---|
| `trade_ideas` | Persists trade ideas (Signals page) |
| `market_notes` | Persists journal entries (Journal page) |
| `price_alerts` | Persists price alert levels (Price Alerts page) |

---

## Setup Steps

### 1. Create a Supabase Project
Go to [supabase.com](https://supabase.com) → New Project.

### 2. Run the Migration SQL
Open the **SQL Editor** in your Supabase dashboard and run the contents of:

```
supabase/migrations/20260611000000_init.sql
```

This will create all 3 tables with:
- Proper column types and constraints
- Indexes for fast queries
- Row Level Security (RLS) policies (public access — no auth required)
- Optional seed data for testing

### 3. Configure Environment Variables
Copy `.env.example` to `.env` and fill in your Supabase credentials:

```bash
cp .env.example .env
```

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-key
```

Find these in: Supabase Dashboard → Settings → API

### 4. Install & Run

```bash
npm install
npm run dev
```

---

## Local Development with Supabase CLI (Optional)

If you want to run Supabase locally:

```bash
# Install Supabase CLI
npm install -g supabase

# Start local Supabase
supabase start

# Apply migrations
supabase db reset
```

Local Studio UI: http://localhost:54323

---

## Environment Variables

| Variable | Description |
|---|---|
| `VITE_SUPABASE_URL` | Your Supabase project URL |
| `VITE_SUPABASE_ANON_KEY` | Your Supabase anonymous key |

---

## Database Schema

### `trade_ideas`
```sql
id           uuid  PRIMARY KEY
title        text  NOT NULL
direction    text  CHECK ('LONG' | 'SHORT')
entry_zone   text
stop_loss    text
target_1     text
target_2     text
rr           text
thesis       text
catalyst     text
timeframe    text
conviction   int   0–100
status       text  CHECK ('active' | 'closed' | 'invalidated')
pnl          text  NULLABLE
tags         text[]
created_at   timestamptz
```

### `market_notes`
```sql
id          uuid  PRIMARY KEY
date        date
title       text
body        text
tags        text[]
sentiment   text  CHECK ('bullish' | 'bearish' | 'neutral')
created_at  timestamptz
```

### `price_alerts`
```sql
id            uuid    PRIMARY KEY
price         numeric
label         text
direction     text    CHECK ('above' | 'below')
type          text    CHECK ('support' | 'resistance' | 'poi' | 'custom')
active        boolean
triggered_at  timestamptz NULLABLE
created_at    timestamptz
```

---

## Disclaimer

This application is for educational and analytical purposes only. Not financial advice.
