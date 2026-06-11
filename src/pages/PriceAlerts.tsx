import { useState } from 'react';
import { Bell, BellOff, Plus, Trash2, X, RefreshCw, ChevronUp, ChevronDown } from 'lucide-react';
import { usePriceAlerts } from '../hooks/usePriceAlerts';
import { type NewPriceAlert } from '../lib/supabase';

const SPOT = 3324.50;

const typeColors: Record<string, string> = {
  support: 'text-green-400 bg-green-400/10 border-green-400/20',
  resistance: 'text-red-400 bg-red-400/10 border-red-400/20',
  poi: 'text-gold-400 bg-gold-500/10 border-gold-500/20',
  custom: 'text-gray-400 bg-gray-400/10 border-gray-400/20',
};

const emptyForm = (): NewPriceAlert => ({ price: SPOT, label: '', direction: 'above', type: 'custom', active: true });

export default function PriceAlerts() {
  const { alerts, loading, error, createAlert, dismissAlert, deleteAlert, refresh } = usePriceAlerts();
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<NewPriceAlert>(emptyForm());
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    await createAlert(form);
    setSaving(false);
    setForm(emptyForm());
    setShowForm(false);
  };

  const active = alerts.filter((a) => a.active);
  const triggered = alerts.filter((a) => !a.active);

  return (
    <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-5">
      {/* Spot + actions */}
      <div className="card-dark rounded-xl p-4 flex items-center justify-between">
        <div>
          <p className="text-[10px] text-gray-600 uppercase tracking-wider mb-0.5">XAU/USD Current Spot</p>
          <p className="font-mono text-2xl font-bold text-white">$3,324.50</p>
          <div className="flex items-center gap-1.5 mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-[10px] text-green-400">Live · COMEX</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={refresh} className="w-8 h-8 rounded flex items-center justify-center text-gray-500 hover:text-gray-200 hover:bg-white/5 transition-colors"><RefreshCw size={14} /></button>
          <button onClick={() => { setShowForm(true); setForm(emptyForm()); }}
            className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-gold-500 text-black font-semibold hover:bg-gold-400 transition-colors">
            <Plus size={13} /> New Alert
          </button>
        </div>
      </div>

      {error && <div className="text-xs text-red-400 bg-red-400/10 border border-red-400/20 rounded-lg px-4 py-3">DB Error: {error}</div>}

      {/* Ladder */}
      <div className="card-dark rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-white/5">
          <h3 className="text-sm font-semibold text-white">Alert Ladder</h3>
          <p className="text-[11px] text-gray-500">Active alerts relative to spot · hover to manage</p>
        </div>
        <div className="p-5">
          {loading ? (
            <div className="h-32 flex items-center justify-center text-gray-600 text-xs">Loading…</div>
          ) : active.length === 0 ? (
            <div className="h-24 flex flex-col items-center justify-center gap-2 text-gray-600">
              <Bell size={20} />
              <p className="text-xs">No active alerts — add one to monitor levels</p>
            </div>
          ) : (
            <div>
              {[...active].filter((a) => a.price > SPOT).sort((a, b) => a.price - b.price).map((alert) => (
                <AlertRow key={alert.id} alert={alert} spot={SPOT} onDismiss={dismissAlert} onDelete={deleteAlert} />
              ))}
              <div className="flex items-center gap-3 py-2.5 px-3 bg-gold-500/10 border border-gold-500/20 rounded-lg my-1">
                <span className="w-2 h-2 rounded-full bg-gold-400 animate-pulse-gold" />
                <span className="text-[11px] text-gray-400">SPOT</span>
                <span className="font-mono text-sm font-semibold text-gold-400 ml-auto">$3,324.50</span>
              </div>
              {[...active].filter((a) => a.price <= SPOT).sort((a, b) => b.price - a.price).map((alert) => (
                <AlertRow key={alert.id} alert={alert} spot={SPOT} onDismiss={dismissAlert} onDelete={deleteAlert} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Active table */}
      {active.length > 0 && (
        <AlertTable title="Active Alerts" alerts={active} onDismiss={dismissAlert} onDelete={deleteAlert} showDismiss />
      )}

      {/* Triggered */}
      {triggered.length > 0 && (
        <AlertTable title="Triggered / Dismissed" alerts={triggered} onDismiss={dismissAlert} onDelete={deleteAlert} showDismiss={false} />
      )}

      {/* Create modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setShowForm(false)} />
          <div className="relative w-full max-w-md card-elevated rounded-2xl border border-white/10 shadow-2xl animate-slide-up">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
              <h3 className="text-sm font-semibold text-white">New Price Alert</h3>
              <button onClick={() => setShowForm(false)} className="text-gray-500 hover:text-white"><X size={16} /></button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="text-[10px] text-gray-600 uppercase tracking-wider block mb-1">Alert Price</label>
                <input required type="number" step="0.01" min="1000" max="9999" value={form.price}
                  onChange={(e) => setForm((f) => ({ ...f, price: Number(e.target.value) }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm font-mono text-white focus:outline-none focus:border-gold-500/50" />
                <p className={`text-[10px] mt-1 font-mono ${form.price > SPOT ? 'text-red-400' : 'text-green-400'}`}>
                  {form.price > SPOT ? `+$${(form.price - SPOT).toFixed(2)} above spot` : `-$${(SPOT - form.price).toFixed(2)} below spot`}
                </p>
              </div>
              <div>
                <label className="text-[10px] text-gray-600 uppercase tracking-wider block mb-1">Label</label>
                <input required type="text" placeholder="H4 demand block, ATH resistance…" value={form.label}
                  onChange={(e) => setForm((f) => ({ ...f, label: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-xs text-white placeholder-gray-600 focus:outline-none focus:border-gold-500/50" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[10px] text-gray-600 uppercase tracking-wider block mb-1">Trigger When</label>
                  <div className="flex gap-1">
                    {(['above', 'below'] as const).map((d) => (
                      <button key={d} type="button" onClick={() => setForm((f) => ({ ...f, direction: d }))}
                        className={`flex-1 py-2 rounded-lg text-[11px] font-medium border transition-colors flex items-center justify-center gap-1 ${form.direction === d ? (d === 'above' ? 'bg-red-400/15 text-red-400 border-red-400/30' : 'bg-green-400/15 text-green-400 border-green-400/30') : 'text-gray-500 border-white/10'}`}>
                        {d === 'above' ? <ChevronUp size={11} /> : <ChevronDown size={11} />}{d}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="text-[10px] text-gray-600 uppercase tracking-wider block mb-1">Level Type</label>
                  <select value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value as NewPriceAlert['type'] }))}
                    className="w-full bg-surface-300 border border-white/10 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-gold-500/50 capitalize">
                    {(['support', 'resistance', 'poi', 'custom'] as const).map((t) => <option key={t} value={t} className="bg-surface-300">{t}</option>)}
                  </select>
                </div>
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowForm(false)} className="flex-1 py-2 rounded-lg border border-white/10 text-xs text-gray-400 hover:text-white transition-colors">Cancel</button>
                <button type="submit" disabled={saving} className="flex-1 py-2 rounded-lg bg-gold-500 text-black text-xs font-semibold hover:bg-gold-400 transition-colors disabled:opacity-50">{saving ? 'Saving…' : 'Set Alert'}</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function AlertRow({ alert, spot, onDismiss, onDelete }: {
  alert: ReturnType<typeof usePriceAlerts>['alerts'][number];
  spot: number;
  onDismiss: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  const isAbove = alert.price > spot;
  const pct = ((Math.abs(alert.price - spot) / spot) * 100).toFixed(2);
  return (
    <div className="flex items-center gap-3 py-2.5 px-3 rounded-lg mb-1 group hover:bg-white/[0.03] transition-colors">
      {isAbove ? <ChevronUp size={12} className="text-red-400" /> : <ChevronDown size={12} className="text-green-400" />}
      <span className={`font-mono text-sm font-semibold ${isAbove ? 'text-red-400' : 'text-green-400'}`}>${alert.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}</span>
      <span className="text-[11px] text-gray-400 flex-1 truncate">{alert.label}</span>
      <span className={`text-[10px] font-mono ${isAbove ? 'text-red-400/60' : 'text-green-400/60'}`}>{isAbove ? '+' : '-'}{pct}%</span>
      <span className={`text-[10px] px-1.5 py-0.5 rounded border flex-shrink-0 ${typeColors[alert.type]}`}>{alert.type}</span>
      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button onClick={() => onDismiss(alert.id)} className="w-5 h-5 flex items-center justify-center text-gray-600 hover:text-gold-400 transition-colors"><BellOff size={11} /></button>
        <button onClick={() => onDelete(alert.id)} className="w-5 h-5 flex items-center justify-center text-gray-600 hover:text-red-400 transition-colors"><Trash2 size={11} /></button>
      </div>
    </div>
  );
}

function AlertTable({ title, alerts, onDismiss, onDelete, showDismiss }: {
  title: string; alerts: ReturnType<typeof usePriceAlerts>['alerts'];
  onDismiss: (id: string) => void; onDelete: (id: string) => void; showDismiss: boolean;
}) {
  return (
    <div className="card-dark rounded-xl overflow-hidden">
      <div className="px-5 py-4 border-b border-white/5 flex items-center justify-between">
        <h3 className="text-sm font-semibold text-white">{title}</h3>
        <span className="text-[10px] text-gray-600 font-mono">{alerts.length} alert{alerts.length !== 1 ? 's' : ''}</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-[12px]">
          <thead><tr className="border-b border-white/5">
            {['Price', 'Label', 'Direction', 'Type', 'Date', ''].map((h) => (
              <th key={h} className="text-left text-[10px] text-gray-600 uppercase tracking-wider px-4 py-3 font-medium">{h}</th>
            ))}
          </tr></thead>
          <tbody className="divide-y divide-white/5">
            {alerts.map((a) => (
              <tr key={a.id} className="hover:bg-white/[0.02] transition-colors">
                <td className="px-4 py-3 font-mono font-semibold text-white">${a.price.toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                <td className="px-4 py-3 text-gray-300 max-w-[160px] truncate">{a.label}</td>
                <td className="px-4 py-3">
                  <span className={`flex items-center gap-1 text-[11px] ${a.direction === 'above' ? 'text-red-400' : 'text-green-400'}`}>
                    {a.direction === 'above' ? <ChevronUp size={11} /> : <ChevronDown size={11} />}{a.direction}
                  </span>
                </td>
                <td className="px-4 py-3"><span className={`text-[10px] px-1.5 py-0.5 rounded border ${typeColors[a.type]}`}>{a.type}</span></td>
                <td className="px-4 py-3 font-mono text-gray-600 text-[10px]">{new Date(a.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    {showDismiss && <button onClick={() => onDismiss(a.id)} className="w-6 h-6 flex items-center justify-center text-gray-600 hover:text-gold-400 transition-colors"><BellOff size={12} /></button>}
                    <button onClick={() => onDelete(a.id)} className="w-6 h-6 flex items-center justify-center text-gray-600 hover:text-red-400 transition-colors"><Trash2 size={12} /></button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
