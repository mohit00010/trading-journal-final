import { useState } from 'react';
import { format } from 'date-fns';

interface Trade {
  date: Date;
  trades: number;
  pnl: number;
  notes: string;
}

interface AddTradeProps {
  onAddTrade: (trade: Trade) => void;
}

export function AddTrade({ onAddTrade }: AddTradeProps) {
  const [date, setDate] = useState(format(new Date(), 'yyyy-MM-dd'));
  const [trades, setTrades] = useState('');
  const [pnl, setPnl] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!date || !trades || !pnl) {
      return;
    }

    const newTrade: Trade = {
      date: new Date(date),
      trades: parseInt(trades),
      pnl: parseFloat(pnl),
      notes,
    };

    onAddTrade(newTrade);

    // Reset form
    setDate(format(new Date(), 'yyyy-MM-dd'));
    setTrades('');
    setPnl('');
    setNotes('');
    setSubmitted(true);

    setTimeout(() => setSubmitted(false), 2000);
  };

  return (
    <div className="w-full max-w-[520px] mx-auto">
      <div className="bg-[#0d0f14] border border-[#1e2230] rounded-2xl p-6 shadow-[0_0_50px_rgba(0,200,120,0.05)]">
        {/* Header */}
        <div className="mb-6">
          <h2 className="text-xl font-bold tracking-wider uppercase text-[#e8e9ed]">
            Add Trade
          </h2>
          <p className="text-xs text-[#6b7280] uppercase tracking-wider mt-1">
            Record your trading session
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-xs uppercase tracking-wider text-[#6b7280] mb-2">
              Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full bg-[#0d0f14] border border-[#1e2230] rounded-lg px-4 py-3 text-[#e8e9ed] focus:outline-none focus:border-[#00c878] transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#6b7280] mb-2">
              Number of Trades
            </label>
            <input
              type="number"
              value={trades}
              onChange={(e) => setTrades(e.target.value)}
              className="w-full bg-[#0d0f14] border border-[#1e2230] rounded-lg px-4 py-3 text-[#e8e9ed] focus:outline-none focus:border-[#00c878] transition-colors"
              placeholder="5"
              min="1"
              required
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#6b7280] mb-2">
              Profit / Loss ($)
            </label>
            <input
              type="number"
              step="0.01"
              value={pnl}
              onChange={(e) => setPnl(e.target.value)}
              className="w-full bg-[#0d0f14] border border-[#1e2230] rounded-lg px-4 py-3 text-[#e8e9ed] focus:outline-none focus:border-[#00c878] transition-colors"
              placeholder="-245.50 or 1234.00"
              required
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-wider text-[#6b7280] mb-2">
              Notes (Optional)
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-[#0d0f14] border border-[#1e2230] rounded-lg px-4 py-3 text-[#e8e9ed] focus:outline-none focus:border-[#00c878] transition-colors min-h-[100px] resize-none"
              placeholder="Trading notes, strategy, emotions..."
            />
          </div>

          <button
            type="submit"
            className={`w-full font-bold py-3 px-4 rounded-lg uppercase tracking-wider transition-all duration-300 ${
              submitted
                ? 'bg-[#00c878] bg-opacity-20 text-[#00c878] border border-[#00c878] border-opacity-30'
                : 'bg-gradient-to-r from-[#00c878] to-[#00a860] text-[#0d0f14] hover:shadow-[0_0_20px_rgba(0,200,120,0.3)] hover:scale-[1.02]'
            }`}
            disabled={submitted}
          >
            {submitted ? '✓ Trade Added' : 'Add Trade'}
          </button>
        </form>
      </div>
    </div>
  );
}
