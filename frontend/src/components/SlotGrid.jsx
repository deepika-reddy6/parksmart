const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { useSlotStore } from '../store/slotStore';
import { useLiveSlots } from '../hooks/useLiveSlots';

import SlotCell from './SlotCell';
import FloorSelector from './FloorSelector';
import LiveCounter from './LiveCounter';






export default function SlotGrid({ lotId, availableCount: initialAvailable }) {
  const navigate = useNavigate();
  const { slotsByFloor, floors, setSlotData, availableCount, setAvailableCount } =
    useSlotStore();
  const [activeFloor, setActiveFloor] = useState(1);
  const [loading, setLoading] = useState(true);

  useLiveSlots(lotId);

  useEffect(() => {
    const fetchSlots = async () => {
      try {
        const { data } = await api.get






(`/lots/${lotId}/slots`);

        setSlotData(lotId, data.data.floors, data.data.slotsByFloor);
        if (data.data.floors.length > 0) {
          setActiveFloor(data.data.floors[0]);
        }
      } catch (error) {
        console.error('Failed to fetch slots:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSlots();
  }, [lotId, setSlotData]);

  useEffect(() => {
    if (initialAvailable !== undefined) {
      setAvailableCount(initialAvailable);
    }
  }, [initialAvailable, setAvailableCount]);

  const handleSlotClick = (slot) => {
    navigate(`/book/${slot._id}`);
  };

  const currentSlots = slotsByFloor[activeFloor] || [];

  if (loading) {
    return (
      _jsxDEV('div', { className: "flex items-center justify-center py-12"   , children: 
        _jsxDEV('div', { className: "animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full"      ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 66}, this )
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 65}, this)
    );
  }

  return (
    _jsxDEV('div', { className: "space-y-6", children: [
      _jsxDEV('div', { className: "flex flex-col sm:flex-row sm:items-center justify-between gap-4"     , children: [
        _jsxDEV(FloorSelector, {
          floors: floors,
          activeFloor: activeFloor,
          onFloorChange: setActiveFloor,}, void 0, false, {fileName: _jsxFileName, lineNumber: 74}, this
        )
        , _jsxDEV(LiveCounter, { available: availableCount,}, void 0, false, {fileName: _jsxFileName, lineNumber: 79}, this )
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 73}, this)

      , _jsxDEV('div', { className: "flex gap-4 flex-wrap text-sm"   , children: 
        [
          { status: 'AVAILABLE', color: 'bg-accent', label: 'Available' },
          { status: 'RESERVED', color: 'bg-yellow-500', label: 'Reserved' },
          { status: 'OCCUPIED', color: 'bg-red-500', label: 'Occupied' },
          { status: 'MAINTENANCE', color: 'bg-gray-500', label: 'Maintenance' },
        ].map(({ color, label }) => (
          _jsxDEV('div', { className: "flex items-center gap-2"  , children: [
            _jsxDEV('div', { className: `w-3 h-3 rounded ${color}`,}, void 0, false, {fileName: _jsxFileName, lineNumber: 90}, this )
            , _jsxDEV('span', { className: "text-gray-400", children: label}, void 0, false, {fileName: _jsxFileName, lineNumber: 91}, this)
          ]}, label, true, {fileName: _jsxFileName, lineNumber: 89}, this)
        ))
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 82}, this)

      , _jsxDEV('div', { className: "grid grid-cols-5 sm:grid-cols-8 md:grid-cols-10 gap-2"    , children: 
        currentSlots.map((slot) => (
          _jsxDEV(SlotCell, { slot: slot, onClick: handleSlotClick,}, slot._id, false, {fileName: _jsxFileName, lineNumber: 98}, this )
        ))
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 96}, this)

      , currentSlots.length === 0 && (
        _jsxDEV('p', { className: "text-center text-gray-500 py-8"  , children: "No slots on this floor"    }, void 0, false, {fileName: _jsxFileName, lineNumber: 103}, this)
      )
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 72}, this)
  );
}
