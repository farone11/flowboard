import { useEffect, useState, useCallback } from 'react';
import { supabase, type DbPriceAlert, type NewPriceAlert } from '../lib/supabase';

export interface UsePriceAlertsReturn {
  alerts: DbPriceAlert[];
  loading: boolean;
  error: string | null;
  createAlert: (alert: NewPriceAlert) => Promise<DbPriceAlert | null>;
  dismissAlert: (id: string) => Promise<void>;
  deleteAlert: (id: string) => Promise<void>;
  refresh: () => void;
}

export function usePriceAlerts(): UsePriceAlertsReturn {
  const [alerts, setAlerts] = useState<DbPriceAlert[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error: err } = await supabase
      .from('price_alerts')
      .select('*')
      .order('active', { ascending: false })
      .order('price', { ascending: true });
    if (err) setError(err.message);
    else setAlerts((data as DbPriceAlert[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  const createAlert = useCallback(async (alert: NewPriceAlert) => {
    const { data, error: err } = await supabase
      .from('price_alerts').insert({ ...alert, active: true }).select().maybeSingle();
    if (err) { setError(err.message); return null; }
    const created = data as DbPriceAlert;
    setAlerts((prev) => [created, ...prev].sort((a, b) => Number(b.active) - Number(a.active) || a.price - b.price));
    return created;
  }, []);

  const dismissAlert = useCallback(async (id: string) => {
    const now = new Date().toISOString();
    const { error: err } = await supabase.from('price_alerts').update({ active: false, triggered_at: now }).eq('id', id);
    if (err) { setError(err.message); return; }
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, active: false, triggered_at: now } : a)));
  }, []);

  const deleteAlert = useCallback(async (id: string) => {
    const { error: err } = await supabase.from('price_alerts').delete().eq('id', id);
    if (err) { setError(err.message); return; }
    setAlerts((prev) => prev.filter((a) => a.id !== id));
  }, []);

  return { alerts, loading, error, createAlert, dismissAlert, deleteAlert, refresh: fetch };
}
