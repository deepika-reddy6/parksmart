const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime"; function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { useEffect, useState } from 'react';
import { IndianRupee, Car, Calendar, TrendingUp } from 'lucide-react';
import api from '../../services/api';

import { formatCurrency } from '../../utils/formatters';

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get('/admin/dashboard');
        setStats(data.data);
      } catch (error) {
        console.error('Failed to fetch dashboard:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      _jsxDEV('div', { className: "flex items-center justify-center min-h-[50vh]"   , children: 
        _jsxDEV('div', { className: "animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full"      ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 28}, this )
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 27}, this)
    );
  }

  const cards = [
    {
      label: 'Total Revenue',
      value: formatCurrency(_optionalChain([stats, 'optionalAccess', _ => _.totalRevenue]) || 0),
      icon: IndianRupee,
      color: 'text-accent',
    },
    {
      label: 'Occupancy Rate',
      value: `${_optionalChain([stats, 'optionalAccess', _2 => _2.occupancyRate]) || 0}%`,
      icon: TrendingUp,
      color: 'text-blue-400',
    },
    {
      label: "Today's Bookings",
      value: _optionalChain([stats, 'optionalAccess', _3 => _3.todayBookings]) || 0,
      icon: Calendar,
      color: 'text-yellow-400',
    },
    {
      label: 'Occupied Slots',
      value: `${_optionalChain([stats, 'optionalAccess', _4 => _4.occupiedSlots]) || 0} / ${_optionalChain([stats, 'optionalAccess', _5 => _5.totalSlots]) || 0}`,
      icon: Car,
      color: 'text-purple-400',
    },
  ];

  return (
    _jsxDEV('div', { children: [
      _jsxDEV('div', { className: "mb-8", children: [
        _jsxDEV('h1', { className: "text-2xl md:text-3xl font-bold mb-2"   , children: "Admin Dashboard" }, void 0, false, {fileName: _jsxFileName, lineNumber: 63}, this)
        , _jsxDEV('p', { className: "text-gray-400", children: "Overview of parking operations"   }, void 0, false, {fileName: _jsxFileName, lineNumber: 64}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 62}, this)

      , _jsxDEV('div', { className: "grid gap-4 sm:grid-cols-2 xl:grid-cols-4"   , children: 
        cards.map(({ label, value, icon: Icon, color }) => (
          _jsxDEV('div', { className: "card", children: [
            _jsxDEV('div', { className: "flex items-center justify-between mb-3"   , children: [
              _jsxDEV('span', { className: "text-gray-400 text-sm" , children: label}, void 0, false, {fileName: _jsxFileName, lineNumber: 71}, this)
              , _jsxDEV(Icon, { size: 20, className: color,}, void 0, false, {fileName: _jsxFileName, lineNumber: 72}, this )
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 70}, this)
            , _jsxDEV('p', { className: "text-2xl font-bold" , children: value}, void 0, false, {fileName: _jsxFileName, lineNumber: 74}, this)
          ]}, label, true, {fileName: _jsxFileName, lineNumber: 69}, this)
        ))
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 67}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 61}, this)
  );
}
