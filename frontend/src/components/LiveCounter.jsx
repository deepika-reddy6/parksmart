const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import { Wifi } from 'lucide-react';






export default function LiveCounter({ available, total }) {
  return (
    _jsxDEV('div', { className: "flex items-center gap-2 bg-dark-card border border-dark-border rounded-lg px-4 py-2"        , children: [
      _jsxDEV(Wifi, { size: 16, className: "text-accent animate-pulse" ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 11}, this )
      , _jsxDEV('span', { className: "text-sm text-gray-400" , children: "Live:"}, void 0, false, {fileName: _jsxFileName, lineNumber: 12}, this)
      , _jsxDEV('span', { className: "text-accent font-bold" , children: available}, void 0, false, {fileName: _jsxFileName, lineNumber: 13}, this)
      , total !== undefined && (
        _jsxDEV('span', { className: "text-gray-500 text-sm" , children: ["/ " , total, " available" ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 15}, this)
      )
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 10}, this)
  );
}
