
import React from 'react';
import { KPI } from '../types';

interface KPICardProps {
  kpi: KPI;
}

const KPICard: React.FC<KPICardProps> = ({ kpi }) => {
  const isBelowTarget = kpi.value < kpi.target;
  
  return (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-blue-50 text-blue-600 rounded-lg">
          <i className="fas fa-chart-bar"></i>
        </div>
        <div className={`flex items-center gap-1 text-sm font-medium ${
          kpi.trend === 'up' ? 'text-emerald-600' : kpi.trend === 'down' ? 'text-rose-600' : 'text-slate-400'
        }`}>
          <i className={`fas fa-arrow-${kpi.trend === 'up' ? 'up' : kpi.trend === 'down' ? 'down' : 'right'}`}></i>
          {kpi.trend !== 'stable' && 'Trend'}
        </div>
      </div>
      
      <h3 className="text-slate-500 text-sm font-medium mb-1">{kpi.name}</h3>
      <div className="flex items-baseline gap-2 mb-2">
        <span className="text-3xl font-bold text-slate-900">{kpi.value}{kpi.unit}</span>
        <span className="text-slate-400 text-sm">Target: {kpi.target}{kpi.unit}</span>
      </div>

      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
        <div 
          className={`h-full transition-all duration-500 ${isBelowTarget ? 'bg-amber-400' : 'bg-emerald-500'}`}
          style={{ width: `${Math.min(100, (kpi.value / kpi.target) * 100)}%` }}
        ></div>
      </div>
      
      <p className="text-[10px] text-slate-400 mt-4 flex items-center gap-1">
        <i className="far fa-clock"></i>
        Updated {kpi.lastUpdated}
      </p>
    </div>
  );
};

export default KPICard;
