// 📊 Calcular Estadísticas
export const calculateStats = (tickets) => {
  return {
    total: tickets.length,
    open: tickets.filter(t => t.status === 'Abierto').length,
    resolved: tickets.filter(t => t.status === 'Resuelto').length,
    types: tickets.reduce((acc, t) => {
      acc[t.type] = (acc[t.type] || 0) + 1;
      return acc;
    }, {})
  };
};
