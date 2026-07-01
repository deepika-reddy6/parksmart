const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime"; function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { Link } from 'react-router-dom';
import { Calendar, MapPin, Clock, ChevronRight } from 'lucide-react';

import { formatCurrency, formatDateTime, getStatusColor } from '../utils/formatters';




export default function BookingCard({ booking }) {
  const lot =
    typeof booking.lotId === 'object' ? booking.lotId : null;
  const slot =
    typeof booking.slotId === 'object' ? booking.slotId : null;

  return (
    _jsxDEV(Link, {
      to: `/bookings/${booking._id}`,
      className: "card hover:border-accent/50 transition-colors block group"    ,
 children: [
      _jsxDEV('div', { className: "flex items-start justify-between mb-3"   , children: [
        _jsxDEV('div', { children: [
          _jsxDEV('h3', { className: "font-semibold text-white group-hover:text-accent transition-colors"   , children: 
            _optionalChain([lot, 'optionalAccess', _ => _.name]) || 'Parking Lot'
          }, void 0, false, {fileName: _jsxFileName, lineNumber: 23}, this)
          , _jsxDEV('p', { className: "text-sm text-gray-500 flex items-center gap-1 mt-1"     , children: [
            _jsxDEV(MapPin, { size: 14,}, void 0, false, {fileName: _jsxFileName, lineNumber: 27}, this ), "Slot "
             , _optionalChain([slot, 'optionalAccess', _2 => _2.slotNumber]) || 'N/A'
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 26}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 22}, this)
        , _jsxDEV('span', {
          className: `px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(booking.status)}`,
 children: 
          booking.status
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 31}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 21}, this)

      , _jsxDEV('div', { className: "grid grid-cols-2 gap-3 text-sm"   , children: [
        _jsxDEV('div', { className: "flex items-center gap-2 text-gray-400"   , children: [
          _jsxDEV(Calendar, { size: 14,}, void 0, false, {fileName: _jsxFileName, lineNumber: 40}, this )
          , formatDateTime(booking.startTime)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 39}, this)
        , _jsxDEV('div', { className: "flex items-center gap-2 text-gray-400"   , children: [
          _jsxDEV(Clock, { size: 14,}, void 0, false, {fileName: _jsxFileName, lineNumber: 44}, this )
          , formatDateTime(booking.endTime)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 43}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 38}, this)

      , _jsxDEV('div', { className: "flex items-center justify-between mt-4 pt-3 border-t border-dark-border"      , children: [
        _jsxDEV('span', { className: "text-accent font-bold" , children: formatCurrency(booking.totalAmount)}, void 0, false, {fileName: _jsxFileName, lineNumber: 50}, this)
        , _jsxDEV(ChevronRight, { size: 18, className: "text-gray-500 group-hover:text-accent" ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 51}, this )
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 49}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 17}, this)
  );
}
