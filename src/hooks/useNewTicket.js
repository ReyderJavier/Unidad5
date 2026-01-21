import { useState } from 'react';

export const useNewTicket = () => {
  const [newTicket, setNewTicket] = useState({ 
    title: '', 
    type: 'Correctivo', 
    priority: 'Media' 
  });

  const resetNewTicket = () => {
    setNewTicket({ title: '', type: 'Correctivo', priority: 'Media' });
  };

  return {
    newTicket,
    setNewTicket,
    resetNewTicket
  };
};
