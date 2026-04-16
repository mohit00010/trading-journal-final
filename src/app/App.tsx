import { useState } from 'react';
import { Calendar, Plus, BarChart3 } from 'lucide-react';
import { Login } from './components/Login';
import { Register } from './components/Register';
import { CalendarView } from './components/CalendarView';
import { AddTrade } from './components/AddTrade';
import { TradeDetailsModal } from './components/TradeDetailsModal';
import { Summary } from './components/Summary';

interface Trade {
  date: Date;
  trades: number;
  pnl: number;
  notes: string;
}

type AuthView = 'login' | 'register' | 'app';
type AppTab = 'calendar' | 'add' | 'summary';

export default function App() {
  const [authView, setAuthView] = useState<AuthView>('login');
  const [currentTab, setCurrentTab] = useState<AppTab>('calendar');
  const [trades, setTrades] = useState<Trade[]>([
    {
      date: new Date(2026, 3, 7),
      trades: 3,
      pnl: 450.75,
      notes: 'Great momentum trading session. Followed the plan perfectly.',
    },
    {
      date: new Date(2026, 3, 8),
      trades: 5,
      pnl: -125.50,
      notes: 'Overtraded after first loss. Need better discipline.',
    },
    {
      date: new Date(2026, 3, 9),
      trades: 2,
      pnl: 875.25,
      notes: 'Caught the breakout on tech stocks. Excellent R:R.',
    },
    {
      date: new Date(2026, 3, 10),
      trades: 4,
      pnl: 220.00,
      notes: 'Choppy market but stayed patient.',
    },
    {
      date: new Date(2026, 3, 11),
      trades: 1,
      pnl: -340.00,
      notes: 'Stopped out early. Market reversed later.',
    },
  ]);
  const [selectedTrade, setSelectedTrade] = useState<Trade | null>(null);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);

  const handleLogin = () => {
    setAuthView('app');
  };

  const handleRegister = () => {
    setAuthView('app');
  };

  const handleAddTrade = (trade: Trade) => {
    setTrades([...trades, trade]);
  };

  const handleDeleteTrade = () => {
    if (selectedTrade) {
      setTrades(trades.filter((t) => t !== selectedTrade));
      setSelectedTrade(null);
    }
  };

  const handleDayClick = (trade: Trade | null, date: Date) => {
    if (trade) {
      setSelectedTrade(trade);
    }
    setSelectedDate(date);
  };

  // Auth views
  if (authView === 'login') {
    return <Login onLogin={handleLogin} onSwitchToRegister={() => setAuthView('register')} />;
  }

  if (authView === 'register') {
    return <Register onRegister={handleRegister} onSwitchToLogin={() => setAuthView('login')} />;
  }

  // Main app
  return (
    <div className="min-h-screen w-full bg-[#0d0f14] relative overflow-hidden">
      {/* Background grid pattern */}
      <div className="fixed inset-0 bg-[linear-gradient(rgba(0,200,120,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,200,120,0.02)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

      {/* Glow effect */}
      <div className="fixed top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#00c878] opacity-5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header with Tabs */}
        <div className="w-full max-w-[520px] mx-auto px-4 pt-8 pb-4">
          <div className="bg-[#0d0f14] border border-[#1e2230] rounded-2xl p-2 shadow-[0_0_50px_rgba(0,200,120,0.05)]">
            <div className="flex gap-2">
              <button
                onClick={() => setCurrentTab('calendar')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm uppercase tracking-wider transition-all duration-200 ${
                  currentTab === 'calendar'
                    ? 'bg-[#00c878] text-[#0d0f14] shadow-[0_0_20px_rgba(0,200,120,0.3)]'
                    : 'text-[#6b7280] hover:text-[#e8e9ed] hover:bg-[#1e2230]'
                }`}
              >
                <Calendar className="w-4 h-4" />
                <span className="hidden sm:inline">Calendar</span>
              </button>
              <button
                onClick={() => setCurrentTab('add')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm uppercase tracking-wider transition-all duration-200 ${
                  currentTab === 'add'
                    ? 'bg-[#00c878] text-[#0d0f14] shadow-[0_0_20px_rgba(0,200,120,0.3)]'
                    : 'text-[#6b7280] hover:text-[#e8e9ed] hover:bg-[#1e2230]'
                }`}
              >
                <Plus className="w-4 h-4" />
                <span className="hidden sm:inline">Add Trade</span>
              </button>
              <button
                onClick={() => setCurrentTab('summary')}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm uppercase tracking-wider transition-all duration-200 ${
                  currentTab === 'summary'
                    ? 'bg-[#00c878] text-[#0d0f14] shadow-[0_0_20px_rgba(0,200,120,0.3)]'
                    : 'text-[#6b7280] hover:text-[#e8e9ed] hover:bg-[#1e2230]'
                }`}
              >
                <BarChart3 className="w-4 h-4" />
                <span className="hidden sm:inline">Summary</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 w-full px-4 pb-8">
          {currentTab === 'calendar' && (
            <CalendarView trades={trades} onDayClick={handleDayClick} />
          )}
          {currentTab === 'add' && <AddTrade onAddTrade={handleAddTrade} />}
          {currentTab === 'summary' && <Summary trades={trades} currentDate={new Date()} />}
        </div>

        {/* Watermark */}
        <div className="w-full text-center py-4">
          <p className="text-[10px] text-[#6b7280] uppercase tracking-wider opacity-50">
            © 2026 Trading Journal
          </p>
        </div>
      </div>

      {/* Trade Details Modal */}
      {selectedTrade && (
        <TradeDetailsModal
          trade={selectedTrade}
          onClose={() => setSelectedTrade(null)}
          onDelete={handleDeleteTrade}
        />
      )}
    </div>
  );
}