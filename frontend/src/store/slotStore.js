import { create } from 'zustand';
















export const useSlotStore = create((set) => ({
  slotsByFloor: {},
  floors: [],
  lotId: null,
  availableCount: 0,
  setSlotData: (lotId, floors, slotsByFloor) =>
    set({ lotId, floors, slotsByFloor }),
  updateSlot: (slotId, status) =>
    set((state) => {
      const newSlotsByFloor = { ...state.slotsByFloor };
      let oldStatus = null;

      for (const floor of Object.keys(newSlotsByFloor)) {
        newSlotsByFloor[Number(floor)] = newSlotsByFloor[Number(floor)].map(
          (slot) => {
            if (slot._id === slotId) {
              oldStatus = slot.status;
              return { ...slot, status };
            }
            return slot;
          }
        );
      }

      let availableDelta = 0;
      if (oldStatus === 'AVAILABLE' && status !== 'AVAILABLE') availableDelta = -1;
      if (oldStatus !== 'AVAILABLE' && status === 'AVAILABLE') availableDelta = 1;

      return {
        slotsByFloor: newSlotsByFloor,
        availableCount: state.availableCount + availableDelta,
      };
    }),
  setAvailableCount: (count) => set({ availableCount: count }),
}));
