import { useState } from 'react';
import Sidebar from './components/Sidebar';
import TickerBar from './components/TickerBar';
import Header from './components/Header';
import Footer from './components/Footer';
import Disclaimer from './components/Disclaimer';
import Dashboard from './pages/Dashboard';
import MarketAnalysis from './pages/MarketAnalysis';
import Signals from './pages/Signals';
import MacroData from './pages/MacroData';
import Positioning from './pages/Positioning';
import Journal from './pages/Journal';
import PriceAlerts from './pages/PriceAlerts';
import EventCalendar from './pages/EventCalendar';
import Education from './pages/Education';

const pageMeta: Record<string, { title: string; subtitle: string }> = {
  dashboard: { title: 'Dashboard', subtitle: 'XAUUSD · Institutional Overview · Jun-11 2026' },
  analysis: { title: 'Market Analysis', subtitle: 'Liquidity Map · Structure Bias · Chart' },
  signals: { title: 'Trade Ideas', subtitle: 'Supabase Persisted · Educational Only' },
  macro: { title: 'Macro Data', subtitle: 'DXY · Real Yields · COT · ETF Flows · Central Banks' },
  positioning: { title: 'Positioning', subtitle: 'COMEX OI · COT Breakdown · Options Strikes' },
  journal: { title: 'Market Journal', subtitle: 'Supabase Persisted · Daily Bias Notes' },
  alerts: { title: 'Price Alerts', subtitle: 'Supabase Persisted · Level Monitoring · XAU/USD' },
  calendar: { title: 'Event Calendar', subtitle: 'High-Impact Catalyst Schedule · Gold Bias Notes' },
  education: { title: 'Framework', subtitle: 'Institutional Analysis Methodology · Risk Protocol' },
};

/**
 * Root application shell with sidebar navigation, mobile drawer, and responsive layout.
 */
export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const meta = pageMeta[activeTab] ?? pageMeta.dashboard;

  return (
    <>
      <Disclaimer />
      <div className="flex h-screen bg-surface-500 text-gray-200 overflow-hidden">
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          mobileOpen={mobileMenuOpen}
          onMobileClose={() => setMobileMenuOpen(false)}
        />

        <div className="flex-1 flex flex-col overflow-hidden min-w-0">
          <TickerBar />
          <Header
            title={meta.title}
            subtitle={meta.subtitle}
            onMenuToggle={() => setMobileMenuOpen(true)}
          />

          <main className="flex-1 overflow-hidden flex flex-col min-h-0">
            {activeTab === 'dashboard' && <Dashboard />}
            {activeTab === 'analysis' && <MarketAnalysis />}
            {activeTab === 'signals' && <Signals />}
            {activeTab === 'macro' && <MacroData />}
            {activeTab === 'positioning' && <Positioning />}
            {activeTab === 'journal' && <Journal />}
            {activeTab === 'alerts' && <PriceAlerts />}
            {activeTab === 'calendar' && <EventCalendar />}
            {activeTab === 'education' && <Education />}
          </main>

          <Footer />
        </div>
      </div>
    </>
  );
}
