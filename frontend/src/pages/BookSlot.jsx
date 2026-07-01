const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime"; function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import api from '../services/api';
import { useBooking } from '../hooks/useBooking';
import PricePreview from '../components/PricePreview';

import { calculateHours } from '../utils/formatters';

export default function BookSlot() {
  const { slotId } = useParams();
  const navigate = useNavigate();
  const { createBooking, loading } = useBooking();

  const [slot, setSlot] = useState(null);
  const [lot, setLot] = useState(null);
  const [vehicles, setVehicles] = useState([]);
  const [vehicleId, setVehicleId] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      if (!slotId) return;
      try {
        const [slotRes, vehiclesRes] = await Promise.all([
          api.get(`/lots/slot/${slotId}`),
          api.get('/vehicles'),
        ]);
        setSlot(slotRes.data.data);
        const lotData =
          typeof slotRes.data.data.lotId === 'object'
            ? slotRes.data.data.lotId
            : null;
        setLot(lotData);
        setVehicles(vehiclesRes.data.data);
        if (vehiclesRes.data.data.length > 0) {
          setVehicleId(vehiclesRes.data.data[0]._id);
        }

        const now = new Date();
        now.setMinutes(now.getMinutes() + 15);
        const end = new Date(now);
        end.setHours(end.getHours() + 2);
        setStartTime(now.toISOString().slice(0, 16));
        setEndTime(end.toISOString().slice(0, 16));
      } catch (error) {
        console.error('Failed to fetch data:', error);
      }
    };
    fetchData();
  }, [slotId]);

  const selectedVehicle = vehicles.find((v) => v._id === vehicleId);
  const hours = startTime && endTime ? calculateHours(startTime, endTime) : 0;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!slotId || !vehicleId) return;

    try {
      const booking = await createBooking({
        vehicleId,
        slotId,
        startTime: new Date(startTime).toISOString(),
        endTime: new Date(endTime).toISOString(),
      });
      navigate(`/payment/${booking._id}`);
    } catch (e2) {
      // handled in hook
    }
  };

  if (!slot) {
    return (
      _jsxDEV('div', { className: "flex items-center justify-center min-h-[50vh]"   , children: 
        _jsxDEV('div', { className: "animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full"      ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 77}, this )
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 76}, this)
    );
  }

  return (
    _jsxDEV('div', { className: "max-w-2xl mx-auto" , children: [
      _jsxDEV('button', {
        onClick: () => navigate(-1),
        className: "inline-flex items-center gap-2 text-gray-400 hover:text-accent mb-6"     ,
 children: [
        _jsxDEV(ArrowLeft, { size: 18,}, void 0, false, {fileName: _jsxFileName, lineNumber: 88}, this ), "Back"

      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 84}, this)

      , _jsxDEV('h1', { className: "text-2xl font-bold mb-2"  , children: ["Book Slot "  , slot.slotNumber]}, void 0, true, {fileName: _jsxFileName, lineNumber: 92}, this)
      , _jsxDEV('p', { className: "text-gray-400 mb-6" , children: ["Floor "
         , slot.floor, " · "  , slot.type.replace('_', ' ')
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 93}, this)

      , _jsxDEV('form', { onSubmit: handleSubmit, className: "space-y-6", children: [
        _jsxDEV('div', { className: "card space-y-4" , children: [
          _jsxDEV('div', { children: [
            _jsxDEV('label', { className: "block text-sm text-gray-400 mb-1"   , children: "Vehicle"}, void 0, false, {fileName: _jsxFileName, lineNumber: 100}, this)
            , vehicles.length === 0 ? (
              _jsxDEV('p', { className: "text-yellow-400 text-sm" , children: ["No vehicles registered."
                  , ' '
                , _jsxDEV('a', { href: "/vehicles", className: "text-accent underline" , children: "Add one first"

                }, void 0, false, {fileName: _jsxFileName, lineNumber: 104}, this)
              ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 102}, this)
            ) : (
              _jsxDEV('select', {
                value: vehicleId,
                onChange: (e) => setVehicleId(e.target.value),
                className: "input-field",
                required: true,
 children: 
                vehicles.map((v) => (
                  _jsxDEV('option', { value: v._id, children: [
                    v.nickname || v.licensePlate, " (" , v.type.replace('_', ' '), ")"
                  ]}, v._id, true, {fileName: _jsxFileName, lineNumber: 116}, this)
                ))
              }, void 0, false, {fileName: _jsxFileName, lineNumber: 109}, this)
            )
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 99}, this)

          , _jsxDEV('div', { className: "grid sm:grid-cols-2 gap-4"  , children: [
            _jsxDEV('div', { children: [
              _jsxDEV('label', { className: "block text-sm text-gray-400 mb-1"   , children: "Start Time" }, void 0, false, {fileName: _jsxFileName, lineNumber: 126}, this)
              , _jsxDEV('input', {
                type: "datetime-local",
                value: startTime,
                onChange: (e) => setStartTime(e.target.value),
                className: "input-field",
                required: true,}, void 0, false, {fileName: _jsxFileName, lineNumber: 127}, this
              )
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 125}, this)
            , _jsxDEV('div', { children: [
              _jsxDEV('label', { className: "block text-sm text-gray-400 mb-1"   , children: "End Time" }, void 0, false, {fileName: _jsxFileName, lineNumber: 136}, this)
              , _jsxDEV('input', {
                type: "datetime-local",
                value: endTime,
                onChange: (e) => setEndTime(e.target.value),
                className: "input-field",
                required: true,}, void 0, false, {fileName: _jsxFileName, lineNumber: 137}, this
              )
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 135}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 124}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 98}, this)

        , lot && hours > 0 && (
          _jsxDEV(PricePreview, {
            pricePerHour: lot.pricePerHour,
            hours: hours,
            evSurcharge: lot.evSurcharge,
            isEv: _optionalChain([selectedVehicle, 'optionalAccess', _ => _.type]) === 'EV',}, void 0, false, {fileName: _jsxFileName, lineNumber: 149}, this
          )
        )

        , _jsxDEV('button', {
          type: "submit",
          disabled: loading || vehicles.length === 0 || hours <= 0,
          className: "btn-primary w-full py-3"  ,
 children: 
          loading ? 'Creating Booking...' : 'Proceed to Payment'
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 157}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 97}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 83}, this)
  );
}
