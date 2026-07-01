export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
};

export const formatDateTime = (date) => {
  return new Date(date).toLocaleString('en-IN', {
    dateStyle: 'medium',
    timeStyle: 'short',
  });
};

export const formatDate = (date) => {
  return new Date(date).toLocaleDateString('en-IN', {
    dateStyle: 'medium',
  });
};

export const formatTime = (date) => {
  return new Date(date).toLocaleTimeString('en-IN', {
    timeStyle: 'short',
  });
};

export const getStatusColor = (status) => {
  const colors = {
    PENDING: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    CONFIRMED: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    ACTIVE: 'bg-accent/20 text-accent border-accent/30',
    COMPLETED: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
    CANCELLED: 'bg-red-500/20 text-red-400 border-red-500/30',
    AVAILABLE: 'bg-accent/20 text-accent',
    OCCUPIED: 'bg-red-500/20 text-red-400',
    RESERVED: 'bg-yellow-500/20 text-yellow-400',
    MAINTENANCE: 'bg-gray-500/20 text-gray-400',
  };
  return colors[status] || 'bg-gray-500/20 text-gray-400';
};

export const getSlotStatusBg = (status) => {
  const colors = {
    AVAILABLE: 'bg-accent hover:bg-accent-dark',
    OCCUPIED: 'bg-red-500',
    RESERVED: 'bg-yellow-500',
    MAINTENANCE: 'bg-gray-500',
  };
  return colors[status] || 'bg-gray-500';
};

export const calculateHours = (start, end) => {
  const diff = new Date(end).getTime() - new Date(start).getTime();
  return Math.ceil(diff / (1000 * 60 * 60));
};

export const getTimeRemaining = (endTime) => {
  const diff = new Date(endTime).getTime() - Date.now();
  if (diff <= 0) return 'Expired';

  const hours = Math.floor(diff / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  return `${hours}h ${minutes}m ${seconds}s`;
};
