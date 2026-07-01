const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime"; function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { useEffect, useState } from 'react';
import { User, Mail, Phone, Shield } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { useAuth } from '../hooks/useAuth';


export default function Profile() {
  const { user } = useAuthStore();
  const { fetchProfile } = useAuth();
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    fetchProfile().then(setProfile).catch(() => {});
  }, [fetchProfile]);

  const displayUser = profile || user;

  return (
    _jsxDEV('div', { className: "max-w-2xl", children: [
      _jsxDEV('div', { className: "mb-8", children: [
        _jsxDEV('h1', { className: "text-2xl md:text-3xl font-bold mb-2"   , children: "Profile"}, void 0, false, {fileName: _jsxFileName, lineNumber: 21}, this)
        , _jsxDEV('p', { className: "text-gray-400", children: "Your account information"  }, void 0, false, {fileName: _jsxFileName, lineNumber: 22}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 20}, this)

      , _jsxDEV('div', { className: "card", children: [
        _jsxDEV('div', { className: "flex items-center gap-4 mb-8"   , children: [
          _jsxDEV('div', { className: "w-16 h-16 bg-accent/20 rounded-full flex items-center justify-center"      , children: 
            _jsxDEV(User, { className: "text-accent", size: 32,}, void 0, false, {fileName: _jsxFileName, lineNumber: 28}, this )
          }, void 0, false, {fileName: _jsxFileName, lineNumber: 27}, this)
          , _jsxDEV('div', { children: [
            _jsxDEV('h2', { className: "text-xl font-bold" , children: _optionalChain([displayUser, 'optionalAccess', _ => _.name])}, void 0, false, {fileName: _jsxFileName, lineNumber: 31}, this)
            , _jsxDEV('span', {
              className: `text-xs px-2 py-0.5 rounded ${
                _optionalChain([displayUser, 'optionalAccess', _2 => _2.role]) === 'admin'
                  ? 'bg-purple-500/20 text-purple-400'
                  : 'bg-accent/20 text-accent'
              }`,
 children: 
              _optionalChain([displayUser, 'optionalAccess', _3 => _3.role])
            }, void 0, false, {fileName: _jsxFileName, lineNumber: 32}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 30}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 26}, this)

        , _jsxDEV('div', { className: "space-y-4", children: [
          _jsxDEV('div', { className: "flex items-center gap-3 p-3 bg-dark rounded-lg"     , children: [
            _jsxDEV(Mail, { size: 18, className: "text-gray-500",}, void 0, false, {fileName: _jsxFileName, lineNumber: 46}, this )
            , _jsxDEV('div', { children: [
              _jsxDEV('p', { className: "text-xs text-gray-500" , children: "Email"}, void 0, false, {fileName: _jsxFileName, lineNumber: 48}, this)
              , _jsxDEV('p', { children: _optionalChain([displayUser, 'optionalAccess', _4 => _4.email])}, void 0, false, {fileName: _jsxFileName, lineNumber: 49}, this)
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 47}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 45}, this)
          , _jsxDEV('div', { className: "flex items-center gap-3 p-3 bg-dark rounded-lg"     , children: [
            _jsxDEV(Phone, { size: 18, className: "text-gray-500",}, void 0, false, {fileName: _jsxFileName, lineNumber: 53}, this )
            , _jsxDEV('div', { children: [
              _jsxDEV('p', { className: "text-xs text-gray-500" , children: "Phone"}, void 0, false, {fileName: _jsxFileName, lineNumber: 55}, this)
              , _jsxDEV('p', { children: _optionalChain([displayUser, 'optionalAccess', _5 => _5.phone])}, void 0, false, {fileName: _jsxFileName, lineNumber: 56}, this)
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 54}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 52}, this)
          , _jsxDEV('div', { className: "flex items-center gap-3 p-3 bg-dark rounded-lg"     , children: [
            _jsxDEV(Shield, { size: 18, className: "text-gray-500",}, void 0, false, {fileName: _jsxFileName, lineNumber: 60}, this )
            , _jsxDEV('div', { children: [
              _jsxDEV('p', { className: "text-xs text-gray-500" , children: "Account Type" }, void 0, false, {fileName: _jsxFileName, lineNumber: 62}, this)
              , _jsxDEV('p', { className: "capitalize", children: _optionalChain([displayUser, 'optionalAccess', _6 => _6.role])}, void 0, false, {fileName: _jsxFileName, lineNumber: 63}, this)
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 61}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 59}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 44}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 25}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 19}, this)
  );
}
