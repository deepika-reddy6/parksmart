const _jsxFileName = "";import {jsxDEV as _jsxDEV, Fragment as _Fragment} from "react/jsx-dev-runtime"; function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  Car,
  MapPin,
  Calendar,
  User,
  LogOut,
  LayoutDashboard,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';
import { useAuthStore } from '../store/authStore';
import { useAuth } from '../hooks/useAuth';

const navLinks = [
  { to: '/lots', label: 'Parking Lots', icon: MapPin },
  { to: '/bookings', label: 'My Bookings', icon: Calendar },
  { to: '/vehicles', label: 'Vehicles', icon: Car },
  { to: '/profile', label: 'Profile', icon: User },
];

const adminLinks = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/admin/slots', label: 'Slot Manager', icon: MapPin },
];

export default function Navbar() {
  const { isAuthenticated, user } = useAuthStore();
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  if (!isAuthenticated) return null;

  const links = _optionalChain([user, 'optionalAccess', _ => _.role]) === 'admin' ? [...navLinks, ...adminLinks] : navLinks;

  return (
    _jsxDEV(_Fragment, { children: [
      _jsxDEV('nav', { className: "fixed top-0 left-0 right-0 z-50 bg-dark-sidebar border-b border-dark-border lg:hidden"        , children: [
        _jsxDEV('div', { className: "flex items-center justify-between px-4 h-14"    , children: [
          _jsxDEV(Link, { to: "/", className: "text-accent font-bold text-lg"  , children: "ParkSmart"

          }, void 0, false, {fileName: _jsxFileName, lineNumber: 48}, this)
          , _jsxDEV('button', { onClick: () => setMobileOpen(!mobileOpen), className: "p-2", children: 
            mobileOpen ? _jsxDEV(X, { size: 24,}, void 0, false, {fileName: _jsxFileName, lineNumber: 52}, this ) : _jsxDEV(Menu, { size: 24,}, void 0, false, {fileName: _jsxFileName, lineNumber: 52}, this )
          }, void 0, false, {fileName: _jsxFileName, lineNumber: 51}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 47}, this)
        , mobileOpen && (
          _jsxDEV('div', { className: "bg-dark-sidebar border-t border-dark-border p-4 space-y-2"    , children: [
            links.map(({ to, label, icon: Icon }) => (
              _jsxDEV(Link, {

                to: to,
                onClick: () => setMobileOpen(false),
                className: `flex items-center gap-3 px-3 py-2 rounded-lg ${
                  location.pathname.startsWith(to)
                    ? 'bg-accent/20 text-accent'
                    : 'text-gray-400 hover:text-white'
                }`,
 children: [
                _jsxDEV(Icon, { size: 18,}, void 0, false, {fileName: _jsxFileName, lineNumber: 68}, this )
                , label
              ]}, to, true, {fileName: _jsxFileName, lineNumber: 58}, this)
            ))
            , _jsxDEV('button', {
              onClick: handleLogout,
              className: "flex items-center gap-3 px-3 py-2 rounded-lg text-red-400 w-full"       ,
 children: [
              _jsxDEV(LogOut, { size: 18,}, void 0, false, {fileName: _jsxFileName, lineNumber: 76}, this ), "Logout"

            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 72}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 56}, this)
        )
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 46}, this)

      , _jsxDEV('aside', { className: "hidden lg:flex fixed left-0 top-0 bottom-0 w-64 bg-dark-sidebar border-r border-dark-border flex-col z-50"           , children: [
        _jsxDEV('div', { className: "p-6 border-b border-dark-border"  , children: 
          _jsxDEV(Link, { to: "/", className: "flex items-center gap-2"  , children: [
            _jsxDEV('div', { className: "w-10 h-10 bg-accent rounded-lg flex items-center justify-center"      , children: 
              _jsxDEV(Car, { className: "text-white", size: 22,}, void 0, false, {fileName: _jsxFileName, lineNumber: 87}, this )
            }, void 0, false, {fileName: _jsxFileName, lineNumber: 86}, this)
            , _jsxDEV('div', { children: [
              _jsxDEV('h1', { className: "text-xl font-bold text-white"  , children: "ParkSmart"}, void 0, false, {fileName: _jsxFileName, lineNumber: 90}, this)
              , _jsxDEV('p', { className: "text-xs text-gray-500" , children: "Smart Parking" }, void 0, false, {fileName: _jsxFileName, lineNumber: 91}, this)
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 89}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 85}, this)
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 84}, this)

        , _jsxDEV('div', { className: "flex-1 p-4 space-y-1"  , children: 
          links.map(({ to, label, icon: Icon }) => (
            _jsxDEV(Link, {

              to: to,
              className: `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                location.pathname.startsWith(to)
                  ? 'bg-accent/20 text-accent'
                  : 'text-gray-400 hover:bg-dark-card hover:text-white'
              }`,
 children: [
              _jsxDEV(Icon, { size: 20,}, void 0, false, {fileName: _jsxFileName, lineNumber: 107}, this )
              , _jsxDEV('span', { className: "font-medium", children: label}, void 0, false, {fileName: _jsxFileName, lineNumber: 108}, this)
            ]}, to, true, {fileName: _jsxFileName, lineNumber: 98}, this)
          ))
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 96}, this)

        , _jsxDEV('div', { className: "p-4 border-t border-dark-border"  , children: [
          _jsxDEV('div', { className: "flex items-center gap-3 px-4 py-2 mb-2"     , children: [
            _jsxDEV('div', { className: "w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center"      , children: 
              _jsxDEV(User, { size: 16, className: "text-accent",}, void 0, false, {fileName: _jsxFileName, lineNumber: 116}, this )
            }, void 0, false, {fileName: _jsxFileName, lineNumber: 115}, this)
            , _jsxDEV('div', { className: "flex-1 min-w-0" , children: [
              _jsxDEV('p', { className: "text-sm font-medium truncate"  , children: _optionalChain([user, 'optionalAccess', _2 => _2.name])}, void 0, false, {fileName: _jsxFileName, lineNumber: 119}, this)
              , _jsxDEV('p', { className: "text-xs text-gray-500 truncate"  , children: _optionalChain([user, 'optionalAccess', _3 => _3.email])}, void 0, false, {fileName: _jsxFileName, lineNumber: 120}, this)
            ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 118}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 114}, this)
          , _jsxDEV('button', {
            onClick: handleLogout,
            className: "flex items-center gap-3 px-4 py-2 rounded-lg text-red-400 hover:bg-red-500/10 w-full transition-colors"         ,
 children: [
            _jsxDEV(LogOut, { size: 18,}, void 0, false, {fileName: _jsxFileName, lineNumber: 127}, this ), "Logout"

          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 123}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 113}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 83}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 45}, this)
  );
}
