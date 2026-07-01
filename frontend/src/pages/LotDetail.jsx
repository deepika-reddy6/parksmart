const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Clock, IndianRupee } from 'lucide-react';
import api from '../services/api';
import SlotGrid from '../components/SlotGrid';

import { formatCurrency } from '../utils/formatters';

export default function LotDetail() {
  const { id } = useParams();
  const [lot, setLot] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchLot = async () => {
      if (!id) return;
      try {
        const { data } = await api.get(`/lots/${id}`);
        setLot(data.data);
      } catch (error) {
        console.error('Failed to fetch lot:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchLot();
  }, [id]);

  if (loading) {
    return (
      _jsxDEV('div', { className: "flex items-center justify-center min-h-[50vh]"   , children: 
        _jsxDEV('div', { className: "animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full"      ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 32}, this )
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 31}, this)
    );
  }

  if (!lot || !id) {
    return _jsxDEV('p', { className: "text-gray-500", children: "Lot not found"  }, void 0, false, {fileName: _jsxFileName, lineNumber: 38}, this);
  }

  return (
    _jsxDEV('div', { children: [
      _jsxDEV(Link, {
        to: "/lots",
        className: "inline-flex items-center gap-2 text-gray-400 hover:text-accent mb-6"     ,
 children: [
        _jsxDEV(ArrowLeft, { size: 18,}, void 0, false, {fileName: _jsxFileName, lineNumber: 47}, this ), "Back to Lots"

      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 43}, this)

      , _jsxDEV('div', { className: "card mb-8" , children: [
        _jsxDEV('h1', { className: "text-2xl font-bold mb-2"  , children: lot.name}, void 0, false, {fileName: _jsxFileName, lineNumber: 52}, this)
        , _jsxDEV('p', { className: "text-gray-400 flex items-center gap-1 mb-4"    , children: [
          _jsxDEV(MapPin, { size: 16,}, void 0, false, {fileName: _jsxFileName, lineNumber: 54}, this )
          , lot.address
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 53}, this)
        , _jsxDEV('div', { className: "flex flex-wrap gap-4 text-sm"   , children: [
          _jsxDEV('span', { className: "flex items-center gap-1"  , children: [
            _jsxDEV(IndianRupee, { size: 14, className: "text-accent",}, void 0, false, {fileName: _jsxFileName, lineNumber: 59}, this )
            , formatCurrency(lot.pricePerHour), "/hour"
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 58}, this)
          , _jsxDEV('span', { className: "flex items-center gap-1 text-gray-400"   , children: [
            _jsxDEV(Clock, { size: 14,}, void 0, false, {fileName: _jsxFileName, lineNumber: 63}, this )
            , lot.operatingHours.open, " - "  , lot.operatingHours.close
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 62}, this)
          , _jsxDEV('span', { className: "text-accent", children: [lot.availableCount, " slots available"  ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 66}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 57}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 51}, this)

      , _jsxDEV('h2', { className: "text-xl font-semibold mb-4"  , children: "Select a Slot"  }, void 0, false, {fileName: _jsxFileName, lineNumber: 70}, this)
      , _jsxDEV(SlotGrid, { lotId: id, availableCount: lot.availableCount,}, void 0, false, {fileName: _jsxFileName, lineNumber: 71}, this )
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 42}, this)
  );
}
