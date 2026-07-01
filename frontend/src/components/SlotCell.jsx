const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";
import { getSlotStatusBg } from '../utils/formatters';







export default function SlotCell({ slot, onClick, selectable = true }) {
  const isClickable = selectable && slot.status === 'AVAILABLE' && onClick;

  return (
    _jsxDEV('button', {
      onClick: () => isClickable && onClick(slot),
      disabled: !isClickable,
      title: `${slot.slotNumber} - ${slot.type} - ${slot.status}`,
      className: `
        relative aspect-square rounded-lg flex flex-col items-center justify-center
        text-xs font-medium transition-all border border-dark-border
        ${getSlotStatusBg(slot.status)}
        ${isClickable ? 'cursor-pointer hover:scale-105 hover:shadow-lg hover:shadow-accent/20' : 'cursor-not-allowed opacity-80'}
      `,
 children: [
      _jsxDEV('span', { className: "text-white font-bold" , children: slot.slotNumber.split('-')[1] || slot.slotNumber}, void 0, false, {fileName: _jsxFileName, lineNumber: 25}, this)
      , _jsxDEV('span', { className: "text-white/70 text-[10px]" , children: slot.type.replace('_', ' ')}, void 0, false, {fileName: _jsxFileName, lineNumber: 26}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 14}, this)
  );
}
