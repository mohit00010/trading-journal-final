import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  format,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  getDay,
  isSameDay,
} from "date-fns";

interface Trade {
  date: Date;
  trades: number;
  pnl: number;
  notes: string;
}

interface CalendarViewProps {
  trades: Trade[];
  onDayClick: (trade: Trade | null, date: Date) => void;
}

export function CalendarView({ trades, onDayClick }: CalendarViewProps) {
  const [currentDate, setCurrentDate] = useState(new Date());

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(currentDate);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });

  const firstDayOfWeek = getDay(monthStart);
  const daysFromPrevMonth = Array(firstDayOfWeek).fill(null);
  const allDays = [...daysFromPrevMonth, ...daysInMonth];

  const weekDays = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];

  const getTrade = (date: Date) => {
    return trades.find((t) => isSameDay(t.date, date));
  };

  const totalPnL = trades.reduce((acc, t) => acc + t.pnl, 0);
  const totalTrades = trades.reduce((acc, t) => acc + t.trades, 0);

  const nextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const prevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  return (
    <div className="w-full max-w-[95vw] sm:max-w-[720px] mx-auto text-[#e8e9ed] px-2 sm:px-0">

      {/* CARD */}
      <div className="bg-[#0d0f14] border border-[#1e2230] rounded-2xl p-4 sm:p-6 shadow-[0_0_60px_rgba(0,0,0,0.6)]">

        {/* HEADER */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div>
            <h2 className="text-sm sm:text-lg font-bold tracking-widest uppercase">
              Trading Journal
            </h2>
            <p className="text-[10px] sm:text-xs text-[#6b7280] tracking-widest uppercase mt-1">
              Monthly Overview
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3">
            <button
              onClick={prevMonth}
              className="p-2 bg-[#12141c] border border-[#1e2230] rounded-lg hover:bg-[#1e2230]"
            >
              <ChevronLeft size={16} />
            </button>

            <span className="text-xs sm:text-sm font-bold tracking-widest">
              {format(currentDate, "MMMM yyyy")}
            </span>

            <button
              onClick={nextMonth}
              className="p-2 bg-[#12141c] border border-[#1e2230] rounded-lg hover:bg-[#1e2230]"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* WEEK HEADERS */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2 md:gap-3 mb-2">
          {weekDays.map((day) => (
            <div
              key={day}
              className="text-center text-[9px] sm:text-[10px] text-[#6b7280] tracking-widest"
            >
              {day}
            </div>
          ))}
        </div>

        {/* CALENDAR GRID */}
        <div className="grid grid-cols-7 gap-1 sm:gap-2 md:gap-3">
          {allDays.map((day, index) => {
            // ✅ FIX: Empty cells must have height
            if (!day) {
              return (
                <div
                  key={index}
                  className="h-[65px] sm:h-[75px] md:h-[85px]"
                />
              );
            }

            const trade = getTrade(day);
            const hasTrade = !!trade;

            const pnl = trade?.pnl ?? 0;
            const isProfit = pnl > 0;
            const isLoss = pnl < 0;

            return (
              <button
                key={day.toISOString()}
                onClick={() => onDayClick(trade || null, day)}
                className={`h-[65px] sm:h-[75px] md:h-[85px]
                rounded-lg sm:rounded-xl p-1 sm:p-2 
                border flex flex-col justify-start items-start 
                transition-all duration-200
                ${
                  hasTrade
                    ? isProfit
                      ? "bg-[#00c878]/10 border-[#00c878]/30 hover:bg-[#00c878]/20"
                      : "bg-[#ff3c50]/10 border-[#ff3c50]/30 hover:bg-[#ff3c50]/20"
                    : "bg-[#0f1118] border-[#1e2230]"
                }`}
              >
                {/* DAY */}
                <span className="text-[10px] sm:text-[11px] text-[#6b7280] font-bold">
                  {format(day, "d")}
                </span>

                {/* DATA */}
                {hasTrade && (
                  <>
                    <span
                      className={`text-[9px] sm:text-[11px] font-bold mt-1 ${
                        isProfit ? "text-[#00c878]" : "text-[#ff3c50]"
                      }`}
                    >
                      {isProfit ? "+" : ""}${pnl.toFixed(0)}
                    </span>

                    <span className="text-[8px] sm:text-[9px] text-[#6b7280]">
                      {trade!.trades} Trades
                    </span>
                  </>
                )}
              </button>
            );
          })}
        </div>

        {/* SUMMARY */}
        <div className="mt-6 flex justify-between items-center bg-[#0f1118] border border-[#1e2230] rounded-xl px-4 py-3">
          <div>
            <p className="text-[9px] sm:text-[10px] text-[#6b7280] uppercase tracking-widest">
              Monthly P&L
            </p>
            <p className="text-sm sm:text-lg font-bold text-[#00c878]">
              ${totalPnL.toFixed(2)}
            </p>
          </div>

          <div className="text-right">
            <p className="text-[9px] sm:text-[10px] text-[#6b7280] uppercase tracking-widest">
              Total Trades
            </p>
            <p className="text-sm sm:text-lg font-bold">{totalTrades}</p>
          </div>
        </div>

        {/* WEEK CARDS */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-3 mt-4">
          {[1, 2, 3, 4, 5].map((week) => (
            <div
              key={week}
              className="bg-[#00c878]/10 border border-[#00c878]/20 rounded-xl p-2 sm:p-3"
            >
              <p className="text-[9px] sm:text-[10px] text-[#6b7280] uppercase tracking-widest">
                Week {week}
              </p>
              <p className="text-xs sm:text-sm font-bold text-[#00c878] mt-1">
                ${(Math.random() * 3000).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}