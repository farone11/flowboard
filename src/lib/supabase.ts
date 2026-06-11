import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL as string;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY as string;

if (!supabaseUrl || !supabaseAnonKey) {
  console.error(
    '[supabase] Missing environment variables.\n' +
    'Copy .env.example to .env and fill in your Supabase credentials.\n' +
    'See README.md for setup instructions.'
  );
}

export const supabase = createClient(
  supabaseUrl ?? 'https://placeholder.supabase.co',
  supabaseAnonKey ?? 'placeholder'
);

// ─── Trade Ideas ──────────────────────────────────────────────
export interface DbTradeIdea {
  id: string;
  title: string;
  direction: 'LONG' | 'SHORT';
  entry_zone: string;
  stop_loss: string;
  target_1: string;
  target_2: string;
  rr: string;
  thesis: string;
  catalyst: string;
  timeframe: string;
  conviction: number;
  status: 'active' | 'closed' | 'invalidated';
  pnl: string | null;
  tags: string[];
  created_at: string;
}

export type NewTradeIdea = Omit<DbTradeIdea, 'id' | 'created_at'>;

// ─── Market Notes ─────────────────────────────────────────────
export interface DbMarketNote {
  id: string;
  date: string;
  title: string;
  body: string;
  tags: string[];
  sentiment: 'bullish' | 'bearish' | 'neutral';
  created_at: string;
}

export type NewMarketNote = Omit<DbMarketNote, 'id' | 'created_at'>;

// ─── Price Alerts ─────────────────────────────────────────────
export interface DbPriceAlert {
  id: string;
  price: number;
  label: string;
  direction: 'above' | 'below';
  type: 'support' | 'resistance' | 'poi' | 'custom';
  active: boolean;
  triggered_at: string | null;
  created_at: string;
}

export type NewPriceAlert = Omit<DbPriceAlert, 'id' | 'created_at' | 'triggered_at'>;
