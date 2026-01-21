import React from 'react';
import { Settings, BookOpen, ShieldCheck, LayoutDashboard, Database } from 'lucide-react';
import SidebarItem from './SidebarItem';

const Sidebar = ({ activeTab, onTabChange, stats }) => {
  return (
    <nav className="fixed left-0 top-0 h-full w-64 bg-white/80 backdrop-blur-sm border-r border-slate-200 p-6 hidden md:block">
      <div className="flex items-center gap-2 mb-10 px-2">
        <div className="p-2 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg">
          <Settings className="text-white" size={24} />
        </div>
        <div>
          <span className="font-bold text-xl tracking-tight">Sistemas V</span>
          <p className="text-xs text-slate-500">Con Firebase</p>
        </div>
      </div>
      
      <div className="space-y-2">
        <SidebarItem 
          icon={BookOpen} 
          label="Tutorial Teórico" 
          tab="tutorial" 
          isActive={activeTab === 'tutorial'}
          onClick={() => onTabChange('tutorial')}
        />
        <SidebarItem 
          icon={ShieldCheck} 
          label="Herramienta Auditoría" 
          tab="auditoria" 
          isActive={activeTab === 'auditoria'}
          onClick={() => onTabChange('auditoria')}
        />
        <SidebarItem 
          icon={LayoutDashboard} 
          label="Gestión Mantenimiento" 
          tab="dashboard" 
          count={stats.open}
          isActive={activeTab === 'dashboard'}
          onClick={() => onTabChange('dashboard')}
        />
      </div>

      <div className="mt-8 p-4 bg-gradient-to-r from-blue-50 to-emerald-50 rounded-xl border border-blue-100">
        <div className="flex items-center gap-2 text-blue-700">
          <Database size={16} />
          <span className="text-sm font-medium">Firebase Conectado</span>
        </div>
        <p className="text-xs text-slate-500 mt-1">{stats.total} tickets sincronizados</p>
      </div>
    </nav>
  );
};

export default Sidebar;
