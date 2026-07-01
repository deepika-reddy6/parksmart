const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import { Download } from 'lucide-react';






export default function QRDisplay({ qrCode, bookingId }) {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = qrCode;
    link.download = `parksmart-qr-${bookingId}.png`;
    link.click();
  };

  return (
    _jsxDEV('div', { className: "flex flex-col items-center gap-4"   , children: [
      _jsxDEV('div', { className: "bg-white p-4 rounded-xl"  , children: 
        _jsxDEV('img', { src: qrCode, alt: "Booking QR Code"  , className: "w-48 h-48" ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 19}, this )
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 18}, this)
      , _jsxDEV('button', { onClick: handleDownload, className: "btn-secondary flex items-center gap-2"   , children: [
        _jsxDEV(Download, { size: 18,}, void 0, false, {fileName: _jsxFileName, lineNumber: 22}, this ), "Download QR"

      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 21}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 17}, this)
  );
}
