import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  signal?: 'bullish' | 'bearish' | 'neutral';
  description?: string;
  size?: 'sm' | 'md' | 'lg';
}

const signalColors = {
  bullish: 'text-green-400 bg-green-400/10 border-green-400/20',
  bearish: 'text-red-400 bg-red-400/10 border-red-400/20',
  neutral: 'text-gray-400 bg-gray-400/10 border-gray-400/20',
};

/**
 * Metric display card used across dashboard panels.
 */
export default function StatCard({
  label,
  value,
  change,
  changeType = 'neutral',
  signal,
  description,
  size = 'md',
}: StatCardProps) {
  return (
    <div className="card-dark rounded-xl p-4 hover:border-white/10 transition-all duration-200">
      <div className="flex items-start justify-between gap-2 mb-1">
        <p className="text-[11px] text-gray-500 uppercase tracking-wider font-medium">{label}</p>
        {signal && (
          <span className={`text-[10px] px-1.5 py-0.5 rounded border font-medium ${signalColors[signal]}`}>
            {signal === 'bullish' ? 'BULL' : signal === 'bearish' ? 'BEAR' : 'NTRL'}
          </span>
        )}
      </div>
      <p
        className={`font-mono font-semibold leading-none mb-1 ${
          size === 'lg' ? 'text-2xl' : size === 'md' ? 'text-xl' : 'text-base'
        } text-white`}
      >
        {value}
      </p>
      {change && (
        <div
          className={`flex items-center gap-1 text-[11px] font-mono ${
            changeType === 'positive'
              ? 'text-green-400'
              : changeType === 'negative'
              ? 'text-red-400'
              : 'text-gray-500'
          }`}
        >
          {changeType === 'positive' ? (
            <TrendingUp size={10} />
          ) : changeType === 'negative' ? (
            <TrendingDown size={10} />
          ) : (
            <Minus size={10} />
          )}
          {change}
        </div>
      )}
      {description && (
        <p className="text-[11px] text-gray-600 mt-2 leading-relaxed">{description}</p>
      )}
    </div>
  );
}
