
import React from 'react';
import { LEGISLATIVE_BODIES } from '../constants';

const LegislativeAudit: React.FC = () => {
  return (
    <div className="space-y-8">
      <header className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center border border-emerald-100">
            <i className="fas fa-gavel"></i>
          </div>
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tighter">Senate Legislation Audit</h2>
            <p className="text-sm text-slate-500 font-medium">Compliance Monitoring with 2025 Statutes (Addis Ababa, Ethiopia)</p>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm">
          <h3 className="text-lg font-black text-slate-900 uppercase tracking-tighter mb-8 flex items-center gap-2">
            <i className="fas fa-users-cog text-blue-600"></i> Governing Body Adherence
          </h3>
          <div className="space-y-6">
            {LEGISLATIVE_BODIES.map(body => (
              <div key={body.id} className="p-5 rounded-3xl bg-slate-50 border border-slate-100 hover:border-blue-200 transition-all group">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h4 className="font-black text-slate-900 group-hover:text-blue-600 transition-colors">{body.name}</h4>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{body.role}</p>
                  </div>
                  <span className="text-xl font-black text-slate-900">{body.complianceScore}%</span>
                </div>
                <div className="grid grid-cols-2 gap-4 text-[10px] font-black uppercase tracking-widest">
                  <div className="flex items-center gap-2 text-slate-400">
                    <i className="fas fa-calendar-check"></i> {body.meetingFrequency}
                  </div>
                  <div className="flex items-center gap-2 text-slate-400">
                    <i className="fas fa-history"></i> Last: {body.lastMeeting}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <div className="bg-slate-900 rounded-[2rem] p-8 text-white shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <i className="fas fa-balance-scale text-6xl"></i>
            </div>
            <h3 className="text-lg font-black uppercase tracking-widest text-blue-400 mb-6">Legislative Critical Rules</h3>
            <div className="space-y-4">
              {[
                { art: '72.2', rule: 'Full training load fixed at 12 LEHs.', status: 'Active' },
                { art: '12.4', rule: 'Senate meetings min 3 sessions/year.', status: 'Check' },
                { art: '145.1', rule: '60% Training / 20% Research load mix.', status: 'Warning' }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 p-4 bg-white/5 rounded-2xl border border-white/10 items-center">
                  <span className="text-xs font-black text-blue-500 shrink-0">Art. {item.art}</span>
                  <p className="text-xs font-medium flex-1">{item.rule}</p>
                  <span className="text-[8px] font-black uppercase bg-blue-600 px-2 py-1 rounded">{item.status}</span>
                </div>
              ))}
            </div>
          </div>
          
          <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm flex flex-col justify-center items-center text-center">
             <div className="w-16 h-16 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mb-4">
                <i className="fas fa-file-invoice text-2xl"></i>
             </div>
             <h4 className="font-black text-slate-900 uppercase tracking-tighter mb-2">Generate Compliance Report</h4>
             <p className="text-xs text-slate-400 leading-relaxed mb-6">Export structured evidence of institutional adherence to FDRE TVTI Legislation for Ministry of Labor & Skills review.</p>
             <button className="w-full py-4 bg-slate-900 text-white rounded-2xl text-[10px] font-black uppercase tracking-[0.2em] shadow-xl hover:bg-blue-600 transition-all">
                Download Annual Audit PDF
             </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegislativeAudit;
