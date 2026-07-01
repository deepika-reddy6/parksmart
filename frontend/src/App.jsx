const _jsxFileName = "";import {jsxDEV as _jsxDEV, Fragment as _Fragment} from "react/jsx-dev-runtime";import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Lots from './pages/Lots';
import LotDetail from './pages/LotDetail';
import BookSlot from './pages/BookSlot';
import Payment from './pages/Payment';
import Bookings from './pages/Bookings';
import BookingDetail from './pages/BookingDetail';
import Vehicles from './pages/Vehicles';
import Profile from './pages/Profile';
import Dashboard from './pages/admin/Dashboard';
import SlotManager from './pages/admin/SlotManager';
import { useAuthStore } from './store/authStore';

function AppLayout({ children }) {
  const { isAuthenticated } = useAuthStore();

  return (
    _jsxDEV('div', { className: "min-h-screen bg-dark" , children: [
      isAuthenticated && _jsxDEV(Navbar, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 25}, this )
      , _jsxDEV('main', {
        className: `${isAuthenticated ? 'lg:ml-64' : ''} pt-14 lg:pt-0 min-h-screen`,
 children: 
        _jsxDEV('div', { className: "max-w-7xl mx-auto px-4 py-6 md:py-8"    , children: children}, void 0, false, {fileName: _jsxFileName, lineNumber: 29}, this)
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 26}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 24}, this)
  );
}

export default function App() {
  // auth persistence is handled by zustand persist middleware

  return (
    _jsxDEV(_Fragment, { children: [
      _jsxDEV(Toaster, {
        position: "top-right",
        toastOptions: {
          style: {
            background: '#1e293b',
            color: '#f1f5f9',
            border: '1px solid #334155',
          },
        },}, void 0, false, {fileName: _jsxFileName, lineNumber: 40}, this
      )
      , _jsxDEV(Routes, { children: [
        _jsxDEV(Route, { path: "/", element: _jsxDEV(AppLayout, { children: _jsxDEV(Landing, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 51}, this )}, void 0, false, {fileName: _jsxFileName, lineNumber: 51}, this),}, void 0, false, {fileName: _jsxFileName, lineNumber: 51}, this )
        , _jsxDEV(Route, { path: "/login", element: _jsxDEV(Login, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 52}, this ),}, void 0, false, {fileName: _jsxFileName, lineNumber: 52}, this )
        , _jsxDEV(Route, { path: "/register", element: _jsxDEV(Register, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 53}, this ),}, void 0, false, {fileName: _jsxFileName, lineNumber: 53}, this )

        , _jsxDEV(Route, { element: _jsxDEV(ProtectedRoute, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 55}, this ), children: [
          _jsxDEV(Route, { path: "/lots", element: _jsxDEV(AppLayout, { children: _jsxDEV(Lots, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 56}, this )}, void 0, false, {fileName: _jsxFileName, lineNumber: 56}, this),}, void 0, false, {fileName: _jsxFileName, lineNumber: 56}, this )
          , _jsxDEV(Route, { path: "/lots/:id", element: _jsxDEV(AppLayout, { children: _jsxDEV(LotDetail, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 57}, this )}, void 0, false, {fileName: _jsxFileName, lineNumber: 57}, this),}, void 0, false, {fileName: _jsxFileName, lineNumber: 57}, this )
          , _jsxDEV(Route, { path: "/book/:slotId", element: _jsxDEV(AppLayout, { children: _jsxDEV(BookSlot, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 58}, this )}, void 0, false, {fileName: _jsxFileName, lineNumber: 58}, this),}, void 0, false, {fileName: _jsxFileName, lineNumber: 58}, this )
          , _jsxDEV(Route, { path: "/payment/:bookingId", element: _jsxDEV(AppLayout, { children: _jsxDEV(Payment, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 59}, this )}, void 0, false, {fileName: _jsxFileName, lineNumber: 59}, this),}, void 0, false, {fileName: _jsxFileName, lineNumber: 59}, this )
          , _jsxDEV(Route, { path: "/bookings", element: _jsxDEV(AppLayout, { children: _jsxDEV(Bookings, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 60}, this )}, void 0, false, {fileName: _jsxFileName, lineNumber: 60}, this),}, void 0, false, {fileName: _jsxFileName, lineNumber: 60}, this )
          , _jsxDEV(Route, { path: "/bookings/:id", element: _jsxDEV(AppLayout, { children: _jsxDEV(BookingDetail, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 61}, this )}, void 0, false, {fileName: _jsxFileName, lineNumber: 61}, this),}, void 0, false, {fileName: _jsxFileName, lineNumber: 61}, this )
          , _jsxDEV(Route, { path: "/vehicles", element: _jsxDEV(AppLayout, { children: _jsxDEV(Vehicles, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 62}, this )}, void 0, false, {fileName: _jsxFileName, lineNumber: 62}, this),}, void 0, false, {fileName: _jsxFileName, lineNumber: 62}, this )
          , _jsxDEV(Route, { path: "/profile", element: _jsxDEV(AppLayout, { children: _jsxDEV(Profile, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 63}, this )}, void 0, false, {fileName: _jsxFileName, lineNumber: 63}, this),}, void 0, false, {fileName: _jsxFileName, lineNumber: 63}, this )
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 55}, this)

        , _jsxDEV(Route, { element: _jsxDEV(ProtectedRoute, { allowedRoles: ['admin'],}, void 0, false, {fileName: _jsxFileName, lineNumber: 66}, this ), children: [
          _jsxDEV(Route, { path: "/admin", element: _jsxDEV(AppLayout, { children: _jsxDEV(Dashboard, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 67}, this )}, void 0, false, {fileName: _jsxFileName, lineNumber: 67}, this),}, void 0, false, {fileName: _jsxFileName, lineNumber: 67}, this )
          , _jsxDEV(Route, { path: "/admin/slots", element: _jsxDEV(AppLayout, { children: _jsxDEV(SlotManager, {}, void 0, false, {fileName: _jsxFileName, lineNumber: 68}, this )}, void 0, false, {fileName: _jsxFileName, lineNumber: 68}, this),}, void 0, false, {fileName: _jsxFileName, lineNumber: 68}, this )
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 66}, this)

        , _jsxDEV(Route, { path: "*", element: _jsxDEV(Navigate, { to: "/", replace: true,}, void 0, false, {fileName: _jsxFileName, lineNumber: 71}, this ),}, void 0, false, {fileName: _jsxFileName, lineNumber: 71}, this )
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 50}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 39}, this)
  );
}
