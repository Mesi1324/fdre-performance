
import React from 'react';
import { ActionPlan } from '../types';

interface PDCAProps {
  plans: ActionPlan[];
}

const PDCAWorkflow: React.FC<PDCAProps> = ({ plans }) => {
  const stages = [
    { id: 'Plan', color: 'bg-blue-500', icon: 'fa-pencil-alt', desc: 'Define goals & processes' },
    { id: 'Do', color: 'bg-amber-500', icon: 'fa-cogs', desc: 'Implement action plans' },
    { id: 'Check', color: 'bg-rose-500', icon: 'fa-search', desc: 'Monitor & evaluate results' },
    { id: 'Act', color: 'bg-emerald-500', icon: 'fa-check-double', desc: 'Standardize & scale' },
  ];

  return (
    <div className="space-y-8">
      <header>
        <h2 className="text-2xl font-bold text-slate-900">PDCA Continuous Improvement</h2>
        <p className="text-slate-500">Systematic institutional quality enhancement cycle</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stages.map(stage => (
          <div key={stage.id} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 relative overflow-hidden group">
            <div className={`absolute top-0 right-0 w-24 h-24 ${stage.color} opacity-[0.03] -mr-8 -mt-8 rounded-full group-hover:scale-110 transition-transform`}></div>
            <div className={`w-10 h-10 ${stage.color} text-white rounded-xl flex items-center justify-center mb-4 shadow-lg shadow-current/20`}>
              <i className={`fas ${stage.icon}`}></i>
            </div>
            <h3 className="font-bold text-slate-900 text-lg mb-1">{stage.id}</h3>
            <p className="text-xs text-slate-400 mb-4">{stage.desc}</p>
            <div className="text-2xl font-bold text-slate-800">
              {plans.filter(p => p.stage === stage.id).length} <span className="text-xs font-normal text-slate-400 uppercase tracking-tight">Activities</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900">Active Action Plans</h3>
          <button className="text-sm font-medium text-blue-600 hover:text-blue-700">View All Archive</button>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            {plans.map(plan => (
              <div key={plan.id} className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 hover:border-blue-100 hover:bg-blue-50/10 transition-all cursor-pointer">
                <div className={`w-2 h-12 rounded-full ${
                  plan.stage === 'Plan' ? 'bg-blue-400' : plan.stage === 'Do' ? 'bg-amber-400' : 'bg-emerald-400'
                }`}></div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">{plan.stage}</span>
                    <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">{plan.status}</span>
                  </div>
                  <h4 className="font-bold text-slate-800">{plan.title}</h4>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-1">{plan.description}</p>
                </div>
                <div className="text-right hidden sm:block">
                  <div className="text-xs font-bold text-slate-700">{plan.owner}</div>
                  <div className="text-[10px] text-rose-500 font-medium mt-1">Due {plan.deadline}</div>
                </div>
                <button className="w-8 h-8 flex items-center justify-center text-slate-400 hover:text-blue-600 transition-colors">
                  <i className="fas fa-chevron-right"></i>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PDCAWorkflow;
