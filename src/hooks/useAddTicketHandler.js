import { useCallback } from 'react';

export const useAddTicketHandler = (handleAddTicket, resetNewTicket) => {
  const handleAddTicketWithReset = useCallback(async (newTicket) => {
    const success = await handleAddTicket(newTicket);
    if (success) {
      resetNewTicket();
    }
  }, [handleAddTicket, resetNewTicket]);

  return { handleAddTicketWithReset };
};
