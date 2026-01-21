import React from 'react';

const SidebarItem = ({ icon: Icon, label, tab, count = 0, isActive, onClick }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center justify-between px-4 py-3 rounded-xl transition-all ${
      isActive 
        ? 'bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 shadow-sm' 
        : 'hover:bg-slate-100 text-slate-500'
    }`}
  >
    <div className="flex items-center gap-3">
      <Icon size={20} />
      <span className="font-medium">{label}</span>
    </div>
    {count > 0 && (
      <span className="bg-red-500 text-white text-xs w-6 h-6 rounded-full flex items-center justify-center">
        {count}
      </span>
    )}
  </button>
);

export default SidebarItem;
