import React from 'react';
import { Code, LayoutDashboard } from 'lucide-react';

const TutorialPage = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="text-center py-8">
        <h1 className="text-5xl font-black bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent mb-4">
          Tutorial de Implementación
        </h1>
        <p className="text-slate-500 text-lg">Aprendiendo a auditar y mantener software profesionalmente.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200 shadow-lg">
          <div className="flex items-center gap-3 mb-4 text-blue-600">
            <Code size={24} />
            <h2 className="text-xl font-bold">Auditoría de Código</h2>
          </div>
          <p className="text-slate-600">
            Analiza código fuente sin ejecutarlo para detectar patrones que violen estándares de la industria.
          </p>
        </div>

        <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200 shadow-lg">
          <div className="flex items-center gap-3 mb-4 text-emerald-600">
            <LayoutDashboard size={24} />
            <h2 className="text-xl font-bold">Ciclo de Mantenimiento</h2>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Correctivo', 'Adaptativo', 'Perfectivo', 'Preventivo'].map(type => (
              <span key={type} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                {type}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TutorialPage;
