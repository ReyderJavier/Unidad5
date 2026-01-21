import { useMemo } from 'react';

export const usePageProps = ({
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
}) => {
  return useMemo(() => ({
    codeToAudit,
    setCodeToAudit,
    auditResults,
    onRunAudit: runAudit,
    stats,
    tickets,
    loading,
    newTicket,
    setNewTicket,
    onAddTicket: handleAddTicketWithReset,
    onToggleStatus: handleToggleStatus,
    onUpdatePriority: handleUpdatePriority,
    onDeleteTicket: handleDeleteTicket
  }), [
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
  ]);
};
