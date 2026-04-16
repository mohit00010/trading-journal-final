import { format, startOfMonth, endOfMonth, eachWeekOfInterval, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth } from 'date-fns';

interface Trade {
  date: Date;
  trades: number;
  pnl: number;
  notes: string;
}

interface SummaryProps {
  trades: Trade[];
  currentDate: Date;
}

export function Summary({ trades, currentDate }: SummaryProps) {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);

  // Filter trades for current month
  const monthTrades = trades.filter((t) =>
    t.date >= monthStart && t.date <= monthEnd
  );

  // Calculate monthly totals
  const monthlyPnL = monthTrades.reduce((sum, t) => sum + t.pnl, 0);
  const totalTrades = monthTrades.reduce((sum, t) => sum + t.trades, 0);
  const winningDays = monthTrades.filter((t) => t.pnl > 0).length;
  const losingDays = monthTrades.filter((t) => t.pnl < 0).length;
  const winRate = monthTrades.length > 0 ? (winningDays / monthTrades.length) * 100 : 0;

  // Calculate weekly breakdown
  const weeks = eachWeekOfInterval({ start: monthStart, end: monthEnd });
  const weeklyData = weeks.map((weekStart) => {
    const weekEnd = endOfWeek(weekStart);
    const weekDays = eachDayOfInterval({ start: weekStart, end: weekEnd });

    const weekTrades = trades.filter((t) => {
      const tradeDay = t.date;
      return tradeDay >= weekStart && tradeDay <= weekEnd && isSameMonth(tradeDay, currentDate);
    });

    const weekPnL = weekTrades.reduce((sum, t) => sum + t.pnl, 0);
    const weekTradeCount = weekTrades.reduce((sum, t) => sum + t.trades, 0);

    return {
      week: `Week ${format(weekStart, 'w')}`,
      dateRange: `${format(weekStart, 'MMM d')} - ${format(weekEnd, 'MMM d')}`,
      pnl: weekPnL,
      trades: weekTradeCount,
    };
  });

  return (
    <div className="w-full max-w-[520px] mx-auto space-y-4">
      {/* Monthly Summary */}
      <div className="bg-[#0d0f14] border border-[#1e2230] rounded-2xl p-6 shadow-[0_0_50px_rgba(0,200,120,0.05)]">
        <div className="mb-4">
          <h2 className="text-xl font-bold tracking-wider uppercase text-[#e8e9ed]">
            Monthly Summary
          </h2>
          <p className="text-xs text-[#6b7280] uppercase tracking-wider mt-1">
            {format(currentDate, 'MMMM yyyy')}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-[#1e2230] bg-opacity-30 p-4 rounded-xl border border-[#1e2230]">
            <p className="text-xs uppercase tracking-wider text-[#6b7280] mb-2">Total P&L</p>
            <p className={`text-2xl font-bold ${monthlyPnL >= 0 ? 'text-[#00c878]' : 'text-[#ff3c50]'}`}>
              {monthlyPnL >= 0 ? '+' : ''}${monthlyPnL.toFixed(2)}
            </p>
          </div>

          <div className="bg-[#1e2230] bg-opacity-30 p-4 rounded-xl border border-[#1e2230]">
            <p className="text-xs uppercase tracking-wider text-[#6b7280] mb-2">Total Trades</p>
            <p className="text-2xl font-bold text-[#e8e9ed]">{totalTrades}</p>
          </div>

          <div className="bg-[#1e2230] bg-opacity-30 p-4 rounded-xl border border-[#1e2230]">
            <p className="text-xs uppercase tracking-wider text-[#6b7280] mb-2">Win Rate</p>
            <p className="text-2xl font-bold text-[#e8e9ed]">{winRate.toFixed(0)}%</p>
          </div>

          <div className="bg-[#1e2230] bg-opacity-30 p-4 rounded-xl border border-[#1e2230]">
            <p className="text-xs uppercase tracking-wider text-[#6b7280] mb-2">Trading Days</p>
            <p className="text-2xl font-bold text-[#e8e9ed]">{monthTrades.length}</p>
          </div>
        </div>

        {/* Win/Loss Breakdown */}
        <div className="mt-4 flex gap-2">
          <div className="flex-1 bg-[#00c878] bg-opacity-10 border border-[#00c878] border-opacity-20 p-3 rounded-lg">
            <p className="text-xs uppercase tracking-wider text-[#00c878] mb-1">Winning Days</p>
            <p className="text-lg font-bold text-[#00c878]">{winningDays}</p>
          </div>
          <div className="flex-1 bg-[#ff3c50] bg-opacity-10 border border-[#ff3c50] border-opacity-20 p-3 rounded-lg">
            <p className="text-xs uppercase tracking-wider text-[#ff3c50] mb-1">Losing Days</p>
            <p className="text-lg font-bold text-[#ff3c50]">{losingDays}</p>
          </div>
        </div>
      </div>

      {/* Weekly Breakdown */}
      <div className="bg-[#0d0f14] border border-[#1e2230] rounded-2xl p-6 shadow-[0_0_50px_rgba(0,200,120,0.05)]">
        <div className="mb-4">
          <h3 className="text-lg font-bold tracking-wider uppercase text-[#e8e9ed]">
            Weekly Breakdown
          </h3>
        </div>

        <div className="space-y-3">
          {weeklyData.map((week, index) => (
            <div
              key={index}
              className={`p-4 rounded-xl border transition-colors ${
                week.pnl > 0
                  ? 'bg-[#00c878] bg-opacity-5 border-[#00c878] border-opacity-20'
                  : week.pnl < 0
                  ? 'bg-[#ff3c50] bg-opacity-5 border-[#ff3c50] border-opacity-20'
                  : 'bg-[#1e2230] bg-opacity-30 border-[#1e2230]'
              }`}
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-bold text-[#e8e9ed] uppercase tracking-wide">
                    {week.week}
                  </p>
                  <p className="text-xs text-[#6b7280]">{week.dateRange}</p>
                </div>
                <div className="text-right">
                  <p
                    className={`text-lg font-bold ${
                      week.pnl > 0 ? 'text-[#00c878]' : week.pnl < 0 ? 'text-[#ff3c50]' : 'text-[#6b7280]'
                    }`}
                  >
                    {week.pnl > 0 ? '+' : ''}${week.pnl.toFixed(2)}
                  </p>
                  <p className="text-xs text-[#6b7280]">{week.trades} trades</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
