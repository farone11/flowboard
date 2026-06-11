import { useState } from 'react';
import {
  BarChart3, TrendingUp, Globe, BookOpen, Coffee,
  ChevronLeft, ChevronRight, Activity, Layers, Bell,
  NotebookPen, Calendar, X,
} from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
}

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  mobileOpen: boolean;
  onMobileClose: () => void;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <BarChart3 size={18} /> },
  { id: 'analysis', label: 'Market Analysis', icon: <TrendingUp size={18} /> },
  { id: 'signals', label: 'Trade Ideas', icon: <Activity size={18} /> },
  { id: 'macro', label: 'Macro Data', icon: <Globe size={18} /> },
  { id: 'positioning', label: 'Positioning', icon: <Layers size={18} /> },
  { id: 'journal', label: 'Journal', icon: <NotebookPen size={18} /> },
  { id: 'alerts', label: 'Price Alerts', icon: <Bell size={18} /> },
  { id: 'calendar', label: 'Event Calendar', icon: <Calendar size={18} /> },
  { id: 'education', label: 'Framework', icon: <BookOpen size={18} /> },
];

/**
 * Sidebar navigation.
 * Desktop: collapsible icon/full mode.
 * Mobile: slide-in drawer from left, dismissible.
 */
export default function Sidebar({ activeTab, onTabChange, mobileOpen, onMobileClose }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  const handleNav = (id: string) => {
    onTabChange(id);
    onMobileClose();
  };

  const sidebarContent = (isMobile = false) => (
    <aside className={`flex flex-col h-full bg-surface-300 border-r border-white/5 transition-all duration-300 ${isMobile ? 'w-64' : (collapsed ? 'w-16' : 'w-56')}`}>
      {/* Logo */}
      <div className="flex items-center justify-between px-4 py-5 border-b border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gold-500 flex items-center justify-center flex-shrink-0">
            <Coffee size={16} className="text-black" />
          </div>
          {(!collapsed || isMobile) && (
            <div className="overflow-hidden">
              <p className="font-serif font-semibold text-sm text-gold-400 leading-tight whitespace-nowrap">Market Analysis</p>
              <p className="text-[10px] text-gray-500 whitespace-nowrap tracking-widest uppercase">Cafe</p>
            </div>
          )}
        </div>
        {isMobile && (
          <button onClick={onMobileClose} className="text-gray-500 hover:text-white transition-colors ml-2">
            <X size={16} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-0.5 overflow-y-auto">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNav(item.id)}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-150 group ${
              activeTab === item.id
                ? 'bg-gold-500/10 text-gold-400 border border-gold-500/20'
                : 'text-gray-400 hover:text-gray-200 hover:bg-white/5'
            }`}
          >
            <span className={`flex-shrink-0 ${activeTab === item.id ? 'text-gold-400' : 'text-gray-500 group-hover:text-gray-300'}`}>
              {item.icon}
            </span>
            {(!collapsed || isMobile) && (
              <span className="whitespace-nowrap overflow-hidden text-ellipsis text-[13px]">{item.label}</span>
            )}
            {(!collapsed || isMobile) && activeTab === item.id && (
              <span className="ml-auto w-1.5 h-1.5 rounded-full bg-gold-400" />
            )}
          </button>
        ))}
      </nav>

      {/* Market status */}
      {(!collapsed || isMobile) && (
        <div className="px-4 py-3 border-t border-white/5">
          <div className="flex items-center gap-2 mb-1">
            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
            <span className="text-[10px] text-green-400 uppercase tracking-widest font-medium">Market Open</span>
          </div>
          <p className="text-[10px] text-gray-600">COMEX · {new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</p>
        </div>
      )}

      {/* Collapse toggle (desktop only) */}
      {!isMobile && (
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="flex items-center justify-center h-10 border-t border-white/5 text-gray-600 hover:text-gray-300 transition-colors"
        >
          {collapsed ? <ChevronRight size={14} /> : <ChevronLeft size={14} />}
        </button>
      )}
    </aside>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden md:flex h-screen flex-shrink-0">
        {sidebarContent(false)}
      </div>

      {/* Mobile drawer overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={onMobileClose}
          />
          {/* Drawer — slides in from left */}
          <div className="relative z-50 animate-slide-right h-full">
            {sidebarContent(true)}
          </div>
        </div>
      )}
    </>
  );
}
