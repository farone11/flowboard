import { useEffect, useState, useCallback } from 'react';
import { supabase, type DbTradeIdea, type NewTradeIdea } from '../lib/supabase';

export interface UseTradeIdeasReturn {
  ideas: DbTradeIdea[];
  loading: boolean;
  error: string | null;
  createIdea: (idea: NewTradeIdea) => Promise<DbTradeIdea | null>;
  updateIdea: (id: string, patch: Partial<NewTradeIdea>) => Promise<void>;
  deleteIdea: (id: string) => Promise<void>;
  refresh: () => void;
}

export function useTradeIdeas(): UseTradeIdeasReturn {
  const [ideas, setIdeas] = useState<DbTradeIdea[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error: err } = await supabase
      .from('trade_ideas')
      .select('*')
      .order('created_at', { ascending: false });
    if (err) setError(err.message);
    else setIdeas((data as DbTradeIdea[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  const createIdea = useCallback(async (idea: NewTradeIdea) => {
    const { data, error: err } = await supabase.from('trade_ideas').insert(idea).select().maybeSingle();
    if (err) { setError(err.message); return null; }
    const created = data as DbTradeIdea;
    setIdeas((prev) => [created, ...prev]);
    return created;
  }, []);

  const updateIdea = useCallback(async (id: string, patch: Partial<NewTradeIdea>) => {
    const { error: err } = await supabase.from('trade_ideas').update(patch).eq('id', id);
    if (err) { setError(err.message); return; }
    setIdeas((prev) => prev.map((t) => (t.id === id ? { ...t, ...patch } : t)));
  }, []);

  const deleteIdea = useCallback(async (id: string) => {
    const { error: err } = await supabase.from('trade_ideas').delete().eq('id', id);
    if (err) { setError(err.message); return; }
    setIdeas((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return { ideas, loading, error, createIdea, updateIdea, deleteIdea, refresh: fetch };
}
