const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import { formatCurrency } from '../utils/formatters';








export default function PricePreview({
  pricePerHour,
  hours,
  evSurcharge = 0,
  isEv = false,
}) {
  const basePrice = pricePerHour * hours;
  const surcharge = isEv ? evSurcharge * hours : 0;
  const total = basePrice + surcharge;

  return (
    _jsxDEV('div', { className: "card space-y-3" , children: [
      _jsxDEV('h3', { className: "font-semibold text-white" , children: "Price Breakdown" }, void 0, false, {fileName: _jsxFileName, lineNumber: 22}, this)
      , _jsxDEV('div', { className: "space-y-2 text-sm" , children: [
        _jsxDEV('div', { className: "flex justify-between text-gray-400"  , children: [
          _jsxDEV('span', { children: [
            formatCurrency(pricePerHour), " × "  , hours, " hour" , hours !== 1 ? 's' : ''
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 25}, this)
          , _jsxDEV('span', { children: formatCurrency(basePrice)}, void 0, false, {fileName: _jsxFileName, lineNumber: 28}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 24}, this)
        , isEv && surcharge > 0 && (
          _jsxDEV('div', { className: "flex justify-between text-gray-400"  , children: [
            _jsxDEV('span', { children: "EV Surcharge" }, void 0, false, {fileName: _jsxFileName, lineNumber: 32}, this)
            , _jsxDEV('span', { children: formatCurrency(surcharge)}, void 0, false, {fileName: _jsxFileName, lineNumber: 33}, this)
          ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 31}, this)
        )
        , _jsxDEV('div', { className: "border-t border-dark-border pt-2 flex justify-between font-semibold text-white"      , children: [
          _jsxDEV('span', { children: "Total"}, void 0, false, {fileName: _jsxFileName, lineNumber: 37}, this)
          , _jsxDEV('span', { className: "text-accent", children: formatCurrency(total)}, void 0, false, {fileName: _jsxFileName, lineNumber: 38}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 36}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 23}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 21}, this)
  );
}
