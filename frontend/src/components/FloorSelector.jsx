const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";





export default function FloorSelector({
  floors,
  activeFloor,
  onFloorChange,
}) {
  return (
    _jsxDEV('div', { className: "flex gap-2 flex-wrap"  , children: 
      floors.map((floor) => (
        _jsxDEV('button', {

          onClick: () => onFloorChange(floor),
          className: `px-4 py-2 rounded-lg font-medium transition-colors ${
            activeFloor === floor
              ? 'bg-accent text-white'
              : 'bg-dark-card text-gray-400 hover:text-white border border-dark-border'
          }`,
 children: ["Floor "
           , floor
        ]}, floor, true, {fileName: _jsxFileName, lineNumber: 15}, this)
      ))
    }, void 0, false, {fileName: _jsxFileName, lineNumber: 13}, this)
  );
}
