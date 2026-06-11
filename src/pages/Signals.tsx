import { useState } from 'react';
import { TrendingUp, Target, Shield, AlertTriangle, CheckCircle, XCircle, Clock, Plus, X, Trash2, RefreshCw } from 'lucide-react';
import { useTradeIdeas } from '../hooks/useTradeIdeas';
import { type NewTradeIdea } from '../lib/supabase';

type FilterStatus = 'all' | 'active' | 'closed' | 'invalidated';

const convictionColor = (c: number) => c >= 70 ? 'text-green-400' : c >= 50 ? 'text-gold-400' : 'text-red-400';

const statusIcon = (status: string) => {
  if (status === 'active') return <Clock size={12} className="text-gold-400" />;
  if (status === 'closed') return <CheckCircle size={12} className="text-green-400" />;
  return <XCircle size={12} className="text-red-400" />;
};

const emptyForm = (): NewTradeIdea => ({
  title: '', direction: 'LONG', entry_zone: '', stop_loss: '', target_1: '', target_2: '',
  rr: '', thesis: '', catalyst: '', timeframe: 'H4–Daily', conviction: 65, status: 'active', pnl: null, tags: [],
});

export default function Signals() {
  const { ideas, loading, error, createIdea, updateIdea, deleteIdea, refresh } = useTradeIdeas();
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [selected, setSelected] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<NewTradeIdea>(emptyForm());
  const [saving, setSaving] = useState(false);
  const [tagInput, setTagInput] = useState('');

  const filtered = filter === 'all' ? ideas : ideas.filter((t) => t.status === filter);
  const selectedIdea = ideas.find((t) => t.id === selected) ?? filtered[0] ?? null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    const result = await createIdea(form);
    setSaving(false);
    if (result) { setForm(emptyForm()); setTagInput(''); setShowForm(false); setSelected(result.id); }
  };

  const addTag = () => {
    const tag = tagInput.trim().toLowerCase().replace(/\s+/g, '-');
    if (tag && !form.tags.includes(tag)) setForm((f) => ({ ...f, tags: [...f.tags, tag] }));
    setTagInput('');
  };

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-5">
      {/* Top bar */}
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div className="flex gap-1 bg-surface-300 p-1 rounded-lg border border-white/5 flex-wrap">
          {(['all', 'active', 'closed', 'invalidated'] as FilterStatus[]).map((f) => (
            <button key={f} onClick={() => setFilter(f)}
              className={`text-xs px-2.5 py-1.5 rounded transition-colors capitalize ${filter === f ? 'bg-gold-500/20 text-gold-400 border border-gold-500/30' : 'text-gray-500 hover:text-gray-300'}`}>
              {f} ({f === 'all' ? ideas.length : ideas.filter((i) => i.status === f).length})
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button onClick={refresh} className="w-8 h-8 rounded flex items-center justify-center text-gray-500 hover:text-gray-200 hover:bg-white/5 transition-colors">
            <RefreshCw size={14} />
          </button>
          <button onClick={() => { setShowForm(true); setForm(emptyForm()); setTagInput(''); }}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-gold-500 text-black font-semibold hover:bg-gold-400 transition-colors">
            <Plus size={13} /> New Idea
          </button>
        </div>
      </div>

      {error && <div className="text-xs text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-3">DB Error: {error}</div>}

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* List */}
        <div className="lg:col-span-2 space-y-3">
          {loading ? (
            [1,2,3].map((i) => (
              <div key={i} className="card-dark rounded-xl p-4 animate-pulse">
                <div className="h-3 bg-white/10 rounded w-1/3 mb-2" />
                <div className="h-3 bg-white/5 rounded w-full mb-1" />
                <div className="h-3 bg-white/5 rounded w-3/4" />
              </div>
            ))
          ) : filtered.length === 0 ? (
            <div className="card-dark rounded-xl p-8 flex flex-col items-center justify-center text-center gap-3">
              <p className="text-gray-600 text-sm">No ideas yet</p>
              <button onClick={() => setShowForm(true)} className="text-xs text-gold-400 hover:text-gold-300 transition-colors">+ Add your first trade idea</button>
            </div>
          ) : filtered.map((idea) => (
            <button key={idea.id} onClick={() => setSelected(idea.id)}
              className={`w-full text-left rounded-xl p-4 transition-all duration-150 ${(selected ?? filtered[0]?.id) === idea.id ? 'gradient-gold-border' : 'card-dark hover:border-white/10'}`}>
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={`text-[11px] px-2 py-0.5 rounded font-semibold border ${idea.direction === 'LONG' ? 'bg-green-400/10 text-green-400 border-green-400/20' : 'bg-red-400/10 text-red-400 border-red-400/20'}`}>{idea.direction}</span>
                  <span className="text-[10px] font-mono text-gray-500 truncate max-w-[100px]">{idea.title}</span>
                </div>
                <div className="flex items-center gap-1">
                  {statusIcon(idea.status)}
                  <span className={`text-[10px] font-mono capitalize ${idea.status === 'active' ? 'text-gold-400' : idea.status === 'closed' ? 'text-green-400' : 'text-red-400'}`}>{idea.status}</span>
                </div>
              </div>
              <p className="text-[11px] text-gray-300 leading-relaxed mb-3 line-clamp-2">{idea.thesis}</p>
              <div className="flex items-center gap-3 text-[10px] font-mono">
                <span className="text-gray-600">Entry</span>
                <span className="text-white">{idea.entry_zone}</span>
                <span className="text-gray-600 ml-auto">R:R</span>
                <span className="text-gold-400">{idea.rr}</span>
                <span className={`ml-1 ${convictionColor(idea.conviction)}`}>{idea.conviction}%</span>
              </div>
              {idea.pnl && <div className={`mt-2 text-[10px] font-mono ${idea.pnl.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>PnL: {idea.pnl}</div>}
            </button>
          ))}
        </div>

        {/* Detail */}
        <div className="lg:col-span-3 space-y-4">
          {selectedIdea ? (
            <IdeaDetail idea={selectedIdea}
              onStatusChange={(id, status) => updateIdea(id, { status })}
              onPnlSave={(id, pnl) => updateIdea(id, { pnl, status: 'closed' })}
              onDelete={deleteIdea} />
          ) : (
            <div className="card-dark rounded-xl p-8 flex items-center justify-center text-gray-600 text-sm">Select an idea to view details</div>
          )}
        </div>
      </div>

      {/* Risk framework */}
      <div className="card-dark rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-white/5">
          <h3 className="text-sm font-semibold text-white">Position Sizing · Risk Framework</h3>
          <p className="text-[11px] text-gray-500">Kelly Criterion + Fixed-Fractional · 0.5% NAV cap</p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-white/5">
          {[
            { label: 'Kelly Fraction', value: '2.8%', note: 'At 55% win-rate, 2.5 R:R avg' },
            { label: 'Fixed-Fractional', value: '0.5% NAV', note: 'Cap per idea regardless of conviction' },
            { label: 'Portfolio Heat', value: '2.0% max', note: 'Circuit breaker across all open ideas' },
            { label: 'Invalidation', value: '1H Close', note: 'Wick through stop ≠ invalidation' },
          ].map((m, i) => (
            <div key={i} className="px-5 py-4">
              <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-1">{m.label}</p>
              <p className="font-mono text-lg font-semibold text-white mb-0.5">{m.value}</p>
              <p className="text-[10px] text-gray-600">{m.note}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowForm(false)} />
          <div className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto card-elevated rounded-2xl border border-white/10 shadow-2xl animate-slide-up">
            <div className="sticky top-0 flex items-center justify-between px-6 py-4 border-b border-white/5 bg-surface-200 rounded-t-2xl z-10">
              <h3 className="text-sm font-semibold text-white">New Trade Idea</h3>
              <button onClick={() => setShowForm(false)} className="text-gray-500 hover:text-white"><X size={16} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="text-[10px] text-gray-600 uppercase tracking-wider block mb-1">Direction</label>
                  <div className="flex gap-1">
                    {(['LONG', 'SHORT'] as const).map((d) => (
                      <button key={d} type="button" onClick={() => setForm((f) => ({ ...f, direction: d }))}
                        className={`flex-1 py-2 rounded-lg text-xs font-semibold border transition-colors ${form.direction === d ? (d === 'LONG' ? 'bg-green-400/15 text-green-400 border-green-400/30' : 'bg-red-400/15 text-red-400 border-red-400/30') : 'text-gray-500 border-white/10'}`}>
                        {d}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="col-span-2">
                  <label className="text-[10px] text-gray-600 uppercase tracking-wider block mb-1">Title</label>
                  <input required type="text" placeholder="LONG retest $3,290 demand" value={form.title}
                    onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-gold-500/50" />
                </div>
              </div>
              <div>
                <label className="text-[10px] text-gray-600 uppercase tracking-wider block mb-1">Macro Thesis</label>
                <textarea required rows={3} placeholder="DXY breakdown + declining real yields → XAUUSD retest ATH" value={form.thesis}
                  onChange={(e) => setForm((f) => ({ ...f, thesis: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-gold-500/50 resize-none" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Catalyst', key: 'catalyst' as const, ph: 'DXY weakness + Fed pivot Q4-26' },
                  { label: 'Timeframe', key: 'timeframe' as const, ph: 'H4–Daily' },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="text-[10px] text-gray-600 uppercase tracking-wider block mb-1">{f.label}</label>
                    <input type="text" placeholder={f.ph} value={form[f.key]}
                      onChange={(e) => setForm((prev) => ({ ...prev, [f.key]: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-gold-500/50" />
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { label: 'Entry Zone', key: 'entry_zone' as const, ph: '$3,290–3,305' },
                  { label: 'Stop Loss', key: 'stop_loss' as const, ph: '$3,248 (1H close)' },
                  { label: 'Target 1', key: 'target_1' as const, ph: '$3,380' },
                  { label: 'Target 2', key: 'target_2' as const, ph: '$3,450' },
                ].map((f) => (
                  <div key={f.key}>
                    <label className="text-[10px] text-gray-600 uppercase tracking-wider block mb-1">{f.label}</label>
                    <input required type="text" placeholder={f.ph} value={form[f.key]}
                      onChange={(e) => setForm((prev) => ({ ...prev, [f.key]: e.target.value }))}
                      className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white placeholder-gray-600 focus:outline-none focus:border-gold-500/50" />
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-gray-600 uppercase tracking-wider block mb-1">R:R Ratio</label>
                  <input required type="text" placeholder="1:2.8" value={form.rr}
                    onChange={(e) => setForm((f) => ({ ...f, rr: e.target.value }))}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs font-mono text-white placeholder-gray-600 focus:outline-none focus:border-gold-500/50" />
                </div>
                <div>
                  <label className="text-[10px] text-gray-600 uppercase tracking-wider block mb-1">
                    Conviction: <span className={`font-mono ${convictionColor(form.conviction)}`}>{form.conviction}%</span>
                  </label>
                  <input type="range" min={10} max={95} step={5} value={form.conviction}
                    onChange={(e) => setForm((f) => ({ ...f, conviction: Number(e.target.value) }))}
                    className="w-full accent-gold-500 mt-2" />
                </div>
              </div>
              <div>
                <label className="text-[10px] text-gray-600 uppercase tracking-wider block mb-1">Tags</label>
                <div className="flex gap-2">
                  <input type="text" placeholder="macro, liquidity…" value={tagInput} onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addTag(); } }}
                    className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-gold-500/50" />
                  <button type="button" onClick={addTag} className="text-xs px-3 py-2 rounded-lg bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-colors">Add</button>
                </div>
                {form.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {form.tags.map((tag) => (
                      <span key={tag} className="flex items-center gap-1 text-[10px] px-2 py-0.5 rounded bg-gold-500/10 text-gold-400 border border-gold-500/20">
                        {tag}
                        <button type="button" onClick={() => setForm((f) => ({ ...f, tags: f.tags.filter((t) => t !== tag) }))} className="hover:text-red-400"><X size={9} /></button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2 rounded-lg border border-white/10 text-xs text-gray-400 hover:text-white transition-colors">Cancel</button>
                <button type="submit" disabled={saving} className="flex-1 py-2 rounded-lg bg-gold-500 text-black text-xs font-semibold hover:bg-gold-400 transition-colors disabled:opacity-50">{saving ? 'Saving…' : 'Save Idea'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function IdeaDetail({ idea, onStatusChange, onPnlSave, onDelete }: {
  idea: ReturnType<typeof useTradeIdeas>['ideas'][number];
  onStatusChange: (id: string, status: 'active' | 'closed' | 'invalidated') => Promise<void>;
  onPnlSave: (id: string, pnl: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}) {
  const [pnlInput, setPnlInput] = useState(idea.pnl ?? '');
  const [showPnl, setShowPnl] = useState(false);

  return (
    <>
      <div className="card-dark rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-white/5 flex items-start justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className={`text-xs px-2.5 py-1 rounded font-semibold border ${idea.direction === 'LONG' ? 'bg-green-400/10 text-green-400 border-green-400/20' : 'bg-red-400/10 text-red-400 border-red-400/20'}`}>{idea.direction} XAU/USD</span>
              <span className="text-[11px] font-mono text-gray-500">{idea.title}</span>
            </div>
            <p className="text-[11px] text-gray-500 font-mono">{new Date(idea.created_at).toUTCString().split(' ').slice(1, 5).join(' ')} UTC</p>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-sm font-mono font-semibold ${convictionColor(idea.conviction)}`}>{idea.conviction}%</span>
            <button onClick={() => onDelete(idea.id)} className="w-7 h-7 flex items-center justify-center text-gray-600 hover:text-red-400 transition-colors"><Trash2 size={13} /></button>
          </div>
        </div>
        <div className="px-5 py-4">
          <p className="text-[11px] text-gray-600 uppercase tracking-wider mb-2 font-medium">Thesis</p>
          <p className="text-sm text-gray-200 leading-relaxed mb-4">{idea.thesis}</p>
          {idea.catalyst && <>
            <p className="text-[11px] text-gray-600 uppercase tracking-wider mb-1 font-medium">Catalyst</p>
            <p className="text-[12px] text-gray-300 mb-3">{idea.catalyst} · {idea.timeframe}</p>
          </>}
          {idea.tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">{idea.tags.map((tag) => <span key={tag} className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-gray-400 border border-white/8">{tag}</span>)}</div>
          )}
        </div>
      </div>

      <div className="card-dark rounded-xl p-5">
        <p className="text-[11px] text-gray-600 uppercase tracking-wider mb-3 font-medium">Execution</p>
        <div className="space-y-2.5">
          {[
            { icon: <Target size={14} className="text-gold-400" />, label: 'Entry Zone', value: idea.entry_zone, color: 'text-white' },
            { icon: <Shield size={14} className="text-red-400" />, label: 'Stop Loss', value: idea.stop_loss, color: 'text-red-400' },
            { icon: <TrendingUp size={14} className="text-green-400" />, label: 'Target 1', value: idea.target_1, color: 'text-green-400' },
            { icon: <TrendingUp size={14} className="text-green-400" />, label: 'Target 2', value: idea.target_2, color: 'text-green-400' },
          ].map((row, i) => (
            <div key={i} className="flex items-center gap-3 p-2.5 bg-white/[0.02] rounded-lg">
              {row.icon}
              <span className="text-[11px] text-gray-500 w-20 flex-shrink-0">{row.label}</span>
              <span className={`font-mono text-sm ${row.color}`}>{row.value}</span>
            </div>
          ))}
          <div className="flex items-center justify-between p-2.5 bg-gold-500/5 rounded-lg border border-gold-500/10">
            <span className="text-[11px] text-gray-500">Risk:Reward</span>
            <span className="font-mono text-base font-bold text-gold-400">{idea.rr}</span>
          </div>
        </div>
      </div>

      {idea.status === 'active' && (
        <div className="card-dark rounded-xl p-4">
          <p className="text-[11px] text-gray-600 uppercase tracking-wider mb-3 font-medium">Update Status</p>
          <div className="flex gap-2 flex-wrap">
            <button onClick={() => onStatusChange(idea.id, 'invalidated')} className="text-xs px-3 py-1.5 rounded-lg border border-red-400/20 text-red-400 hover:bg-red-400/10 transition-colors">Mark Invalidated</button>
            <button onClick={() => setShowPnl(!showPnl)} className="text-xs px-3 py-1.5 rounded-lg border border-green-400/20 text-green-400 hover:bg-green-400/10 transition-colors">Close Trade</button>
          </div>
          {showPnl && (
            <div className="mt-3 flex gap-2">
              <input type="text" placeholder="+$45.20 (+1.37%)" value={pnlInput} onChange={(e) => setPnlInput(e.target.value)}
                className="flex-1 bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-gold-500/50" />
              <button onClick={() => { onPnlSave(idea.id, pnlInput); setShowPnl(false); }} className="text-xs px-3 py-1.5 rounded-lg bg-green-400/20 text-green-400 hover:bg-green-400/30 transition-colors">Save</button>
            </div>
          )}
        </div>
      )}

      {idea.pnl && (
        <div className={`card-dark rounded-xl p-4 border-l-2 ${idea.pnl.startsWith('+') ? 'border-green-400' : 'border-red-400'}`}>
          <p className="text-[11px] text-gray-600 uppercase tracking-wider mb-1 font-medium">Closed Result</p>
          <p className={`font-mono text-lg font-semibold ${idea.pnl.startsWith('+') ? 'text-green-400' : 'text-red-400'}`}>{idea.pnl}</p>
        </div>
      )}

      <div className="card-dark rounded-xl p-4 border-l-2 border-yellow-500/40">
        <div className="flex gap-2">
          <AlertTriangle size={14} className="text-yellow-500 flex-shrink-0 mt-0.5" />
          <p className="text-[11px] text-gray-500 leading-relaxed">Educational framework only. Not financial advice. All trade ideas are analytical models, not recommendations to buy or sell.</p>
        </div>
      </div>
    </>
  );
}
