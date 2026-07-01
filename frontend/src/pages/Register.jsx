const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Car } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export default function Register() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
  });
  const { register, loading } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      navigate('/lots');
    } catch (e2) {
      // handled in hook
    }
  };

  return (
    _jsxDEV('div', { className: "min-h-screen bg-dark flex items-center justify-center p-4"     , children: 
      _jsxDEV('div', { className: "card max-w-md w-full"  , children: [
        _jsxDEV('div', { className: "flex items-center gap-2 mb-6 justify-center"    , children: [
          _jsxDEV('div', { className: "w-10 h-10 bg-accent rounded-lg flex items-center justify-center"      , children: 
            _jsxDEV(Car, { className: "text-white", size: 22,}, void 0, false, {fileName: _jsxFileName, lineNumber: 31}, this )
          }, void 0, false, {fileName: _jsxFileName, lineNumber: 30}, this)
          , _jsxDEV('span', { className: "text-xl font-bold" , children: "ParkSmart"}, void 0, false, {fileName: _jsxFileName, lineNumber: 33}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 29}, this)
        , _jsxDEV('h2', { className: "text-2xl font-bold text-center mb-6"   , children: "Create Account" }, void 0, false, {fileName: _jsxFileName, lineNumber: 35}, this)
        , _jsxDEV('form', { onSubmit: handleSubmit, className: "space-y-4", children: [
          (['name', 'email', 'phone', 'password'] ).map((field) => (
            _jsxDEV('div', { children: [
              _jsxDEV('label', { className: "block text-sm text-gray-400 mb-1 capitalize"    , children: 
                field === 'phone' ? 'Phone Number' : field
              }, void 0, false, {fileName: _jsxFileName, lineNumber: 39}, this)
              , _jsxDEV('input', {
                type: field === 'password' ? 'password' : field === 'email' ? 'email' : 'text',
                value: form[field],
                onChange: (e) => setForm({ ...form, [field]: e.target.value }),
                className: "input-field",
                required: true,}, void 0, false, {fileName: _jsxFileName, lineNumber: 42}, this
              )
            ]}, field, true, {fileName: _jsxFileName, lineNumber: 38}, this)
          ))
          , _jsxDEV('button', { type: "submit", disabled: loading, className: "btn-primary w-full" , children: 
            loading ? 'Creating...' : 'Create Account'
          }, void 0, false, {fileName: _jsxFileName, lineNumber: 51}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 36}, this)
        , _jsxDEV('p', { className: "text-center text-gray-500 text-sm mt-4"   , children: ["Already have an account?"
             , ' '
          , _jsxDEV(Link, { to: "/login", className: "text-accent hover:underline" , children: "Sign in"

          }, void 0, false, {fileName: _jsxFileName, lineNumber: 57}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 55}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 28}, this)
    }, void 0, false, {fileName: _jsxFileName, lineNumber: 27}, this)
  );
}
