import { useState } from 'react';
import { Plus, X, Trash2, Edit3, Save, RefreshCw, NotebookPen } from 'lucide-react';
import { useMarketNotes } from '../hooks/useMarketNotes';
import { type NewMarketNote } from '../lib/supabase';

const sentimentColors = {
  bullish: 'text-green-400 bg-green-400/10 border-green-400/20',
  bearish: 'text-red-400 bg-red-400/10 border-red-400/20',
  neutral: 'text-gray-400 bg-gray-400/10 border-gray-400/20',
};

const emptyForm = (): NewMarketNote => ({
  date: new Date().toISOString().split('T')[0],
  title: '', body: '', tags: [], sentiment: 'neutral',
});

export default function Journal() {
  const { notes, loading, error, createNote, updateNote, deleteNote, refresh } = useMarketNotes();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<NewMarketNote>(emptyForm());
  const [tagInput, setTagInput] = useState('');
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editBody, setEditBody] = useState('');

  const addTag = () => {
    const tag = tagInput.trim().toLowerCase().replace(/\s+/g, '-');
    if (tag && !form.tags.includes(tag)) setForm((f) => ({ ...f, tags: [...f.tags, tag] }));
    setTagInput('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await createNote(form);
    setSaving(false);
    setForm(emptyForm()); setTagInput(''); setShowForm(false);
  };

  const grouped = notes.reduce<Record<string, typeof notes>>((acc, note) => {
    acc[note.date] = acc[note.date] ?? [];
    acc[note.date].push(note);
    return acc;
  }, {});

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-5">
      <div className="flex items-center justify-between">
        <p className="text-[11px] text-gray-600">{notes.length} note{notes.length !== 1 ? 's' : ''} · Supabase persisted</p>
        <div className="flex items-center gap-2">
          <button onClick={refresh} className="w-8 h-8 rounded flex items-center justify-center text-gray-500 hover:text-gray-200 hover:bg-white/5 transition-colors"><RefreshCw size={14} /></button>
          <button onClick={() => { setShowForm(true); setForm(emptyForm()); setTagInput(''); }}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-gold-500 text-black font-semibold hover:bg-gold-400 transition-colors">
            <Plus size={13} /> New Note
          </button>
        </div>
      </div>

      {error && <div className="text-xs text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-3">DB Error: {error}</div>}

      {loading ? (
        [1,2].map((i) => <div key={i} className="card-dark rounded-xl p-5 animate-pulse"><div className="h-3 bg-white/10 rounded w-24 mb-4" /><div className="h-3 bg-white/5 rounded w-full mb-2" /><div className="h-3 bg-white/5 rounded w-3/4" /></div>)
      ) : Object.keys(grouped).length === 0 ? (
        <div className="card-dark rounded-xl p-12 flex flex-col items-center justify-center text-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gold-500/10 flex items-center justify-center"><NotebookPen size={20} className="text-gold-400" /></div>
          <div>
            <p className="text-sm text-gray-400 mb-1">No market notes yet</p>
            <p className="text-[11px] text-gray-600">Document your daily bias, observations, and key level notes</p>
          </div>
          <button onClick={() => setShowForm(true)} className="text-xs text-gold-400 hover:text-gold-300 transition-colors">+ Write your first note</button>
        </div>
      ) : (
        Object.entries(grouped).sort(([a], [b]) => (a < b ? 1 : -1)).map(([date, dateNotes]) => (
          <div key={date}>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-2 h-2 rounded-full bg-gold-500/40" />
              <span className="text-[11px] text-gray-500 font-mono">
                {new Date(date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </span>
              <div className="flex-1 h-px bg-white/5" />
            </div>
            <div className="space-y-3">
              {dateNotes.map((note) => (
                <div key={note.id} className="card-dark rounded-xl p-5 group">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <h3 className="text-sm font-medium text-white truncate">{note.title}</h3>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded border flex-shrink-0 ${sentimentColors[note.sentiment]}`}>{note.sentiment.toUpperCase()}</span>
                    </div>
                    <div className="flex items-center gap-1 ml-3 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => { setEditingId(note.id); setEditBody(note.body); }} className="w-6 h-6 flex items-center justify-center text-gray-600 hover:text-gray-200 transition-colors"><Edit3 size={12} /></button>
                      <button onClick={() => deleteNote(note.id)} className="w-6 h-6 flex items-center justify-center text-gray-600 hover:text-red-400 transition-colors"><Trash2 size={12} /></button>
                    </div>
                  </div>
                  {editingId === note.id ? (
                    <div>
                      <textarea rows={4} value={editBody} onChange={(e) => setEditBody(e.target.value)}
                        className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500/50 resize-none mb-2" autoFocus />
                      <div className="flex gap-2">
                        <button onClick={() => setEditingId(null)} className="text-xs px-3 py-1.5 rounded-lg border border-white/10 text-gray-400 hover:text-white transition-colors">Cancel</button>
                        <button onClick={async () => { await updateNote(note.id, { body: editBody }); setEditingId(null); }}
                          className="flex items-center gap-1 text-xs px-3 py-1.5 rounded-lg bg-gold-500/20 text-gold-400 hover:bg-gold-500/30 transition-colors"><Save size={11} />Save</button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-[12px] text-gray-400 leading-relaxed whitespace-pre-wrap">{note.body}</p>
                  )}
                  {note.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-3">
                      {note.tags.map((tag) => <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-gray-500 border border-white/8">#{tag}</span>)}
                    </div>
                  )}
                  <p className="text-[10px] text-gray-700 mt-3 font-mono">{new Date(note.created_at).toUTCString().split(' ').slice(1, 5).join(' ')} UTC</p>
                </div>
              ))}
            </div>
          </div>
        ))
      )}

      {showForm && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowForm(false)} />
          <div className="relative w-full max-w-xl card-elevated rounded-2xl border border-white/10 shadow-2xl animate-slide-up">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
              <h3 className="text-sm font-semibold text-white">New Market Note</h3>
              <button onClick={() => setShowForm(false)} className="text-gray-500 hover:text-white"><X size={16} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-gray-600 uppercase tracking-wider block mb-1">Date</label>
                  <input type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500/50" />
                </div>
                <div>
                  <label className="text-[10px] text-gray-600 uppercase tracking-wider block mb-1">Sentiment</label>
                  <div className="flex gap-1">
                    {(['bullish', 'neutral', 'bearish'] as const).map((s) => (
                      <button key={s} type="button" onClick={() => setForm((f) => ({ ...f, sentiment: s }))}
                        className={`flex-1 py-2 rounded-lg text-[11px] font-medium border transition-colors capitalize ${form.sentiment === s ? sentimentColors[s] : 'text-gray-600 border-white/10'}`}>
                        {s === 'bullish' ? 'Bull' : s === 'bearish' ? 'Bear' : 'Ntrl'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div>
                <label className="text-[10px] text-gray-600 uppercase tracking-wider block mb-1">Title</label>
                <input required type="text" placeholder="Jun-11 Bias: DXY compression, watching $3,290 demand" value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-gold-500/50" />
              </div>
              <div>
                <label className="text-[10px] text-gray-600 uppercase tracking-wider block mb-1">Notes</label>
                <textarea required rows={5} placeholder="DXY at 104.32, real yields dipped to 1.82%…" value={form.body}
                  onChange={(e) => setForm((f) => ({ ...f, body: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-gold-500/50 resize-none" />
              </div>
              <div>
                <label className="text-[10px] text-gray-600 uppercase tracking-wider block mb-1">Tags</label>
                <div className="flex gap-2">
                  <input type="text" placeholder="dxy, cpi…" value={tagInput} onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTag(); } }}
                    className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-gold-500/50" />
                  <button type="button" onClick={addTag} className="text-xs px-3 py-2 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors">Add</button>
                </div>
                {form.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {form.tags.map((tag) => (
                      <span key={tag} className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded bg-white/5 text-gray-500 border border-white/8">
                        #{tag}<button type="button" onClick={() => setForm((f) => ({ ...f, tags: f.tags.filter((t) => t !== tag) }))} className="hover:text-red-400"><X size={9} /></button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2 rounded-lg border border-white/10 text-xs text-gray-400 hover:text-white transition-colors">Cancel</button>
                <button type="submit" disabled={saving} className="flex-1 py-2 rounded-lg bg-gold-500 text-black text-xs font-semibold hover:bg-gold-400 transition-colors disabled:opacity-50">{saving ? 'Saving…' : 'Save Note'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
