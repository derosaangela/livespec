
import React, { useState, useEffect, useRef } from 'react';
import { 
  Mic, 
  MicOff, 
  Terminal, 
  ListChecks, 
  Settings2, 
  Info, 
  ChevronLeft, 
  ChevronRight, 
  Send, 
  AlertTriangle,
  Camera,
  FileText,
  Play,
  History,
  Layout,
  Code2,
  Package,
  ShieldAlert,
  Globe,
  Clock,
  Menu
} from 'lucide-react';
import LiveDecisionStream from './components/LiveDecisionStream';
import EngineerMode from './components/EngineerMode';
import { AppState, LiveSpecData } from './types';
import { parseTranscript } from './services/geminiService';
import { MOCK_TRANSCRIPT_START } from './constants';

const App: React.FC = () => {
  const [state, setState] = useState<AppState>({
    data: {
      transcript_segments: [],
      parking_lot: [],
      technical_schema: {}
    },
    isListening: false,
    isParkingLotOpen: false,
    error: null
  });

  const [leftTab, setLeftTab] = useState<'TECH SPEC' | 'CHANGELOG'>('TECH SPEC');
  const [mainTab, setMainTab] = useState<'LIVE PREVIEW' | 'REACT CODE' | 'DEPENDENCIES' | 'BLOCKERS' | 'VERSIONS'>('LIVE PREVIEW');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const transcriptRef = useRef<string>("");

  useEffect(() => {
    if (state.isListening && !isProcessing) {
      const timer = setInterval(() => {
        const nextSegment = MOCK_TRANSCRIPT_START[state.data.transcript_segments.length % MOCK_TRANSCRIPT_START.length];
        handleNewInput(nextSegment);
      }, 8000);
      return () => clearInterval(timer);
    }
  }, [state.isListening, state.data.transcript_segments.length, isProcessing]);

  const handleNewInput = async (text: string) => {
    if (!text.trim()) return;
    setIsProcessing(true);
    setState(prev => ({ ...prev, error: null }));
    
    try {
      transcriptRef.current += "\n" + text;
      const updatedData = await parseTranscript(transcriptRef.current);
      setState(prev => ({
        ...prev,
        data: updatedData
      }));
    } catch (err: any) {
      setState(prev => ({ ...prev, error: "AI Processing Error" }));
    } finally {
      setIsProcessing(false);
    }
  };

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim()) {
      handleNewInput(input);
      setInput('');
    }
  };

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-white text-slate-800 font-sans selection:bg-indigo-100">
      {/* Lean Header */}
      <header className="flex h-12 items-center justify-between border-b border-slate-100 bg-white px-4 z-50">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-md transition-all"
          >
            <Menu size={18} />
          </button>
          <div className="flex items-center gap-2">
            <h1 className="text-sm font-bold text-slate-900 tracking-tight">LiveSpec</h1>
            <span className="text-[10px] text-indigo-500 font-bold bg-indigo-50 px-1.5 py-0.5 rounded">v3.0</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Secondary Actions - Subtle */}
          <div className="flex items-center gap-1 mr-2 px-2 border-r border-slate-100">
            <button title="Snapshot" className="p-1.5 text-slate-400 hover:text-indigo-600 transition-colors"><Camera size={16} /></button>
            <button title="Transcript" className="p-1.5 text-slate-400 hover:text-indigo-600 transition-colors"><FileText size={16} /></button>
          </div>
          
          <button 
            onClick={() => setState(s => ({ ...s, isListening: !s.isListening }))}
            className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all ${
              state.isListening 
                ? 'bg-rose-50 text-rose-600 border border-rose-100' 
                : 'bg-indigo-600 text-white shadow-sm hover:bg-indigo-700'
            }`}
          >
            {state.isListening ? <MicOff size={14} /> : <Mic size={14} />}
            {state.isListening ? 'End' : 'Start Meeting'}
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Collapsible Sidebar */}
        <aside 
          className={`bg-slate-50 transition-all duration-300 ease-in-out border-r border-slate-100 flex flex-col ${
            isSidebarOpen ? 'w-[320px]' : 'w-0 opacity-0 pointer-events-none'
          }`}
        >
          <div className="p-3 border-b border-slate-200/50">
            <div className="flex bg-slate-200/40 p-1 rounded-lg">
              {(['TECH SPEC', 'CHANGELOG'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setLeftTab(tab)}
                  className={`flex-1 py-1.5 text-[9px] font-bold uppercase tracking-widest rounded-md transition-all ${
                    leftTab === tab ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-400 hover:text-slate-600'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="flex-1 overflow-y-auto custom-scrollbar">
            {leftTab === 'CHANGELOG' ? (
              <LiveDecisionStream segments={state.data.transcript_segments} />
            ) : (
              <div className="p-4 space-y-4">
                {state.data.transcript_segments.filter(s => s.status !== 'discarded').length === 0 ? (
                  <div className="text-center py-12 text-slate-400 text-xs italic">Awaiting meeting context...</div>
                ) : (
                  state.data.transcript_segments
                    .filter(s => s.status !== 'discarded')
                    .map((seg) => (
                      <div key={seg.id} className="p-3 bg-white border border-slate-200/60 rounded-lg group shadow-sm">
                        <p className="text-xs text-slate-700 leading-relaxed">{seg.text}</p>
                      </div>
                    ))
                )}
              </div>
            )}
          </div>

          <div className="p-3 border-t border-slate-200/50">
            <form onSubmit={handleManualSubmit} className="relative">
              <input 
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Voice simulate..."
                className="w-full bg-white border border-slate-200 rounded-lg pl-3 pr-8 py-2 text-[11px] focus:ring-1 focus:ring-indigo-500/30 outline-none"
              />
              <button type="submit" className="absolute right-2 top-2 text-indigo-500"><Send size={14} /></button>
            </form>
          </div>
        </aside>

        {/* Workspace */}
        <main className="flex-1 flex flex-col bg-white">
          <nav className="flex items-center px-4 gap-1 border-b border-slate-100">
            {(['LIVE PREVIEW', 'REACT CODE', 'DEPENDENCIES', 'BLOCKERS', 'VERSIONS'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setMainTab(tab)}
                className={`px-4 py-3 text-[10px] font-bold uppercase tracking-wider border-b-2 transition-all ${
                  mainTab === tab 
                    ? 'border-indigo-600 text-indigo-600' 
                    : 'border-transparent text-slate-400 hover:text-slate-600'
                }`}
              >
                {tab}
              </button>
            ))}
          </nav>

          <div className="flex-1 overflow-hidden relative">
            {mainTab === 'LIVE PREVIEW' ? (
              <div className="h-full bg-slate-50/50 p-4">
                <div className="h-full bg-white rounded-lg border border-slate-100 shadow-sm overflow-hidden flex flex-col">
                  {/* Slim URL bar */}
                  <div className="h-8 bg-slate-50 border-b border-slate-100 flex items-center px-3 gap-2">
                    <div className="flex gap-1"><div className="w-2 h-2 rounded-full bg-slate-200" /><div className="w-2 h-2 rounded-full bg-slate-200" /></div>
                    <div className="bg-white border border-slate-200 rounded px-2 flex-1 max-w-xs text-[9px] text-slate-400 font-mono py-0.5">staging.livespec.app</div>
                  </div>
                  
                  <div className="flex-1 p-8 overflow-auto">
                    {state.data.technical_schema.tables ? (
                      <div className="grid grid-cols-2 gap-4 max-w-4xl mx-auto">
                        {state.data.technical_schema.tables.map((t, i) => (
                          <div key={i} className="bg-white p-5 rounded-lg border border-slate-200 shadow-sm">
                            <h4 className="font-bold text-sm mb-3 text-indigo-600">{t.name}</h4>
                            <div className="space-y-1">
                              {t.fields.map((f, fi) => (
                                <div key={fi} className="text-[10px] text-slate-500 border-b border-slate-50 py-1 flex justify-between">
                                  <span>{f}</span>
                                  <span className="text-slate-300">string</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="h-full flex items-center justify-center flex-col gap-2 text-slate-300">
                        <Layout size={32} strokeWidth={1} />
                        <p className="text-[10px] font-medium uppercase tracking-widest">Workspace Empty</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <EngineerMode schema={state.data.technical_schema} activeView={mainTab} blockers={state.data.parking_lot} />
            )}
            
            {/* Minimalist Floating Status */}
            {isProcessing && (
              <div className="absolute bottom-4 right-4 bg-white/80 backdrop-blur border border-indigo-100 px-3 py-1.5 rounded-full shadow-sm flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse" />
                <span className="text-[9px] font-bold text-indigo-600 uppercase tracking-widest">AI Architecting...</span>
              </div>
            )}
          </div>
        </main>
      </div>

      <footer className="h-8 border-t border-slate-100 bg-white px-4 flex items-center justify-between text-[9px] font-bold text-slate-400 uppercase tracking-widest">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className={`w-1.5 h-1.5 rounded-full ${state.isListening ? 'bg-emerald-500' : 'bg-slate-200'}`} />
            {state.isListening ? 'Active' : 'Standby'}
          </div>
          <span className="text-slate-300">Gemini 3.0 Engine</span>
        </div>
        <div className="flex items-center gap-1 text-slate-300">
           <Info size={10} /> v3.0.4 PRO
        </div>
      </footer>
    </div>
  );
};

export default App;
