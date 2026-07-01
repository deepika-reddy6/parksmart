import { useEffect } from 'react';
import { useSlotStore } from '../store/slotStore';
import { connectSocket, subscribeToLot, unsubscribeFromLot } from '../services/socket';


export const useLiveSlots = (lotId) => {
  const { updateSlot, setAvailableCount } = useSlotStore();

  useEffect(() => {
    if (!lotId) return;

    const socket = connectSocket();

    subscribeToLot(lotId);

    const handleSlotUpdate = (data) => {
      updateSlot(data.slotId, data.status);
    };

    const handleAvailability = (data) => {
      if (data.lotId === lotId) {
        setAvailableCount(data.available);
      }
    };

    socket.on('slot:update', handleSlotUpdate);
    socket.on('lot:availability', handleAvailability);

    return () => {
      socket.off('slot:update', handleSlotUpdate);
      socket.off('lot:availability', handleAvailability);
      unsubscribeFromLot(lotId);
    };
  }, [lotId, updateSlot, setAvailableCount]);
};
