
import React from 'react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', icon: 'fa-chart-line', label: 'KPI Dashboard' },
    { id: 'abet', icon: 'fa-shield-halved', label: 'ABET Portal' },
    { id: 'legislative', icon: 'fa-gavel', label: 'Legislative Audit' },
    { id: 'programs', icon: 'fa-graduation-cap', label: 'Programs' },
    { id: 'documents', icon: 'fa-file-alt', label: 'Evidence Vault' },
    { id: 'improvement', icon: 'fa-sync', label: 'PDCA Cycle' },
  ];

  return (
    <div className="w-64 bg-slate-900 h-screen fixed left-0 top-0 text-white p-4 hidden md:flex flex-col shadow-xl z-20">
      <div className="flex items-center gap-3 mb-10 px-2">
        <div className="bg-blue-600 p-2 rounded-xl shadow-lg shadow-blue-500/20">
          <i className="fas fa-microchip text-xl"></i>
        </div>
        <div>
          <h1 className="font-black text-sm tracking-widest uppercase leading-tight">FDRE TVT</h1>
          <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">Performance Pro</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
              activeTab === item.id 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-900/40' 
                : 'text-slate-500 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <i className={`fas ${item.icon} w-5 transition-transform group-hover:scale-110`}></i>
            <span className="font-bold text-xs uppercase tracking-widest">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="pt-4 border-t border-white/5 space-y-1 text-slate-600">
         <div className="px-4 py-2 text-[8px] font-black uppercase tracking-[0.2em]">Institutional Stats</div>
         <div className="px-4 py-2 space-y-4">
            <div className="space-y-1">
               <div className="flex justify-between text-[9px] font-bold">
                  <span>Senate Compliance</span>
                  <span>95%</span>
               </div>
               <div className="h-1 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 w-[95%]"></div>
               </div>
            </div>
         </div>
      </div>

      <div className="pt-4 border-t border-white/5 space-y-1">
        <button className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest">
          <i className="fas fa-cog w-5"></i>
          <span>Settings</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
