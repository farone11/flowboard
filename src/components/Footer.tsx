import { Coffee, AlertTriangle } from 'lucide-react';

/**
 * Persistent footer bar with disclaimer note and author credits.
 */
export default function Footer() {
  return (
    <footer className="flex-shrink-0 flex items-center justify-between px-5 py-2 bg-surface-400 border-t border-white/5 text-[10px]">
      <div className="flex items-center gap-1.5 text-gray-700">
        <AlertTriangle size={9} className="text-yellow-600" />
        <span>For educational purposes only. Not financial advice. Trading involves substantial risk.</span>
      </div>
      <div className="flex items-center gap-2 text-gray-600">
        <Coffee size={9} className="text-gold-600" />
        <span>Market Analysis Cafe</span>
        <span className="text-gray-700">·</span>
        <span className="text-gray-500">
          Authors: <span className="text-gray-400 font-medium">Setiawan F</span>
          <span className="text-gray-700 mx-1">|</span>
          <span className="text-gray-400 font-medium">Selviana R</span>
        </span>
        <span className="text-gray-700">·</span>
        <span className="text-gray-700">{new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
