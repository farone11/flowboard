import { Bell, RefreshCw, Clock, Menu } from 'lucide-react';

interface HeaderProps {
  title: string;
  subtitle?: string;
  onMenuToggle: () => void;
}

/**
 * Top header bar with mobile menu toggle, page title, and action buttons.
 */
export default function Header({ title, subtitle, onMenuToggle }: HeaderProps) {
  const now = new Date();
  const utcTime = now.toUTCString().split(' ').slice(1, 5).join(' ');

  return (
    <header className="h-14 flex items-center justify-between px-4 md:px-6 border-b border-white/5 bg-surface-400/50 backdrop-blur-sm flex-shrink-0">
      <div className="flex items-center gap-3">
        {/* Mobile hamburger */}
        <button
          onClick={onMenuToggle}
          className="md:hidden w-8 h-8 rounded flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
        >
          <Menu size={18} />
        </button>
        <div>
          <h1 className="text-sm font-semibold text-white leading-tight">{title}</h1>
          {subtitle && <p className="text-[10px] text-gray-500 hidden sm:block">{subtitle}</p>}
        </div>
      </div>
      <div className="flex items-center gap-2 md:gap-3">
        <div className="hidden sm:flex items-center gap-1.5 text-[11px] text-gray-500">
          <Clock size={11} />
          <span className="font-mono">{utcTime}</span>
        </div>
        <button className="w-7 h-7 rounded flex items-center justify-center text-gray-500 hover:text-gray-200 hover:bg-white/5 transition-colors">
          <RefreshCw size={14} />
        </button>
        <button className="w-7 h-7 rounded flex items-center justify-center text-gray-500 hover:text-gray-200 hover:bg-white/5 transition-colors relative">
          <Bell size={14} />
          <span className="absolute top-1 right-1 w-1.5 h-1.5 rounded-full bg-gold-400" />
        </button>
        <div className="w-7 h-7 rounded-full bg-gold-500/20 flex items-center justify-center text-[11px] font-semibold text-gold-400 border border-gold-500/30">
          QA
        </div>
      </div>
    </header>
  );
}
