import React from 'react';

const StatCard = ({ icon: Icon, label, value, color = 'blue' }) => (
  <div className={`bg-white p-4 rounded-xl border border-slate-200 shadow-sm`}>
    <div className="flex items-center gap-3">
      <div className={`p-2 bg-${color}-100 rounded-lg`}>
        <Icon className={`text-${color}-600`} size={20} />
      </div>
      <div>
        <p className="text-xs font-bold text-slate-400 uppercase">{label}</p>
        <p className={`text-2xl font-bold text-${color}-600`}>{value}</p>
      </div>
    </div>
  </div>
);

export default StatCard;
