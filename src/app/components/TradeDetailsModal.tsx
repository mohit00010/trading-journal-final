import { format } from "date-fns";
import { X, Trash2 } from "lucide-react";

interface Trade {
  date: Date;
  trades: number;
  pnl: number;
  notes: string;
}

interface TradeDetailsModalProps {
  trade: Trade;
  onClose: () => void;
  onDelete: () => void;
}

export function TradeDetailsModal({
  trade,
  onClose,
  onDelete,
}: TradeDetailsModalProps) {
  const isProfit = trade.pnl > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black bg-opacity-60 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="relative w-full max-w-md bg-[#0d0f14] border border-[#1e2230] rounded-2xl p-6 shadow-[0_0_80px_rgba(0,200,120,0.2)] animate-in zoom-in-95 duration-200">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-[#1e2230] rounded-lg transition-colors"
        >
          <X className="w-5 h-5 text-[#6b7280]" />
        </button>

        {/* Date */}
        <div className="mb-6">
          <p className="text-xs uppercase tracking-wider text-[#6b7280] mb-1">
            Date
          </p>
          <h3 className="text-xl font-bold tracking-wide text-[#e8e9ed]">
            {format(trade.date, "MMMM dd, yyyy")}
          </h3>
        </div>

        {/* P&L */}
        <div className="mb-6 p-6 bg-[#1e2230] bg-opacity-30 rounded-xl border border-[#1e2230]">
          <p className="text-xs uppercase tracking-wider text-[#6b7280] mb-2">
            Profit & Loss
          </p>
          <div
            className={`text-4xl font-bold ${
              isProfit ? "text-[#00c878]" : "text-[#ff3c50]"
            }`}
          >
            {isProfit ? "+" : ""}${trade.pnl.toFixed(2)}
          </div>
        </div>

        {/* Details */}
        <div className="space-y-4 mb-6">
          <div>
            <p className="text-xs uppercase tracking-wider text-[#6b7280] mb-2">
              Trade Count
            </p>
            <p className="text-lg font-bold text-[#e8e9ed]">
              {trade.trades} {trade.trades === 1 ? "Trade" : "Trades"}
            </p>
          </div>

          <div>
            <p className="text-xs uppercase tracking-wider text-[#6b7280] mb-2">
              Result
            </p>

            <div
              className={`inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-widest border
    ${
      isProfit
        ? "bg-[#00c878]/10 text-[#00c878] border-[#00c878]/30"
        : "bg-[#ff3c50]/10 text-[#ff3c50] border-[#ff3c50]/30"
    }`}
            >
              {isProfit ? "✓ Profit" : "✕ Loss"}
            </div>
          </div>

          {trade.notes && (
            <div>
              <p className="text-xs uppercase tracking-wider text-[#6b7280] mb-2">
                Notes
              </p>
              <p className="text-sm text-[#e8e9ed] leading-relaxed bg-[#1e2230] bg-opacity-30 p-3 rounded-lg border border-[#1e2230]">
                {trade.notes}
              </p>
            </div>
          )}
        </div>

        {/* Delete button */}
        <button
          onClick={() => {
            onDelete();
            onClose();
          }}
          className="w-full 
  bg-[#ff3c50]/10 
  text-[#ff3c50] 
  border border-[#ff3c50]/20 
  font-bold py-3 px-4 rounded-lg uppercase tracking-wider 
  hover:bg-[#ff3c50]/20 
  transition-all duration-200 
  flex items-center justify-center gap-2"
        >
          <Trash2 className="w-4 h-4" />
          Delete Trade
        </button>
      </div>
    </div>
  );
}
