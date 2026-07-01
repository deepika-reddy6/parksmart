const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import { useEffect, useState } from 'react';
import api from '../../services/api';

import { getSlotStatusBg } from '../../utils/formatters';

export default function SlotManager() {
  const [lots, setLots] = useState([]);
  const [selectedLot, setSelectedLot] = useState('');
  const [slotsByFloor, setSlotsByFloor] = useState({});
  const [floors, setFloors] = useState([]);
  const [activeFloor, setActiveFloor] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.get('/lots').then(({ data }) => {
      setLots(data.data);
      if (data.data.length > 0) {
        setSelectedLot(data.data[0]._id);
      }
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    if (!selectedLot) return;
    api
      .get(
        `/admin/lots/${selectedLot}/slots`
      )
      .then(({ data }) => {
        const grouped = data.data.slotsByFloor;
        const floorKeys = Object.keys(grouped).map(Number).sort((a, b) => a - b);
        setSlotsByFloor(grouped);
        setFloors(floorKeys);
        if (floorKeys.length > 0) setActiveFloor(floorKeys[0]);
      });
  }, [selectedLot]);

  const updateStatus = async (slotId, status) => {
    try {
      await api.patch(`/admin/slots/${slotId}/status`, { status });
      setSlotsByFloor((prev) => {
        const updated = { ...prev };
        updated[activeFloor] = updated[activeFloor].map((s) =>
          s._id === slotId ? { ...s, status } : s
        );
        return updated;
      });
    } catch (error) {
      console.error('Failed to update slot:', error);
    }
  };

  const statuses = ['AVAILABLE', 'RESERVED', 'OCCUPIED', 'MAINTENANCE'];
  const currentSlots = slotsByFloor[activeFloor] || [];

  if (loading) {
    return (
      _jsxDEV('div', { className: "flex items-center justify-center min-h-[50vh]"   , children: 
        _jsxDEV('div', { className: "animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full"      ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 60}, this )
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 59}, this)
    );
  }

  return (
    _jsxDEV('div', { children: [
      _jsxDEV('div', { className: "mb-8", children: [
        _jsxDEV('h1', { className: "text-2xl md:text-3xl font-bold mb-2"   , children: "Slot Manager" }, void 0, false, {fileName: _jsxFileName, lineNumber: 68}, this)
        , _jsxDEV('p', { className: "text-gray-400", children: "Manually override slot statuses"   }, void 0, false, {fileName: _jsxFileName, lineNumber: 69}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 67}, this)

      , _jsxDEV('div', { className: "mb-6", children: [
        _jsxDEV('label', { className: "block text-sm text-gray-400 mb-1"   , children: "Select Lot" }, void 0, false, {fileName: _jsxFileName, lineNumber: 73}, this)
        , _jsxDEV('select', {
          value: selectedLot,
          onChange: (e) => setSelectedLot(e.target.value),
          className: "input-field max-w-md" ,
 children: 
          lots.map((lot) => (
            _jsxDEV('option', { value: lot._id, children: 
              lot.name
            }, lot._id, false, {fileName: _jsxFileName, lineNumber: 80}, this)
          ))
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 74}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 72}, this)

      , _jsxDEV('div', { className: "flex gap-2 mb-6 flex-wrap"   , children: 
        floors.map((floor) => (
          _jsxDEV('button', {

            onClick: () => setActiveFloor(floor),
            className: `px-4 py-2 rounded-lg font-medium ${
              activeFloor === floor
                ? 'bg-accent text-white'
                : 'bg-dark-card text-gray-400 border border-dark-border'
            }`,
 children: ["Floor "
             , floor
          ]}, floor, true, {fileName: _jsxFileName, lineNumber: 89}, this)
        ))
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 87}, this)

      , _jsxDEV('div', { className: "grid gap-3 sm:grid-cols-2 lg:grid-cols-3"   , children: 
        currentSlots.map((slot) => (
          _jsxDEV('div', { className: "card", children: [
            _jsxDEV('div', { className: "flex items-center justify-between mb-3"   , children: [
              _jsxDEV('span', { className: "font-semibold", children: slot.slotNumber}, void 0, false, {fileName: _jsxFileName, lineNumber: 107}, this)
              , _jsxDEV('span', {
                className: `text-xs px-2 py-0.5 rounded text-white ${getSlotStatusBg(slot.status)}`,
 children: 
                slot.status
              }, void 0, false, {fileName: _jsxFileName, lineNumber: 108}, this)
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 106}, this)
            , _jsxDEV('p', { className: "text-sm text-gray-400 mb-3"  , children: slot.type.replace('_', ' ')}, void 0, false, {fileName: _jsxFileName, lineNumber: 114}, this)
            , _jsxDEV('select', {
              value: slot.status,
              onChange: (e) => updateStatus(slot._id, e.target.value ),
              className: "input-field text-sm" ,
 children: 
              statuses.map((s) => (
                _jsxDEV('option', { value: s, children: 
                  s
                }, s, false, {fileName: _jsxFileName, lineNumber: 121}, this)
              ))
            }, void 0, false, {fileName: _jsxFileName, lineNumber: 115}, this)
          ]}, slot._id, true, {fileName: _jsxFileName, lineNumber: 105}, this)
        ))
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 103}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 66}, this)
  );
}
