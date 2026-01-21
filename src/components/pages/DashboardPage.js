import React, { useState } from 'react';
import { Database, AlertCircle, CheckCircle2, BarChart3, PlusCircle, Settings } from 'lucide-react';
import StatCard from '../StatCard';
import TicketCard from '../TicketCard';

const DashboardPage = ({ 
  stats, 
  tickets, 
  loading, 
  newTicket, 
  setNewTicket, 
  onAddTicket,
  onToggleStatus,
  onUpdatePriority,
  onDeleteTicket 
}) => {
  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <div className="text-center mb-8">
        <h2 className="text-4xl font-black bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">
          Gestión de Mantenimiento
        </h2>
        <p className="text-slate-500">Controla y organiza tus tickets de mantenimiento</p>
      </div>

      {/* Estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard icon={Database} label="Total Tickets" value={stats.total} color="blue" />
        <StatCard icon={AlertCircle} label="Abiertos" value={stats.open} color="red" />
        <StatCard icon={CheckCircle2} label="Resueltos" value={stats.resolved} color="emerald" />
        <StatCard icon={BarChart3} label="Tipos" value={Object.keys(stats.types).length} color="purple" />
      </div>

      {/* Nuevo Ticket */}
      <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl border border-slate-200 shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          <div className="md:col-span-7">
            <input 
              type="text"
              placeholder="Describe el cambio o error..."
              className="w-full p-4 bg-slate-50/50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              value={newTicket.title}
              onChange={(e) => setNewTicket({...newTicket, title: e.target.value})}
              onKeyPress={(e) => e.key === 'Enter' && onAddTicket()}
            />
          </div>
          <div className="md:col-span-3">
            <select 
              className="w-full p-4 bg-slate-50/50 border border-slate-200 rounded-xl outline-none"
              value={newTicket.type}
              onChange={(e) => setNewTicket({...newTicket, type: e.target.value})}
            >
              <option>Correctivo</option>
              <option>Adaptativo</option>
              <option>Perfectivo</option>
              <option>Preventivo</option>
            </select>
          </div>
          <div className="md:col-span-2">
            <button 
              onClick={onAddTicket}
              disabled={!newTicket.title.trim()}
              className={`w-full h-full p-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${
                !newTicket.title.trim() 
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white shadow-lg shadow-blue-500/25'
              }`}
            >
              <PlusCircle size={20} /> Crear
            </button>
          </div>
        </div>
      </div>

      {/* Lista de Tickets */}
      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="mt-4 text-slate-500">Cargando tickets...</p>
          </div>
        ) : tickets.length === 0 ? (
          <div className="bg-gradient-to-r from-blue-50/50 to-emerald-50/50 border-2 border-dashed border-slate-300 rounded-2xl py-16 text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-blue-100 to-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Settings className="text-blue-400" size={32} />
            </div>
            <h3 className="text-xl font-bold text-slate-700">¡Todo bajo control!</h3>
            <p className="text-slate-500 mt-1">No hay tickets pendientes</p>
          </div>
        ) : (
          tickets.map(ticket => (
            <TicketCard 
              key={ticket.id} 
              ticket={ticket} 
              onToggleStatus={onToggleStatus}
              onUpdatePriority={onUpdatePriority}
              onDelete={onDeleteTicket}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
