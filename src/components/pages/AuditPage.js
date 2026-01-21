import React from 'react';
import { Search, CheckCircle2 } from 'lucide-react';

const AuditPage = ({ codeToAudit, setCodeToAudit, auditResults, onRunAudit }) => {
  return (
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-black bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
          Linter de Auditoría
        </h2>
        <p className="text-slate-500">Analiza tu código en tiempo real</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <label className="text-sm font-bold text-slate-700">Código a analizar</label>
            <span className="text-xs text-slate-500">{codeToAudit.split('\n').length} líneas</span>
          </div>
          <textarea 
            className="w-full h-96 p-4 font-mono text-sm bg-slate-900 text-emerald-300 rounded-2xl border-2 border-slate-800 shadow-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
            value={codeToAudit}
            onChange={(e) => setCodeToAudit(e.target.value)}
            placeholder="// Escribe tu código aquí..."
          />
          <button 
            onClick={onRunAudit}
            className="w-full py-4 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold rounded-2xl transition-all shadow-lg shadow-blue-500/25 flex items-center justify-center gap-3"
          >
            <Search size={20} /> 
            <span>Ejecutar Auditoría</span>
          </button>
        </div>

        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-slate-200 shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-slate-50 to-blue-50 px-6 py-4 border-b border-slate-200">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-lg">Hallazgos</h3>
              <span className="bg-gradient-to-r from-blue-600 to-blue-700 text-white text-sm px-3 py-1 rounded-full">
                {auditResults.length} problemas
              </span>
            </div>
          </div>
          <div className="p-4 space-y-3 max-h-[460px] overflow-y-auto">
            {auditResults.length === 0 ? (
              <div className="text-center py-16 text-slate-400">
                <div className="w-16 h-16 bg-gradient-to-r from-blue-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="text-emerald-400" size={32} />
                </div>
                <p className="font-medium">Código limpio</p>
                <p className="text-sm mt-1">No se encontraron problemas</p>
              </div>
            ) : (
              auditResults.map((res, i) => (
                <div key={i} className={`p-4 rounded-xl border-l-4 ${
                  res.severity === 'Media' 
                    ? 'bg-gradient-to-r from-amber-50/50 to-amber-50 border-amber-400' 
                    : 'bg-gradient-to-r from-slate-50/50 to-blue-50/50 border-slate-300'
                }`}>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xs font-bold uppercase text-slate-500">Línea {res.line}</span>
                    <span className={`text-xs font-bold px-2 py-1 rounded-full ${
                      res.severity === 'Media' 
                        ? 'bg-amber-100 text-amber-700' 
                        : 'bg-slate-100 text-slate-600'
                    }`}>
                      {res.severity}
                    </span>
                  </div>
                  <p className="text-slate-700">{res.msg}</p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuditPage;
