
import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import DocumentRepo from './components/DocumentRepo';
import PDCAWorkflow from './components/PDCAWorkflow';
import ABETCompliance from './components/ABETCompliance';
import LegislativeAudit from './components/LegislativeAudit';
import { INITIAL_KPIS, INITIAL_DOCUMENTS, INITIAL_ACTION_PLANS, INITIAL_PROGRAMS, ABET_STUDENT_OUTCOMES } from './constants';
import { KPI, Document, ActionPlan, Program, StudentOutcome } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isOffline, setIsOffline] = useState(!navigator.onLine);
  const [kpis, setKpis] = useState<KPI[]>(INITIAL_KPIS);
  const [documents, setDocuments] = useState<Document[]>(INITIAL_DOCUMENTS);
  const [actionPlans, setActionPlans] = useState<ActionPlan[]>(INITIAL_ACTION_PLANS);
  const [programs, setPrograms] = useState<Program[]>(INITIAL_PROGRAMS);
  const [studentOutcomes, setStudentOutcomes] = useState<StudentOutcome[]>(ABET_STUDENT_OUTCOMES);

  useEffect(() => {
    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const addDocument = (doc: Document) => {
    setDocuments(prev => [doc, ...prev]);
  };

  const updateDocument = (updatedDoc: Document) => {
    setDocuments(prev => prev.map(doc => doc.id === updatedDoc.id ? updatedDoc : doc));
  };

  const updateStudentOutcome = (updatedSO: StudentOutcome) => {
    setStudentOutcomes(prev => prev.map(so => so.id === updatedSO.id ? updatedSO : so));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard kpis={kpis} />;
      case 'abet':
        return <ABETCompliance outcomes={studentOutcomes} onUpdateOutcome={updateStudentOutcome} />;
      case 'legislative':
        return <LegislativeAudit />;
      case 'documents':
        return <DocumentRepo documents={documents} addDocument={addDocument} updateDocument={updateDocument} />;
      case 'improvement':
        return <PDCAWorkflow plans={actionPlans} />;
      case 'programs':
        return (
          <div className="space-y-8">
             <header className="flex justify-between items-center bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100">
                <div>
                  <h2 className="text-3xl font-black text-slate-900 uppercase tracking-tighter">Institutional Catalog</h2>
                  <p className="text-slate-500 text-xs font-black uppercase tracking-[0.2em]">Senate Authorized Academic Units</p>
                </div>
                <button className="px-8 py-4 bg-blue-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-blue-700 transition-all shadow-2xl shadow-blue-500/20">
                  <i className="fas fa-plus mr-2"></i> Charter Program
                </button>
             </header>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {programs.map(p => (
                  <div key={p.id} className="bg-white p-10 rounded-[3rem] shadow-sm border border-slate-100 flex flex-col h-full hover:shadow-2xl hover:shadow-blue-900/5 transition-all group relative overflow-hidden">
                    <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-50 rounded-full opacity-0 group-hover:opacity-100 transition-all duration-1000 transform group-hover:scale-150 blur-3xl"></div>
                    <div className="flex justify-between items-start mb-8 relative z-10">
                      <span className="text-[10px] font-black text-blue-600 uppercase bg-blue-50 px-4 py-2 rounded-xl tracking-[0.15em] border border-blue-100">{p.code}</span>
                      <span className={`text-[10px] font-black px-4 py-2 rounded-full uppercase border tracking-widest ${
                        p.accreditationStatus === 'Compliant' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' : 'bg-amber-50 text-amber-600 border-amber-100'
                      }`}>
                        {p.accreditationStatus}
                      </span>
                    </div>
                    <h3 className="font-black text-slate-900 text-2xl mb-8 group-hover:text-blue-600 transition-colors leading-tight">{p.name}</h3>
                    <div className="space-y-8 flex-1 relative z-10">
                      <div className="space-y-6">
                        <div className="grid grid-cols-3 gap-4">
                           {['ETA', 'ISO', 'ABET'].map((std) => {
                             const score = std === 'ETA' ? p.readinessScore : std === 'ISO' ? p.intlReadinessScore : p.abetReadinessScore;
                             return (
                               <div key={std} className="flex flex-col gap-2">
                                 <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">{std}</span>
                                 <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                                   <div className={`h-full ${score > 80 ? 'bg-emerald-500' : score > 50 ? 'bg-blue-500' : 'bg-rose-500'} transition-all duration-1000`} style={{ width: `${score}%` }}></div>
                                 </div>
                                 <span className="text-[10px] font-black text-slate-900">{score}%</span>
                               </div>
                             );
                           })}
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-6 pt-8 border-t border-slate-50">
                        <div>
                          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1.5">Enrolled</p>
                          <p className="font-black text-slate-900 text-xl">{p.enrolled}</p>
                        </div>
                        <div>
                          <p className="text-[10px] text-slate-400 font-black uppercase tracking-widest mb-1.5">Competency</p>
                          <p className="font-black text-slate-900 text-xl">{p.passRate}%</p>
                        </div>
                      </div>
                    </div>
                    <button className="mt-10 w-full py-5 bg-slate-900 text-white text-[10px] font-black uppercase tracking-[0.2em] rounded-[1.5rem] hover:bg-blue-600 transition-all shadow-2xl shadow-blue-900/10 relative z-10">
                      View SSR Progress
                    </button>
                  </div>
                ))}
              </div>
          </div>
        );
      default:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-slate-300">
            <i className="fas fa-microchip text-7xl mb-8 opacity-10"></i>
            <h3 className="text-2xl font-black text-slate-400 uppercase tracking-widest text-center">Module Under Refinement<br/><span className="text-sm font-bold normal-case opacity-60 tracking-normal mt-2 block">Institutional AI Synchronization Active</span></h3>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 md:ml-64 p-6 md:p-12 overflow-y-auto max-w-[100vw]">
        {/* Mobile Nav */}
        <div className="md:hidden flex items-center justify-between mb-10 bg-white p-6 rounded-[2rem] shadow-sm border border-slate-100">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2.5 rounded-xl shadow-lg shadow-blue-500/20">
              <i className="fas fa-microchip text-white text-sm"></i>
            </div>
            <span className="font-black text-sm tracking-tighter uppercase">TVET PRO</span>
          </div>
          <div className="flex items-center gap-4">
             {isOffline && <i className="fas fa-wifi-slash text-rose-500 text-xs animate-pulse"></i>}
             <div className="w-12 h-12 rounded-[1.25rem] bg-slate-100 border-2 border-slate-200 shadow-sm overflow-hidden p-0.5">
                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=InstitutionalAdmin" className="rounded-xl" alt="user" />
             </div>
          </div>
        </div>

        {isOffline && (
          <div className="mb-10 bg-amber-50 border border-amber-200 text-amber-700 px-8 py-4 rounded-[2rem] flex items-center gap-4 text-[10px] font-black uppercase tracking-widest shadow-sm border-l-8 border-l-amber-400">
            <div className="w-3 h-3 bg-amber-500 rounded-full animate-ping"></div>
            Off-Network Mode: Syncing with Local DB
          </div>
        )}

        <div className="max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>

      {/* Mobile Bottom Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 px-8 pt-5 pb-10 flex justify-between items-center z-30 shadow-[0_-30px_60px_rgba(0,0,0,0.1)] rounded-t-[3.5rem]">
        {[
          { id: 'dashboard', icon: 'fa-chart-pie', label: 'Stats' },
          { id: 'abet', icon: 'fa-shield-halved', label: 'ABET' },
          { id: 'legislative', icon: 'fa-gavel', label: 'Legal' },
          { id: 'programs', icon: 'fa-graduation-cap', label: 'Acad' }
        ].map(nav => (
          <button 
            key={nav.id}
            onClick={() => setActiveTab(nav.id)} 
            className={`flex flex-col items-center gap-2.5 transition-all flex-1 ${activeTab === nav.id ? 'text-blue-600 scale-110' : 'text-slate-400'}`}
          >
            <div className={`p-3 rounded-2xl transition-all ${activeTab === nav.id ? 'bg-blue-50 shadow-inner' : ''}`}>
              <i className={`fas ${nav.icon} text-lg`}></i>
            </div>
            <span className="text-[9px] font-black uppercase tracking-widest">{nav.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default App;
