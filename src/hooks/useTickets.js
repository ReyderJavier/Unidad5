import { useState, useEffect } from 'react';
import { 
  db, collection, addDoc, updateDoc, deleteDoc, doc, onSnapshot 
} from '../firebase';

export const useTickets = () => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);

  const ticketsRef = collection(db, "tickets");

  // 🔄 Cargar tickets desde Firebase
  useEffect(() => {
    const unsubscribe = onSnapshot(ticketsRef, (snapshot) => {
      const ticketsData = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
        date: doc.data().date || new Date().toLocaleDateString()
      }));
      setTickets(ticketsData);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // 🎫 Agregar Ticket
  const handleAddTicket = async (ticketData) => {
    if (!ticketData.title.trim()) {
      alert('Ingresa una descripción del ticket');
      return false;
    }
    
    try {
      await addDoc(ticketsRef, {
        ...ticketData,
        status: 'Abierto',
        date: new Date().toISOString(),
        createdAt: new Date().toISOString()
      });
      return true;
    } catch (error) {
      console.error("Error al agregar el ticket:", error);
      alert('Error al agregar el ticket');
      return false;
    }
  };

  // 🗑️ Eliminar Ticket
  const handleDeleteTicket = async (id) => {
    if (!window.confirm('¿Eliminar este ticket?')) return false;
    try {
      await deleteDoc(doc(db, "tickets", id));
      return true;
    } catch (error) {
      alert('Error al eliminar el ticket');
      return false;
    }
  };

  // ✏️ Cambiar Estado de Ticket
  const handleToggleStatus = async (id) => {
    const ticket = tickets.find(t => t.id === id);
    try {
      await updateDoc(doc(db, "tickets", id), {
        status: ticket.status === 'Abierto' ? 'Resuelto' : 'Abierto',
        updatedAt: new Date().toISOString()
      });
      return true;
    } catch (error) {
      alert('Error al actualizar el ticket');
      return false;
    }
  };

  // 📝 Actualizar Prioridad
  const handleUpdatePriority = async (id, priority) => {
    try {
      await updateDoc(doc(db, "tickets", id), { priority });
      return true;
    } catch (error) {
      alert('Error al actualizar la prioridad');
      return false;
    }
  };

  return {
    tickets,
    loading,
    handleAddTicket,
    handleDeleteTicket,
    handleToggleStatus,
    handleUpdatePriority
  };
};
