
import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { KPI, KPICategory, AIInsight, AccreditationFramework } from '../types';
import KPICard from './KPICard';
import { analyzeKPITrends } from '../services/geminiService';

interface DashboardProps {
  kpis: KPI[];
}

const Dashboard: React.FC<DashboardProps> = ({ kpis }) => {
  const [selectedCategory, setSelectedCategory] = useState<KPICategory>(KPICategory.ALL);
  const [framework, setFramework] = useState<AccreditationFramework>(AccreditationFramework.NATIONAL);
  const [insight, setInsight] = useState<AIInsight | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const filteredKPIs = selectedCategory === KPICategory.ALL 
    ? kpis 
    : kpis.filter(k => k.category === selectedCategory);

  useEffect(() => {
    const getInsights = async () => {
      setIsAnalyzing(true);
      const result = await analyzeKPITrends(kpis);
      setInsight(result);
      setIsAnalyzing(false);
    };
    getInsights();
  }, [kpis]);

  const getTarget = (k: KPI) => {
    if (framework === AccreditationFramework.ABET) return k.abetTarget;
    if (framework === AccreditationFramework.INTERNATIONAL) return k.intlTarget;
    return k.target;
  };

  const currentReadiness = Math.round(kpis.reduce((acc, k) => acc + (k.value / getTarget(k)), 0) / kpis.length * 100);

  return (
    <div className="space-y-6 pb-20">
      <header className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight uppercase tracking-tighter">Institutional Health</h2>
            <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200">
              {Object.values(AccreditationFramework).map((f) => (
                <button 
                  key={f}
                  onClick={() => setFramework(f)}
                  className={`px-3 py-1.5 text-[9px] font-black uppercase rounded-lg transition-all ${framework === f ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-400'}`}
                >{f.split(' ')[0]}</button>
              ))}
            </div>
          </div>
          <p className="text-slate-500 text-xs font-medium tracking-tight">Active Benchmarking Mode: <span className="text-blue-600 font-bold">{framework}</span></p>
        </div>
        
        <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-100 overflow-x-auto no-scrollbar max-w-full md:max-w-md">
          {Object.values(KPICategory).slice(0, 5).map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${
                selectedCategory === cat ? 'bg-slate-900 text-white shadow-md' : 'text-slate-500 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
          {filteredKPIs.slice(0, 3).map(kpi => (
            <KPICard key={kpi.id} kpi={{
              ...kpi,
              target: getTarget(kpi)
            }} />
          ))}
        </div>
        
        <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-xl flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-5">
            <i className="fas fa-shield-halved text-6xl"></i>
          </div>
          <div className="relative text-center">
            <div className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] mb-4">Readiness Index</div>
            <div className="text-5xl font-black mb-1">{currentReadiness}%</div>
            <div className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{framework === AccreditationFramework.ABET ? 'ABET Engineering Std' : 'QA Framework Aligned'}</div>
            
            <div className="mt-6 flex gap-1 justify-center">
              {[...Array(5)].map((_, i) => (
                <div key={i} className={`h-1.5 w-8 rounded-full ${i < Math.floor(currentReadiness / 20) ? 'bg-blue-500' : 'bg-white/10'}`}></div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-slate-800 text-sm uppercase tracking-widest">Compliance Performance Distribution</h3>
            <div className="flex gap-6">
               <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                 <span className="w-2.5 h-2.5 bg-blue-600 rounded-sm"></span> Current
               </div>
               <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                 <span className="w-2.5 h-2.5 bg-slate-100 rounded-sm"></span> Bench
               </div>
            </div>
          </div>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={filteredKPIs}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f8fafc" />
                <XAxis dataKey="name" fontSize={9} axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontWeight: 700}} />
                <YAxis fontSize={9} axisLine={false} tickLine={false} domain={[0, 100]} tick={{fill: '#94a3b8'}} />
                <Tooltip 
                  cursor={{ fill: '#f8fafc' }}
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)', padding: '12px' }}
                />
                <Bar dataKey="value" radius={[4, 4, 0, 0]} barSize={36}>
                  {filteredKPIs.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.value < getTarget(entry) ? '#fbbf24' : '#3b82f6'} />
                  ))}
                </Bar>
                <Bar dataKey={(k) => getTarget(k as KPI)} fill="#f1f5f9" radius={[4, 4, 0, 0]} barSize={36} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900 rounded-2xl shadow-2xl overflow-hidden flex flex-col border border-white/5">
          <div className="p-6 border-b border-white/5 bg-gradient-to-br from-blue-900/50 via-slate-900 to-slate-900">
             <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-blue-600/20 rounded-2xl flex items-center justify-center text-blue-400 border border-blue-500/30">
                 <i className="fas fa-brain animate-pulse text-lg"></i>
               </div>
               <div>
                 <span className="text-white font-black text-sm block uppercase tracking-tighter">AI Accreditation Auditor</span>
                 <span className="text-blue-400/80 text-[10px] uppercase font-bold tracking-[0.2em]">Neural Compliance Engine</span>
               </div>
             </div>
          </div>

          <div className="flex-1 p-6 overflow-y-auto max-h-[500px] custom-scrollbar">
            {isAnalyzing ? (
              <div className="space-y-6">
                <div className="h-4 bg-white/5 rounded w-full animate-pulse"></div>
                <div className="h-32 bg-white/5 rounded w-full animate-pulse"></div>
                <div className="h-4 bg-white/5 rounded w-3/4 animate-pulse"></div>
              </div>
            ) : insight ? (
              <div className="space-y-8">
                <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl">
                  <h4 className="text-amber-400 text-[10px] font-black uppercase mb-2 tracking-widest flex items-center gap-2">
                    <i className="fas fa-exclamation-triangle"></i> ABET Criterion 4 Gap
                  </h4>
                  <p className="text-white text-xs leading-relaxed font-medium">"{insight.abetReadiness}"</p>
                </div>

                <div>
                  <h4 className="text-slate-500 text-[10px] font-black uppercase mb-3 tracking-widest">Executive Summary</h4>
                  <p className="text-slate-100 text-sm leading-relaxed font-medium">{insight.summary}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5 group hover:bg-white/10 transition-colors">
                    <div className="text-[9px] font-black text-rose-500 uppercase mb-1 tracking-widest">Risk Index</div>
                    <div className="text-white font-black text-lg">{insight.riskLevel}</div>
                  </div>
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/5 group hover:bg-white/10 transition-colors">
                    <div className="text-[9px] font-black text-emerald-500 uppercase mb-1 tracking-widest">Status</div>
                    <div className="text-white font-black text-lg">Pre-Audit</div>
                  </div>
                </div>

                <div>
                  <h4 className="text-blue-400 text-[10px] font-black uppercase mb-4 tracking-widest">Strategic Corrective Actions</h4>
                  <ul className="space-y-3">
                    {insight.actions.map((a, i) => (
                      <li key={i} className="flex gap-3 text-slate-300 text-[11px] items-start group">
                        <span className="w-5 h-5 rounded-lg bg-blue-600/20 border border-blue-500/30 text-blue-400 flex items-center justify-center font-black flex-shrink-0 group-hover:bg-blue-600 group-hover:text-white transition-all">
                          {i+1}
                        </span>
                        <span className="leading-relaxed group-hover:text-white transition-colors">{a}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}
          </div>
          
          <div className="p-6 bg-white/5 border-t border-white/5 flex gap-3">
            <button className="flex-1 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border border-white/10">
              SSR Export
            </button>
            <button className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-[10px] font-black uppercase tracking-widest transition-all shadow-xl shadow-blue-900/40">
              Audit Request
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
