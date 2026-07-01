const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime"; function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, XCircle } from 'lucide-react';
import { useBooking } from '../hooks/useBooking';
import QRDisplay from '../components/QRDisplay';

import {
  formatCurrency,
  formatDateTime,
  getStatusColor,
  getTimeRemaining,
} from '../utils/formatters';

export default function BookingDetail() {
  const { id } = useParams();
  const { fetchBooking, cancelBooking, loading } = useBooking();
  const [booking, setBooking] = useState(null);
  const [countdown, setCountdown] = useState('');

  useEffect(() => {
    if (!id) return;
    fetchBooking(id).then(setBooking).catch(() => {});
  }, [id, fetchBooking]);

  useEffect(() => {
    if (!booking || !['CONFIRMED', 'ACTIVE'].includes(booking.status)) return;

    const interval = setInterval(() => {
      setCountdown(getTimeRemaining(booking.endTime));
    }, 1000);

    setCountdown(getTimeRemaining(booking.endTime));
    return () => clearInterval(interval);
  }, [booking]);

  const handleCancel = async () => {
    if (!id || !booking) return;
    if (!confirm('Are you sure you want to cancel this booking?')) return;
    const updated = await cancelBooking(id);
    setBooking(updated);
  };

  if (loading || !booking) {
    return (
      _jsxDEV('div', { className: "flex items-center justify-center min-h-[50vh]"   , children: 
        _jsxDEV('div', { className: "animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full"      ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 46}, this )
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 45}, this)
    );
  }

  const lot = typeof booking.lotId === 'object' ? booking.lotId : null;
  const slot = typeof booking.slotId === 'object' ? booking.slotId : null;
  const vehicle = typeof booking.vehicleId === 'object' ? booking.vehicleId : null;

  return (
    _jsxDEV('div', { className: "max-w-2xl mx-auto" , children: [
      _jsxDEV(Link, {
        to: "/bookings",
        className: "inline-flex items-center gap-2 text-gray-400 hover:text-accent mb-6"     ,
 children: [
        _jsxDEV(ArrowLeft, { size: 18,}, void 0, false, {fileName: _jsxFileName, lineNumber: 61}, this ), "Back to Bookings"

      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 57}, this)

      , _jsxDEV('div', { className: "flex items-start justify-between mb-6"   , children: [
        _jsxDEV('div', { children: [
          _jsxDEV('h1', { className: "text-2xl font-bold" , children: _optionalChain([lot, 'optionalAccess', _ => _.name]) || 'Booking Details'}, void 0, false, {fileName: _jsxFileName, lineNumber: 67}, this)
          , _jsxDEV('p', { className: "text-gray-400 flex items-center gap-1 mt-1"    , children: [
            _jsxDEV(MapPin, { size: 14,}, void 0, false, {fileName: _jsxFileName, lineNumber: 69}, this ), "Slot "
             , _optionalChain([slot, 'optionalAccess', _2 => _2.slotNumber])
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 68}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 66}, this)
        , _jsxDEV('span', {
          className: `px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(booking.status)}`,
 children: 
          booking.status
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 73}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 65}, this)

      , ['CONFIRMED', 'ACTIVE'].includes(booking.status) && (
        _jsxDEV('div', { className: "card mb-6 bg-accent/10 border-accent/30"   , children: [
          _jsxDEV('div', { className: "flex items-center gap-2 text-accent"   , children: [
            _jsxDEV(Clock, { size: 20,}, void 0, false, {fileName: _jsxFileName, lineNumber: 83}, this )
            , _jsxDEV('span', { className: "font-medium", children: "Time Remaining" }, void 0, false, {fileName: _jsxFileName, lineNumber: 84}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 82}, this)
          , _jsxDEV('p', { className: "text-2xl font-bold mt-2"  , children: countdown}, void 0, false, {fileName: _jsxFileName, lineNumber: 86}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 81}, this)
      )

      , _jsxDEV('div', { className: "grid md:grid-cols-2 gap-6"  , children: [
        _jsxDEV('div', { className: "card space-y-4" , children: [
          _jsxDEV('h3', { className: "font-semibold", children: "Booking Info" }, void 0, false, {fileName: _jsxFileName, lineNumber: 92}, this)
          , _jsxDEV('div', { className: "space-y-2 text-sm" , children: [
            _jsxDEV('div', { className: "flex justify-between" , children: [
              _jsxDEV('span', { className: "text-gray-400", children: "Start"}, void 0, false, {fileName: _jsxFileName, lineNumber: 95}, this)
              , _jsxDEV('span', { children: formatDateTime(booking.startTime)}, void 0, false, {fileName: _jsxFileName, lineNumber: 96}, this)
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 94}, this)
            , _jsxDEV('div', { className: "flex justify-between" , children: [
              _jsxDEV('span', { className: "text-gray-400", children: "End"}, void 0, false, {fileName: _jsxFileName, lineNumber: 99}, this)
              , _jsxDEV('span', { children: formatDateTime(booking.endTime)}, void 0, false, {fileName: _jsxFileName, lineNumber: 100}, this)
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 98}, this)
            , _jsxDEV('div', { className: "flex justify-between" , children: [
              _jsxDEV('span', { className: "text-gray-400", children: "Vehicle"}, void 0, false, {fileName: _jsxFileName, lineNumber: 103}, this)
              , _jsxDEV('span', { children: _optionalChain([vehicle, 'optionalAccess', _3 => _3.licensePlate]) || 'N/A'}, void 0, false, {fileName: _jsxFileName, lineNumber: 104}, this)
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 102}, this)
            , _jsxDEV('div', { className: "flex justify-between font-semibold"  , children: [
              _jsxDEV('span', { className: "text-gray-400", children: "Total"}, void 0, false, {fileName: _jsxFileName, lineNumber: 107}, this)
              , _jsxDEV('span', { className: "text-accent", children: formatCurrency(booking.totalAmount)}, void 0, false, {fileName: _jsxFileName, lineNumber: 108}, this)
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 106}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 93}, this)

          , ['PENDING', 'CONFIRMED'].includes(booking.status) && (
            _jsxDEV('button', {
              onClick: handleCancel,
              className: "flex items-center gap-2 text-red-400 hover:text-red-300 text-sm mt-4"      ,
 children: [
              _jsxDEV(XCircle, { size: 16,}, void 0, false, {fileName: _jsxFileName, lineNumber: 117}, this ), "Cancel Booking"

            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 113}, this)
          )
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 91}, this)

        , booking.qrCode && ['CONFIRMED', 'ACTIVE'].includes(booking.status) && (
          _jsxDEV('div', { className: "card", children: [
            _jsxDEV('h3', { className: "font-semibold mb-4 text-center"  , children: "Your QR Code"  }, void 0, false, {fileName: _jsxFileName, lineNumber: 125}, this)
            , _jsxDEV(QRDisplay, { qrCode: booking.qrCode, bookingId: booking._id,}, void 0, false, {fileName: _jsxFileName, lineNumber: 126}, this )
            , _jsxDEV('p', { className: "text-xs text-gray-500 text-center mt-3"   , children: "Show this QR at the parking entrance for check-in/out"

            }, void 0, false, {fileName: _jsxFileName, lineNumber: 127}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 124}, this)
        )

        , booking.status === 'PENDING' && (
          _jsxDEV('div', { className: "card md:col-span-2 text-center"  , children: [
            _jsxDEV('p', { className: "text-yellow-400 mb-4" , children: "Payment pending" }, void 0, false, {fileName: _jsxFileName, lineNumber: 135}, this)
            , _jsxDEV(Link, { to: `/payment/${booking._id}`, className: "btn-primary", children: "Complete Payment"

            }, void 0, false, {fileName: _jsxFileName, lineNumber: 136}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 134}, this)
        )
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 90}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 56}, this)
  );
}
