import { useEffect, useState, useCallback } from 'react';
import { supabase, type DbMarketNote, type NewMarketNote } from '../lib/supabase';

export interface UseMarketNotesReturn {
  notes: DbMarketNote[];
  loading: boolean;
  error: string | null;
  createNote: (note: NewMarketNote) => Promise<DbMarketNote | null>;
  updateNote: (id: string, patch: Partial<NewMarketNote>) => Promise<void>;
  deleteNote: (id: string) => Promise<void>;
  refresh: () => void;
}

export function useMarketNotes(): UseMarketNotesReturn {
  const [notes, setNotes] = useState<DbMarketNote[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetch = useCallback(async () => {
    setLoading(true);
    setError(null);
    const { data, error: err } = await supabase
      .from('market_notes')
      .select('*')
      .order('date', { ascending: false })
      .order('created_at', { ascending: false });
    if (err) setError(err.message);
    else setNotes((data as DbMarketNote[]) ?? []);
    setLoading(false);
  }, []);

  useEffect(() => { fetch(); }, [fetch]);

  const createNote = useCallback(async (note: NewMarketNote) => {
    const { data, error: err } = await supabase.from('market_notes').insert(note).select().maybeSingle();
    if (err) { setError(err.message); return null; }
    const created = data as DbMarketNote;
    setNotes((prev) => [created, ...prev]);
    return created;
  }, []);

  const updateNote = useCallback(async (id: string, patch: Partial<NewMarketNote>) => {
    const { error: err } = await supabase.from('market_notes').update(patch).eq('id', id);
    if (err) { setError(err.message); return; }
    setNotes((prev) => prev.map((n) => (n.id === id ? { ...n, ...patch } : n)));
  }, []);

  const deleteNote = useCallback(async (id: string) => {
    const { error: err } = await supabase.from('market_notes').delete().eq('id', id);
    if (err) { setError(err.message); return; }
    setNotes((prev) => prev.filter((n) => n.id !== id));
  }, []);

  return { notes, loading, error, createNote, updateNote, deleteNote, refresh: fetch };
}
