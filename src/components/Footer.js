import React from 'react';

const Footer = ({ stats }) => {
  return (
    <footer className="md:ml-64 p-6 text-center text-slate-500 text-sm border-t border-slate-200/50 bg-white/50">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div>
            <span className="font-medium">Sistemas V</span>
            <span className="mx-2">•</span>
            <span>Unidad 5: Mantenimiento de Software</span>
          </div>
          <div className="flex items-center gap-2 mt-2 md:mt-0">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
            <span>Firebase sincronizado</span>
            <span className="text-xs bg-slate-100 px-2 py-1 rounded">{stats.total} tickets</span>
          </div>
        </div>
        <div className="mt-4 text-xs text-slate-400">
          {new Date().getFullYear()} • Ingeniería de Sistemas
        </div>
      </div>
    </footer>
  );
};

export default Footer;
