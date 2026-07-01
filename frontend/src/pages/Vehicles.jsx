const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime"; function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { useEffect, useState } from 'react';
import { Plus, Trash2, Car } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';


const vehicleTypes = ['TWO_WHEELER', 'FOUR_WHEELER', 'EV'];

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    licensePlate: '',
    type: 'FOUR_WHEELER' ,
    nickname: '',
  });

  const fetchVehicles = async () => {
    try {
      const { data } = await api.get('/vehicles');
      setVehicles(data.data);
    } catch (e2) {
      toast.error('Failed to fetch vehicles');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/vehicles', form);
      toast.success('Vehicle added');
      setForm({ licensePlate: '', type: 'FOUR_WHEELER', nickname: '' });
      setShowForm(false);
      fetchVehicles();
    } catch (error) {
      const message =
        _optionalChain([(error ), 'optionalAccess', _ => _.response, 'optionalAccess', _2 => _2.data
, 'optionalAccess', _3 => _3.message]) || 'Failed to add vehicle';
      toast.error(message);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this vehicle?')) return;
    try {
      await api.delete(`/vehicles/${id}`);
      toast.success('Vehicle deleted');
      fetchVehicles();
    } catch (e3) {
      toast.error('Failed to delete vehicle');
    }
  };

  return (
    _jsxDEV('div', { children: [
      _jsxDEV('div', { className: "flex items-center justify-between mb-8"   , children: [
        _jsxDEV('div', { children: [
          _jsxDEV('h1', { className: "text-2xl md:text-3xl font-bold mb-2"   , children: "My Vehicles" }, void 0, false, {fileName: _jsxFileName, lineNumber: 65}, this)
          , _jsxDEV('p', { className: "text-gray-400", children: "Manage your registered vehicles"   }, void 0, false, {fileName: _jsxFileName, lineNumber: 66}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 64}, this)
        , _jsxDEV('button', { onClick: () => setShowForm(!showForm), className: "btn-primary flex items-center gap-2"   , children: [
          _jsxDEV(Plus, { size: 18,}, void 0, false, {fileName: _jsxFileName, lineNumber: 69}, this ), "Add Vehicle"

        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 68}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 63}, this)

      , showForm && (
        _jsxDEV('form', { onSubmit: handleSubmit, className: "card mb-6 space-y-4"  , children: [
          _jsxDEV('div', { className: "grid sm:grid-cols-3 gap-4"  , children: [
            _jsxDEV('div', { children: [
              _jsxDEV('label', { className: "block text-sm text-gray-400 mb-1"   , children: "License Plate" }, void 0, false, {fileName: _jsxFileName, lineNumber: 78}, this)
              , _jsxDEV('input', {
                value: form.licensePlate,
                onChange: (e) => setForm({ ...form, licensePlate: e.target.value }),
                className: "input-field",
                placeholder: "KA01AB1234",
                required: true,}, void 0, false, {fileName: _jsxFileName, lineNumber: 79}, this
              )
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 77}, this)
            , _jsxDEV('div', { children: [
              _jsxDEV('label', { className: "block text-sm text-gray-400 mb-1"   , children: "Type"}, void 0, false, {fileName: _jsxFileName, lineNumber: 88}, this)
              , _jsxDEV('select', {
                value: form.type,
                onChange: (e) => setForm({ ...form, type: e.target.value  }),
                className: "input-field",
 children: 
                vehicleTypes.map((t) => (
                  _jsxDEV('option', { value: t, children: 
                    t.replace('_', ' ')
                  }, t, false, {fileName: _jsxFileName, lineNumber: 95}, this)
                ))
              }, void 0, false, {fileName: _jsxFileName, lineNumber: 89}, this)
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 87}, this)
            , _jsxDEV('div', { children: [
              _jsxDEV('label', { className: "block text-sm text-gray-400 mb-1"   , children: "Nickname"}, void 0, false, {fileName: _jsxFileName, lineNumber: 102}, this)
              , _jsxDEV('input', {
                value: form.nickname,
                onChange: (e) => setForm({ ...form, nickname: e.target.value }),
                className: "input-field",
                placeholder: "My Car" ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 103}, this
              )
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 101}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 76}, this)
          , _jsxDEV('div', { className: "flex gap-3" , children: [
            _jsxDEV('button', { type: "submit", className: "btn-primary", children: "Save"

            }, void 0, false, {fileName: _jsxFileName, lineNumber: 112}, this)
            , _jsxDEV('button', { type: "button", onClick: () => setShowForm(false), className: "btn-secondary", children: "Cancel"

            }, void 0, false, {fileName: _jsxFileName, lineNumber: 115}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 111}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 75}, this)
      )

      , loading ? (
        _jsxDEV('div', { className: "flex items-center justify-center min-h-[30vh]"   , children: 
          _jsxDEV('div', { className: "animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full"      ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 124}, this )
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 123}, this)
      ) : vehicles.length === 0 ? (
        _jsxDEV('div', { className: "card text-center py-12"  , children: [
          _jsxDEV(Car, { className: "mx-auto text-gray-500 mb-3"  , size: 48,}, void 0, false, {fileName: _jsxFileName, lineNumber: 128}, this )
          , _jsxDEV('p', { className: "text-gray-500", children: "No vehicles registered"  }, void 0, false, {fileName: _jsxFileName, lineNumber: 129}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 127}, this)
      ) : (
        _jsxDEV('div', { className: "grid gap-4 md:grid-cols-2 lg:grid-cols-3"   , children: 
          vehicles.map((v) => (
            _jsxDEV('div', { className: "card flex items-center justify-between"   , children: [
              _jsxDEV('div', { children: [
                _jsxDEV('p', { className: "font-semibold", children: v.nickname || v.licensePlate}, void 0, false, {fileName: _jsxFileName, lineNumber: 136}, this)
                , _jsxDEV('p', { className: "text-sm text-gray-400" , children: v.licensePlate}, void 0, false, {fileName: _jsxFileName, lineNumber: 137}, this)
                , _jsxDEV('span', { className: "text-xs bg-dark px-2 py-0.5 rounded mt-2 inline-block"      , children: 
                  v.type.replace('_', ' ')
                }, void 0, false, {fileName: _jsxFileName, lineNumber: 138}, this)
              ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 135}, this)
              , _jsxDEV('button', {
                onClick: () => handleDelete(v._id),
                className: "p-2 text-red-400 hover:bg-red-500/10 rounded-lg"   ,
 children: 
                _jsxDEV(Trash2, { size: 18,}, void 0, false, {fileName: _jsxFileName, lineNumber: 146}, this )
              }, void 0, false, {fileName: _jsxFileName, lineNumber: 142}, this)
            ]}, v._id, true, {fileName: _jsxFileName, lineNumber: 134}, this)
          ))
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 132}, this)
      )
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 62}, this)
  );
}
