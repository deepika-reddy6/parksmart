const _jsxFileName = "";import {jsxDEV as _jsxDEV, Fragment as _Fragment} from "react/jsx-dev-runtime"; function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { Link } from 'react-router-dom';
import { Car, MapPin, Shield, Zap, ArrowRight } from 'lucide-react';
import { useAuthStore } from '../store/authStore';
import { getRoleDashboardPath } from '../utils/auth';

export default function Landing() {
  const { isAuthenticated, user } = useAuthStore();
  const dashboardPath = isAuthenticated ? getRoleDashboardPath(_optionalChain([user, 'optionalAccess', _ => _.role])) : '/register';

  return (
    _jsxDEV('div', { className: "min-h-screen bg-dark" , children: [
      _jsxDEV('header', { className: "border-b border-dark-border" , children: 
        _jsxDEV('div', { className: "max-w-6xl mx-auto px-4 py-4 flex items-center justify-between"      , children: [
          _jsxDEV('div', { className: "flex items-center gap-2"  , children: [
            _jsxDEV('div', { className: "w-10 h-10 bg-accent rounded-lg flex items-center justify-center"      , children: 
              _jsxDEV(Car, { className: "text-white", size: 22,}, void 0, false, {fileName: _jsxFileName, lineNumber: 16}, this )
            }, void 0, false, {fileName: _jsxFileName, lineNumber: 15}, this)
            , _jsxDEV('span', { className: "text-xl font-bold" , children: "ParkSmart"}, void 0, false, {fileName: _jsxFileName, lineNumber: 18}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 14}, this)
          , _jsxDEV('div', { className: "flex gap-3" , children: 
            isAuthenticated ? (
              _jsxDEV(Link, { to: dashboardPath, className: "btn-primary", children: "Go to Dashboard"

              }, void 0, false, {fileName: _jsxFileName, lineNumber: 22}, this)
            ) : (
              _jsxDEV(_Fragment, { children: [
                _jsxDEV(Link, { to: "/login", className: "btn-secondary", children: "Login"

                }, void 0, false, {fileName: _jsxFileName, lineNumber: 27}, this)
                , _jsxDEV(Link, { to: "/register", className: "btn-primary", children: "Sign Up"

                }, void 0, false, {fileName: _jsxFileName, lineNumber: 30}, this)
              ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 26}, this)
            )
          }, void 0, false, {fileName: _jsxFileName, lineNumber: 20}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 13}, this)
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 12}, this)

      , _jsxDEV('section', { className: "max-w-6xl mx-auto px-4 py-16 md:py-24"    , children: 
        _jsxDEV('div', { className: "grid md:grid-cols-2 gap-12 items-center"   , children: [
          _jsxDEV('div', { children: [
            _jsxDEV('h1', { className: "text-4xl md:text-5xl font-bold leading-tight mb-6"    , children: ["Smart Parking,"
               , ' '
              , _jsxDEV('span', { className: "text-accent", children: "Simplified"}, void 0, false, {fileName: _jsxFileName, lineNumber: 44}, this)
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 42}, this)
            , _jsxDEV('p', { className: "text-gray-400 text-lg mb-8"  , children: "Reserve parking slots in real-time, pay securely, and check in with QR codes. Never circle the block again."


            }, void 0, false, {fileName: _jsxFileName, lineNumber: 46}, this)
            , _jsxDEV(Link, {
              to: dashboardPath,
              className: "btn-primary inline-flex items-center gap-2 text-lg px-6 py-3"      ,
 children: ["Find Parking"

              , _jsxDEV(ArrowRight, { size: 20,}, void 0, false, {fileName: _jsxFileName, lineNumber: 55}, this )
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 50}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 41}, this)
          , _jsxDEV('div', { className: "grid grid-cols-2 gap-4"  , children: 
            [
              { icon: MapPin, title: 'Live Availability', desc: 'Real-time slot updates' },
              { icon: Zap, title: 'Instant Booking', desc: 'Book in seconds' },
              { icon: Shield, title: 'Secure Payments', desc: 'Razorpay integration' },
              { icon: Car, title: 'QR Check-in', desc: 'Contactless entry' },
            ].map(({ icon: Icon, title, desc }) => (
              _jsxDEV('div', { className: "card", children: [
                _jsxDEV(Icon, { className: "text-accent mb-3" , size: 28,}, void 0, false, {fileName: _jsxFileName, lineNumber: 66}, this )
                , _jsxDEV('h3', { className: "font-semibold mb-1" , children: title}, void 0, false, {fileName: _jsxFileName, lineNumber: 67}, this)
                , _jsxDEV('p', { className: "text-sm text-gray-500" , children: desc}, void 0, false, {fileName: _jsxFileName, lineNumber: 68}, this)
              ]}, title, true, {fileName: _jsxFileName, lineNumber: 65}, this)
            ))
          }, void 0, false, {fileName: _jsxFileName, lineNumber: 58}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 40}, this)
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 39}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 11}, this)
  );
}
