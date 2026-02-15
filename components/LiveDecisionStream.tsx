
import React from 'react';
import { TranscriptSegment } from '../types';
import { Lock, Clock } from 'lucide-react';

interface Props {
  segments: TranscriptSegment[];
}

const LiveDecisionStream: React.FC<Props> = ({ segments }) => {
  return (
    <div className="flex flex-col p-3 space-y-3">
      <div className="space-y-3">
        {segments.length === 0 && (
          <div className="text-center py-10 text-slate-300 text-[10px] uppercase font-bold tracking-widest">
            Log Empty
          </div>
        )}
        
        {segments.map((seg) => (
          <div 
            key={seg.id} 
            className={`p-2.5 rounded-lg border transition-all ${
              seg.status === 'active' 
                ? 'bg-emerald-50/30 border-emerald-100' 
                : seg.status === 'discarded'
                ? 'bg-rose-50/20 border-rose-100/50 opacity-50'
                : 'bg-white border-slate-100 shadow-sm'
            }`}
          >
            <p className={`text-[11px] leading-relaxed ${
              seg.status === 'discarded' ? 'line-through text-slate-400' : 'text-slate-700'
            }`}>
              {seg.text}
            </p>
            
            <div className="mt-2 flex items-center justify-between">
               <span className={`text-[8px] font-black uppercase tracking-tighter ${
                 seg.status === 'active' ? 'text-emerald-500' : seg.status === 'discarded' ? 'text-rose-400' : 'text-slate-400'
               }`}>
                 {seg.status}
               </span>
               <span className="text-[8px] text-slate-300 font-mono">
                 {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
               </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LiveDecisionStream;
