 function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { create } from 'zustand';











export const useBookingStore = create((set) => ({
  currentBooking: null,
  bookings: [],
  setCurrentBooking: (booking) => set({ currentBooking: booking }),
  setBookings: (bookings) => set({ bookings }),
  addBooking: (booking) =>
    set((state) => ({ bookings: [booking, ...state.bookings] })),
  updateBooking: (id, updates) =>
    set((state) => ({
      bookings: state.bookings.map((b) =>
        b._id === id ? { ...b, ...updates } : b
      ),
      currentBooking:
        _optionalChain([state, 'access', _ => _.currentBooking, 'optionalAccess', _2 => _2._id]) === id
          ? { ...state.currentBooking, ...updates }
          : state.currentBooking,
    })),
}));
