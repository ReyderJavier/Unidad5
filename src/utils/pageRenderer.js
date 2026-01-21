import React from 'react';

export const renderActivePage = (activeTab, props) => {
  const TutorialPage = require('../components/pages/TutorialPage').default;
  const AuditPage = require('../components/pages/AuditPage').default;
  const DashboardPage = require('../components/pages/DashboardPage').default;

  switch (activeTab) {
    case 'tutorial':
      return <TutorialPage />;
    case 'auditoria':
      return (
        <AuditPage
          codeToAudit={props.codeToAudit}
          setCodeToAudit={props.setCodeToAudit}
          auditResults={props.auditResults}
          onRunAudit={props.onRunAudit}
        />
      );
    case 'dashboard':
      return (
        <DashboardPage
          stats={props.stats}
          tickets={props.tickets}
          loading={props.loading}
          newTicket={props.newTicket}
          setNewTicket={props.setNewTicket}
          onAddTicket={props.onAddTicket}
          onToggleStatus={props.onToggleStatus}
          onUpdatePriority={props.onUpdatePriority}
          onDeleteTicket={props.onDeleteTicket}
        />
      );
    default:
      return <TutorialPage />;
  }
};
