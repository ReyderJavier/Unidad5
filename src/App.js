import React from 'react';
// Hooks personalizados
import { useNavigation } from './hooks/useNavigation';
import { useNewTicket } from './hooks/useNewTicket';
import { useTickets } from './hooks/useTickets';
import { useAudit } from './hooks/useAudit';
import { useAddTicketHandler } from './hooks/useAddTicketHandler';
import { usePageProps } from './hooks/usePageProps';

// Componentes
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';

// Utilidades
import { calculateStats } from './utils/statsCalculator';
import { renderActivePage } from './utils/pageRenderer';

const App = () => {
  // Navegación
  const { activeTab, setActiveTab } = useNavigation();

  // Nuevo ticket
  const { newTicket, setNewTicket, resetNewTicket } = useNewTicket();

  // Tickets
  const {
    tickets,
    loading,
    handleAddTicket,
    handleDeleteTicket,
    handleToggleStatus,
    handleUpdatePriority
  } = useTickets();

  // Auditoría
  const {
    codeToAudit,
    setCodeToAudit,
    auditResults,
    runAudit
  } = useAudit();

  // Estadísticas
  const stats = calculateStats(tickets);

  // Agregar ticket con reset
  const { handleAddTicketWithReset } = useAddTicketHandler(handleAddTicket, resetNewTicket);

  // Props organizadas para páginas
  const pageProps = usePageProps({
    codeToAudit,
    setCodeToAudit,
    auditResults,
    runAudit,
    stats,
    tickets,
    loading,
    newTicket,
    setNewTicket,
    handleAddTicketWithReset,
    handleToggleStatus,
    handleUpdatePriority,
    handleDeleteTicket
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50 text-slate-900 font-sans">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} stats={stats} />

      <main className="md:ml-64 p-4 md:p-8">
        {renderActivePage(activeTab, pageProps)}
      </main>

      <Footer stats={stats} />
    </div>
  );
};

export default App;