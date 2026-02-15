
import React from 'react';
import { TechnicalSchema } from '../types';
import { Terminal, Database, ShieldAlert, Cpu, Box, Server, Layers, Clock, History } from 'lucide-react';

interface Props {
  schema: TechnicalSchema;
  activeView: 'REACT CODE' | 'DEPENDENCIES' | 'BLOCKERS' | 'VERSIONS';
  blockers: string[];
}

const EngineerMode: React.FC<Props> = ({ schema, activeView, blockers }) => {
  if (activeView === 'REACT CODE') {
    return (
      <div className="h-full bg-white p-6 font-mono overflow-auto">
        <pre className="text-[11px] text-emerald-700 leading-relaxed bg-slate-50/50 p-6 rounded-xl border border-slate-100 shadow-inner">
          {JSON.stringify(schema, null, 2)}
        </pre>
        
        <div className="mt-6 grid grid-cols-2 gap-4">
           <div className="p-4 bg-slate-50/30 border border-slate-100 rounded-lg">
              <h4 className="text-[10px] font-black text-slate-400 mb-3 uppercase tracking-widest">Endpoints</h4>
              <div className="space-y-1.5">
                {schema.api_endpoints?.map((ep, i) => (
                  <div key={i} className="text-[10px] font-mono text-indigo-600 bg-white p-1.5 rounded border border-slate-100">
                    <span className="font-bold mr-2">{ep.method}</span>
                    <span className="text-slate-500">{ep.path}</span>
                  </div>
                )) || <div className="text-[10px] text-slate-300">None</div>}
              </div>
           </div>
           <div className="p-4 bg-slate-50/30 border border-slate-100 rounded-lg font-mono text-[10px] text-emerald-600">
             <p className="text-slate-300 mb-2">// Status</p>
             <p>200 OK | Operational</p>
           </div>
        </div>
      </div>
    );
  }

  if (activeView === 'BLOCKERS') {
    return (
      <div className="h-full bg-white p-8 overflow-y-auto">
        <div className="max-w-xl mx-auto space-y-6">
          <div className="text-center space-y-2">
            <h2 className="text-sm font-bold text-slate-900 uppercase tracking-widest">Administrative Blockers</h2>
            <p className="text-xs text-slate-400">Non-technical items awaiting PM resolution</p>
          </div>

          <div className="space-y-3">
            {blockers.length === 0 ? (
              <div className="p-12 border border-dashed border-slate-200 rounded-xl text-center text-slate-300 text-xs italic">
                No blockers detected
              </div>
            ) : (
              blockers.map((blocker, i) => (
                <div key={i} className="flex items-center gap-4 p-4 bg-rose-50/30 border border-rose-100 rounded-xl">
                  <div className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                  <p className="text-xs text-slate-700 italic flex-1">"{blocker}"</p>
                  <span className="text-[9px] font-bold text-rose-500 uppercase tracking-tighter">Pending</span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    );
  }

  if (activeView === 'DEPENDENCIES') {
    return (
      <div className="h-full bg-white p-8 overflow-y-auto">
        <div className="max-w-3xl mx-auto">
           <div className="grid grid-cols-3 gap-4">
              {[
                { name: 'React', version: '^19.0.0' },
                { name: 'Tailwind CSS', version: '^3.4.0' },
                { name: 'Gemini AI SDK', version: '^2.1.0' },
                { name: 'Lucide React', version: '^0.400.0' },
                { name: 'Zustand', version: '^4.5.0' },
              ].map((dep, i) => (
                <div key={i} className="p-3 bg-slate-50 border border-slate-100 rounded-lg">
                   <div className="font-bold text-slate-800 text-[10px] mb-0.5">{dep.name}</div>
                   <div className="text-[9px] text-indigo-500 font-mono">{dep.version}</div>
                </div>
              ))}
           </div>
        </div>
      </div>
    );
  }

  if (activeView === 'VERSIONS') {
    return (
      <div className="h-full bg-white p-8 overflow-y-auto">
        <div className="max-w-2xl mx-auto space-y-3">
          {[
            { version: 'v1.0.4', time: '2 mins ago', changes: 'Initial schema for Vehicles' },
            { version: 'v1.0.1', time: '18 mins ago', changes: 'Meeting Initialization' },
          ].map((v, i) => (
            <div key={i} className="p-4 bg-slate-50 border border-slate-100 rounded-xl flex items-center justify-between group">
              <div>
                <p className="text-xs text-slate-800 font-bold">{v.changes}</p>
                <span className="text-[9px] text-slate-400 uppercase tracking-widest">{v.version} • {v.time}</span>
              </div>
              <button className="text-[9px] font-bold text-slate-400 group-hover:text-indigo-600 transition-colors uppercase">Restore</button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
};

export default EngineerMode;
