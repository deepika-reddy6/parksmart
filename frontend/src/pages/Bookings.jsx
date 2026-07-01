const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import { useEffect } from 'react';
import { useBooking } from '../hooks/useBooking';
import { useBookingStore } from '../store/bookingStore';
import BookingCard from '../components/BookingCard';

export default function Bookings() {
  const { fetchBookings, loading } = useBooking();
  const { bookings } = useBookingStore();

  useEffect(() => {
    fetchBookings();
  }, [fetchBookings]);

  return (
    _jsxDEV('div', { children: [
      _jsxDEV('div', { className: "mb-8", children: [
        _jsxDEV('h1', { className: "text-2xl md:text-3xl font-bold mb-2"   , children: "My Bookings" }, void 0, false, {fileName: _jsxFileName, lineNumber: 17}, this)
        , _jsxDEV('p', { className: "text-gray-400", children: "View and manage your parking reservations"     }, void 0, false, {fileName: _jsxFileName, lineNumber: 18}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 16}, this)

      , loading ? (
        _jsxDEV('div', { className: "flex items-center justify-center min-h-[30vh]"   , children: 
          _jsxDEV('div', { className: "animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full"      ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 23}, this )
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 22}, this)
      ) : bookings.length === 0 ? (
        _jsxDEV('div', { className: "card text-center py-12"  , children: [
          _jsxDEV('p', { className: "text-gray-500 mb-4" , children: "No bookings yet"  }, void 0, false, {fileName: _jsxFileName, lineNumber: 27}, this)
          , _jsxDEV('a', { href: "/lots", className: "btn-primary inline-block" , children: "Find Parking"

          }, void 0, false, {fileName: _jsxFileName, lineNumber: 28}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 26}, this)
      ) : (
        _jsxDEV('div', { className: "grid gap-4 md:grid-cols-2"  , children: 
          bookings.map((booking) => (
            _jsxDEV(BookingCard, { booking: booking,}, booking._id, false, {fileName: _jsxFileName, lineNumber: 35}, this )
          ))
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 33}, this)
      )
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 15}, this)
  );
}
