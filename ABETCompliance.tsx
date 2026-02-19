
import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { ABET_COMPREHENSIVE_CRITERIA } from '../constants';
import { StudentOutcome, ABETCriterion, ABETSubCriterion, AttainmentRecord } from '../types';
import { analyzeStudentOutcome } from '../services/geminiService';

interface ABETComplianceProps {
  outcomes: StudentOutcome[];
  onUpdateOutcome: (so: StudentOutcome) => void;
}

const ABETCompliance: React.FC<ABETComplianceProps> = ({ outcomes, onUpdateOutcome }) => {
  const [activeView, setActiveView] = useState<'overview' | 'outcomes' | 'ssr'>('overview');
  const [selectedCritId, setSelectedCritId] = useState<number | null>(null);
  const [selectedSoId, setSelectedSoId] = useState<string | null>(outcomes[0]?.id || null);
  const [isAddingData, setIsAddingData] = useState(false);
  const [newData, setNewData] = useState({ date: '', value: 0, method: '' });
  const [methodType, setMethodType] = useState('Exam');
  const [aiAdvice, setAiAdvice] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isCertificatePreview, setIsCertificatePreview] = useState(false);

  const selectedSo = outcomes.find(so => so.id === selectedSoId);
  const selectedCrit = ABET_COMPREHENSIVE_CRITERIA.find(c => c.id === selectedCritId);

  const handleAddAttainment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSo || !newData.date || !newData.value) return;

    const finalMethod = methodType === 'Other' ? newData.method : methodType;

    const record: AttainmentRecord = {
      date: newData.date,
      value: Number(newData.value),
      assessmentMethod: finalMethod || 'General Assessment'
    };

    const updatedHistory = [...selectedSo.history, record].sort((a, b) => a.date.localeCompare(b.date));
    const latestAttainment = updatedHistory[updatedHistory.length - 1].value;

    onUpdateOutcome({
      ...selectedSo,
      history: updatedHistory,
      attainment: latestAttainment
    });

    setIsAddingData(false);
    setNewData({ date: '', value: 0, method: '' });
    setMethodType('Exam');
  };

  const getAIAdvice = async () => {
    if (!selectedSo) return;
    setIsAnalyzing(true);
    setAiAdvice(null);
    const advice = await analyzeStudentOutcome(selectedSo);
    setAiAdvice(advice);
    setIsAnalyzing(false);
  };

  const statusColors = {
    Compliant: 'bg-emerald-50 text-emerald-600 border-emerald-100',
    Concern: 'bg-amber-50 text-amber-600 border-amber-100',
    Weakness: 'bg-rose-50 text-rose-600 border-rose-100',
    Deficiency: 'bg-slate-900 text-white border-slate-800'
  };

  return (
    <div className="space-y-8 pb-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-3xl font-black text-slate-900 tracking-tighter uppercase">Accreditation Master</h2>
            <div className="h-2 w-2 rounded-full bg-blue-600 animate-pulse"></div>
          </div>
          <p className="text-slate-500 text-sm font-medium">FDRE TVTI Institutional Excellence Framework</p>
        </div>
        <div className="flex bg-white p-1.5 rounded-2xl border border-slate-100 shadow-sm">
          {['overview', 'outcomes', 'ssr'].map(v => (
            <button 
              key={v}
              onClick={() => setActiveView(v as any)}
              className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                activeView === v ? 'bg-slate-900 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-50'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </header>

      {activeView === 'overview' && (
        <div className="space-y-8 animate-in fade-in duration-500">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {ABET_COMPREHENSIVE_CRITERIA.map(crit => (
              <div 
                key={crit.id}
                onClick={() => setSelectedCritId(crit.id)}
                className={`p-6 rounded-[2rem] border transition-all cursor-pointer group relative overflow-hidden ${
                  selectedCritId === crit.id ? 'bg-slate-900 text-white border-slate-900 shadow-2xl ring-4 ring-blue-500/10' : 'bg-white border-slate-100 hover:shadow-xl'
                }`}
              >
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-6">
                    <span className={`text-[10px] font-black uppercase tracking-widest ${selectedCritId === crit.id ? 'text-blue-400' : 'text-slate-400'}`}>Criterion {crit.id}</span>
                    <span className="text-xl font-black">{crit.progress}%</span>
                  </div>
                  <h4 className="text-lg font-black mb-2 leading-tight">{crit.name}</h4>
                  <div className="mt-6 w-full bg-slate-100/10 h-1.5 rounded-full overflow-hidden">
                     <div className="h-full bg-blue-500 transition-all duration-1000" style={{ width: `${crit.progress}%` }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {selectedCrit && (
            <div className="bg-white rounded-[3rem] p-10 border border-slate-100 shadow-2xl animate-in slide-in-from-bottom-8">
               <div className="flex items-center justify-between mb-10 pb-6 border-b border-slate-50">
                  <div>
                    <h3 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">{selectedCrit.name} Analysis</h3>
                    <p className="text-sm text-slate-400 mt-1 font-medium">{selectedCrit.description}</p>
                  </div>
                  <button onClick={() => setSelectedCritId(null)} className="p-3 bg-slate-50 rounded-full text-slate-400 hover:text-rose-500 transition-all">
                    <i className="fas fa-times"></i>
                  </button>
               </div>
               
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                  <div className="space-y-6">
                    <h5 className="text-[10px] font-black uppercase tracking-widest text-blue-600">Sub-Criteria Status</h5>
                    {selectedCrit.subCriteria.map(sub => (
                      <div key={sub.id} className="p-6 bg-slate-50 rounded-3xl border border-slate-100 group transition-all hover:bg-white hover:shadow-md">
                        <div className="flex justify-between items-start mb-4">
                          <span className="text-[9px] font-black text-slate-900 bg-white px-2 py-1 rounded-lg border border-slate-100">{sub.id}</span>
                          <select defaultValue={sub.status} className={`text-[8px] font-black uppercase px-2.5 py-1 rounded-full border outline-none ${statusColors[sub.status as keyof typeof statusColors]}`}>
                            <option>Compliant</option>
                            <option>Concern</option>
                            <option>Weakness</option>
                            <option>Deficiency</option>
                          </select>
                        </div>
                        <h6 className="font-black text-slate-900 mb-2">{sub.title}</h6>
                        <p className="text-xs text-slate-500 font-medium leading-relaxed mb-4">{sub.description}</p>
                        <div className="flex items-center justify-between pt-4 border-t border-slate-200/50">
                          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest"><i className="fas fa-paperclip mr-1"></i> {sub.evidenceCount} Linked</span>
                          <button className="text-[9px] font-black text-blue-600 uppercase tracking-widest hover:underline">Add Analysis Note</button>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                      <i className="fas fa-sync text-6xl rotate-12"></i>
                    </div>
                    <h5 className="text-[10px] font-black uppercase tracking-widest text-blue-400 mb-8 flex items-center gap-2">
                      <i className="fas fa-history"></i> Continuous Improvement Log
                    </h5>
                    <div className="space-y-8 relative z-10">
                      {[
                        { date: 'Feb 2025', text: 'Faculty load audit aligned with Legislation Art 72.2.', type: 'Action' },
                        { date: 'Jan 2025', text: 'Updated lab facilities inventory for sub-criterion 7.1.', type: 'Update' },
                        { date: 'Dec 2024', text: 'Corrective action initiated for SO attainment gaps.', type: 'Loop' }
                      ].map((log, i) => (
                        <div key={i} className="flex gap-6 items-start group">
                           <div className="flex flex-col items-center">
                              <div className="w-2 h-2 rounded-full bg-blue-500 group-hover:scale-150 transition-transform"></div>
                              {i < 2 && <div className="w-px h-16 bg-white/10 mt-2"></div>}
                           </div>
                           <div>
                              <span className="text-[8px] font-black uppercase bg-blue-600/20 text-blue-400 px-2 py-0.5 rounded mb-2 inline-block">{log.type}</span>
                              <p className="text-xs font-medium leading-relaxed">{log.text}</p>
                              <span className="text-[9px] text-slate-500 font-bold mt-2 block">{log.date}</span>
                           </div>
                        </div>
                      ))}
                      <button className="w-full mt-6 py-4 bg-white/5 border border-white/10 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-white/10 transition-all">
                        Document PDCA Activity
                      </button>
                    </div>
                  </div>
               </div>
            </div>
          )}
        </div>
      )}

      {activeView === 'outcomes' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-500">
          <div className="lg:col-span-8 space-y-8">
            {selectedSo ? (
              <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-100 p-10">
                <div className="flex justify-between items-start gap-8 mb-10">
                  <div className="flex-1">
                    <h3 className="text-4xl font-black text-slate-900 tracking-tighter mb-2">{selectedSo.code}</h3>
                    <p className="text-base text-slate-500 font-medium leading-relaxed">{selectedSo.description}</p>
                  </div>
                  <div className="flex flex-col gap-2 shrink-0">
                    <button 
                      onClick={() => setIsAddingData(!isAddingData)}
                      className="px-6 py-3 bg-blue-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl shadow-blue-500/20 hover:scale-[1.02] transition-all"
                    >
                      <i className={`fas ${isAddingData ? 'fa-times' : 'fa-plus'} mr-2`}></i> {isAddingData ? 'CANCEL' : 'ADD ATTAINMENT'}
                    </button>
                    <button 
                      onClick={getAIAdvice}
                      disabled={isAnalyzing}
                      className="px-6 py-3 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-xl hover:scale-[1.02] transition-all disabled:opacity-50"
                    >
                      <i className={`fas ${isAnalyzing ? 'fa-spinner fa-spin' : 'fa-brain'} mr-2`}></i> AI AUDIT RECOMMEND
                    </button>
                  </div>
                </div>

                {isAddingData && (
                  <div className="mb-10 p-8 bg-slate-900 rounded-[2rem] text-white animate-in slide-in-from-top-4 shadow-2xl">
                     <h4 className="text-blue-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
                        <i className="fas fa-plus-circle"></i> New Attainment Entry
                     </h4>
                     <form onSubmit={handleAddAttainment} className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="flex flex-col gap-2">
                           <label className="text-[9px] font-black uppercase tracking-widest text-white/40 ml-1">Period</label>
                           <input 
                              type="month" 
                              required
                              value={newData.date}
                              onChange={e => setNewData({...newData, date: e.target.value})}
                              className="bg-white/5 border border-white/10 p-4 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
                           />
                        </div>
                        <div className="flex flex-col gap-2">
                           <label className="text-[9px] font-black uppercase tracking-widest text-white/40 ml-1">Attainment (%)</label>
                           <input 
                              type="number" 
                              required
                              min="0" max="100"
                              placeholder="e.g. 85"
                              value={newData.value || ''}
                              onChange={e => setNewData({...newData, value: Number(e.target.value)})}
                              className="bg-white/5 border border-white/10 p-4 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all" 
                           />
                        </div>
                        <div className="flex flex-col gap-2 relative">
                           <label className="text-[9px] font-black uppercase tracking-widest text-white/40 ml-1">Assessment Method</label>
                           <div className="relative">
                              <select 
                                 value={methodType}
                                 onChange={e => setMethodType(e.target.value)}
                                 className="w-full bg-white/5 border border-white/10 p-4 pr-10 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none cursor-pointer"
                              >
                                 <option value="Exam" className="bg-slate-800">Exam (Written)</option>
                                 <option value="Project" className="bg-slate-800">Project / Portfolio</option>
                                 <option value="Presentation" className="bg-slate-800">Presentation</option>
                                 <option value="Practical" className="bg-slate-800">Practical Performance</option>
                                 <option value="Other" className="bg-slate-800">Other / Custom...</option>
                              </select>
                              <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-white/20">
                                 <i className="fas fa-chevron-down text-xs"></i>
                              </div>
                           </div>
                        </div>
                        {methodType === 'Other' && (
                           <div className="md:col-span-3 flex flex-col gap-2 animate-in slide-in-from-top-2 pt-2">
                              <label className="text-[9px] font-black uppercase tracking-widest text-blue-400 ml-1">Specify Custom Method</label>
                              <input 
                                 type="text" 
                                 required
                                 placeholder="e.g., Industrial Observation, Viva Voce..." 
                                 value={newData.method}
                                 onChange={e => setNewData({...newData, method: e.target.value})}
                                 className="bg-white/5 border border-white/10 p-4 rounded-xl text-sm font-bold outline-none focus:ring-2 focus:ring-blue-500 w-full transition-all" 
                              />
                           </div>
                        )}
                        <button type="submit" className="md:col-span-3 py-4 bg-blue-600 rounded-xl font-black uppercase tracking-[0.2em] shadow-xl shadow-blue-600/20 active:scale-[0.98] transition-all hover:bg-blue-500 mt-2">
                           Commit to ABET Matrix
                        </button>
                     </form>
                  </div>
                )}

                {aiAdvice && (
                  <div className="mb-10 p-8 bg-blue-50/50 border border-blue-100 rounded-[2rem] relative group">
                    <div className="absolute top-0 right-0 p-6 opacity-5">
                      <i className="fas fa-closed-captioning text-4xl text-blue-600"></i>
                    </div>
                    <h4 className="text-blue-600 text-[10px] font-black uppercase tracking-[0.2em] mb-4">Criterion 4: Closing the Loop Advice</h4>
                    <p className="text-sm font-semibold text-slate-800 leading-relaxed italic">"{aiAdvice}"</p>
                  </div>
                )}

                <div className="h-80 w-full mb-10">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={selectedSo.history}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                      <XAxis dataKey="date" fontSize={10} axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontWeight: 800}} />
                      <YAxis fontSize={10} axisLine={false} tickLine={false} domain={[0, 100]} />
                      <Tooltip 
                        contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 25px 50px -12px rgb(0 0 0 / 0.15)', padding: '20px' }}
                      />
                      <ReferenceLine y={selectedSo.target} stroke="#e2e8f0" strokeDasharray="10 5" label={{ value: `TARGET: ${selectedSo.target}%`, position: 'right', fontSize: 10, fill: '#64748b', fontWeight: 'black' }} />
                      <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={5} dot={{ r: 8, fill: '#3b82f6', strokeWidth: 4, stroke: '#fff' }} activeDot={{ r: 10 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            ) : (
              <div className="bg-white rounded-[2.5rem] p-20 text-center border border-slate-100">
                <i className="fas fa-chart-area text-6xl text-slate-100 mb-6"></i>
                <p className="text-slate-400 font-black uppercase tracking-widest">Select an outcome for trend analysis</p>
              </div>
            )}
          </div>

          <div className="lg:col-span-4 bg-slate-900 rounded-[2.5rem] p-8 text-white shadow-2xl h-fit">
            <h3 className="text-lg font-black uppercase tracking-widest mb-8 text-blue-400 flex items-center justify-between">
              SO Matrix
              <span className="text-[10px] text-slate-500 font-bold tracking-normal">{outcomes.length} Active</span>
            </h3>
            <div className="space-y-4">
              {outcomes.map(so => (
                <button 
                  key={so.id}
                  onClick={() => setSelectedSoId(so.id)}
                  className={`w-full text-left p-6 rounded-3xl border transition-all ${
                    selectedSoId === so.id 
                    ? 'bg-blue-600 border-blue-500 shadow-xl scale-[1.03] ring-4 ring-blue-500/20' 
                    : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10'
                  }`}
                >
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-xs font-black tracking-widest">{so.code}</span>
                    <i className={`fas fa-caret-${so.attainment >= so.target ? 'up text-emerald-400' : 'down text-rose-400'}`}></i>
                  </div>
                  <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden mb-4">
                    <div className="h-full bg-white transition-all duration-1000" style={{ width: `${so.attainment}%` }}></div>
                  </div>
                  <div className="flex justify-between text-[10px] font-black uppercase">
                     <span className="text-white/40">Target {so.target}%</span>
                     <span>{so.attainment}%</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {activeView === 'ssr' && (
        <div className="bg-white rounded-[3rem] border border-slate-100 p-12 animate-in slide-in-from-bottom-10 shadow-sm max-w-5xl mx-auto text-center relative overflow-hidden">
           <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-600 via-slate-900 to-blue-600"></div>
           <div className="w-24 h-24 bg-blue-50 text-blue-600 rounded-[2.5rem] flex items-center justify-center mx-auto mb-10 text-4xl shadow-inner border border-blue-100">
              <i className="fas fa-certificate"></i>
           </div>
           <h3 className="text-5xl font-black text-slate-900 tracking-tighter mb-6">Quality Assurance Package</h3>
           <p className="text-slate-500 font-medium text-xl leading-relaxed max-w-2xl mx-auto mb-12">
              Integrated Self-Study Report (SSR) generator for ABET/ETA compliance. 
              Automatically includes institutional legislative audits and historical attainment loops.
           </p>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <button 
                onClick={() => setIsCertificatePreview(true)}
                className="flex flex-col items-center justify-center gap-4 p-8 bg-slate-50 border border-slate-200 rounded-[2.5rem] hover:bg-white hover:shadow-2xl hover:border-blue-200 transition-all group"
              >
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-blue-600 shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
                  <i className="fas fa-file-contract text-xl"></i>
                </div>
                <span className="font-black uppercase tracking-widest text-[10px] text-slate-900">Preview Certificate</span>
              </button>
              <button className="flex flex-col items-center justify-center gap-4 p-8 bg-slate-900 text-white rounded-[2.5rem] shadow-2xl hover:scale-[1.03] transition-all group">
                <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-blue-400 group-hover:rotate-12 transition-transform">
                  <i className="fas fa-file-pdf text-xl"></i>
                </div>
                <span className="font-black uppercase tracking-widest text-[10px]">Download SSR PDF</span>
              </button>
              <button className="flex flex-col items-center justify-center gap-4 p-8 bg-slate-50 border border-slate-200 rounded-[2.5rem] hover:bg-white hover:shadow-2xl hover:border-blue-200 transition-all group">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-slate-400 shadow-sm border border-slate-100 group-hover:scale-110 transition-transform">
                  <i className="fas fa-database text-xl"></i>
                </div>
                <span className="font-black uppercase tracking-widest text-[10px] text-slate-900">Export Raw Data</span>
              </button>
           </div>
        </div>
      )}

      {isCertificatePreview && (
        <div className="fixed inset-0 bg-slate-900/90 z-50 flex items-center justify-center p-6 animate-in fade-in duration-300 backdrop-blur-md">
           <div className="bg-white max-w-4xl w-full p-12 rounded-[3rem] shadow-2xl relative overflow-hidden border-[12px] border-double border-slate-100">
              <button 
                onClick={() => setIsCertificatePreview(false)}
                className="absolute top-6 right-6 text-slate-300 hover:text-slate-900 transition-colors"
              >
                <i className="fas fa-times text-xl"></i>
              </button>
              
              <div className="flex flex-col items-center text-center space-y-10">
                 <div className="flex items-center gap-6">
                    <img src="https://api.dicebear.com/7.x/initials/svg?seed=FTVTI&backgroundColor=0f172a" className="w-20 h-20 rounded-full shadow-lg border-4 border-white" alt="logo" />
                    <div className="text-left border-l-2 border-slate-900 pl-6">
                       <h4 className="text-2xl font-black text-slate-900 uppercase tracking-tighter">FDRE Technical and Vocational</h4>
                       <p className="text-lg font-black text-blue-600 uppercase tracking-widest">Training Institute</p>
                    </div>
                 </div>

                 <div className="space-y-4">
                    <p className="text-xs font-black text-slate-400 uppercase tracking-[0.4em]">Statement of Accreditation Readiness</p>
                    <h1 className="text-5xl font-black text-slate-900 tracking-tighter">CERTIFICATE OF COMPLIANCE</h1>
                 </div>

                 <div className="max-w-2xl text-lg font-medium text-slate-600 italic leading-relaxed">
                    This document certifies that the institution has completed its 2025 Comprehensive Quality Audit
                    in accordance with Ethiopian TVET Legislation and ABET Engineering Technology Criteria.
                 </div>

                 <div className="grid grid-cols-2 gap-20 w-full mt-10">
                    <div className="text-center border-t border-slate-900 pt-4">
                       <p className="text-sm font-black text-slate-900">DR. BIRUK KEDIR</p>
                       <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Director General, FDRE TVTI</p>
                    </div>
                    <div className="text-center border-t border-slate-900 pt-4">
                       <p className="text-sm font-black text-slate-900">{new Date().toLocaleDateString()}</p>
                       <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Date of Validation</p>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default ABETCompliance;
