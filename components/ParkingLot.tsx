
import React from 'react';
import { AlertCircle, ChevronRight, MessageSquareOff } from 'lucide-react';

interface Props {
  items: string[];
  isOpen: boolean;
  onClose: () => void;
}

const ParkingLot: React.FC<Props> = ({ items, isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-80 bg-slate-900 border-l border-slate-800 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out flex flex-col">
      <div className="p-4 border-b border-slate-800 flex items-center justify-between">
        <h2 className="text-sm font-bold uppercase tracking-wider flex items-center gap-2 text-rose-400">
          <MessageSquareOff size={16} />
          Parking Lot
        </h2>
        <button 
          onClick={onClose}
          className="p-1 hover:bg-slate-800 rounded transition-colors"
        >
          <ChevronRight size={20} />
        </button>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        <p className="text-[10px] text-slate-500 uppercase leading-relaxed">
          The following items have been identified as non-technical blockers. They are excluded from the build schema but require PM resolution.
        </p>

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-slate-600 gap-2">
            <AlertCircle size={32} />
            <p className="text-xs">No blockers detected yet.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {items.map((item, i) => (
              <div key={i} className="p-3 bg-rose-950/20 border border-rose-900/30 rounded-lg">
                <p className="text-xs text-rose-100/80 leading-relaxed italic">
                  &ldquo;{item}&rdquo;
                </p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-rose-500 rounded-full" />
                  <span className="text-[9px] text-slate-500 uppercase font-bold">Needs Approval</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="p-4 border-t border-slate-800 bg-slate-950">
        <button className="w-full py-2 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold rounded transition-colors uppercase tracking-widest">
          Export Report
        </button>
      </div>
    </div>
  );
};

export default ParkingLot;
