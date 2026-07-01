const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime";import { useEffect, useRef, useState } from 'react';
import { Html5Qrcode } from 'html5-qrcode';
import { Camera, X } from 'lucide-react';






export default function QRScanner({ onScan, onClose }) {
  const [error, setError] = useState(null);
  const scannerRef = useRef(null);

  useEffect(() => {
    const scannerId = 'qr-reader';
    const scanner = new Html5Qrcode(scannerId);
    scannerRef.current = scanner;

    scanner
      .start(
        { facingMode: 'environment' },
        { fps: 10, qrbox: { width: 250, height: 250 } },
        (decodedText) => {
          onScan(decodedText);
          scanner.stop().catch(() => {});
        },
        () => {}
      )
      .catch((err) => {
        setError('Camera access denied or not available');
        console.error(err);
      });

    return () => {
      scanner.stop().catch(() => {});
    };
  }, [onScan]);

  return (
    _jsxDEV('div', { className: "fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4"       , children: 
      _jsxDEV('div', { className: "card max-w-md w-full relative"   , children: [
        _jsxDEV('button', {
          onClick: onClose,
          className: "absolute top-4 right-4 p-2 hover:bg-dark-border rounded-lg"     ,
 children: 
          _jsxDEV(X, { size: 20,}, void 0, false, {fileName: _jsxFileName, lineNumber: 46}, this )
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 42}, this)
        , _jsxDEV('div', { className: "flex items-center gap-2 mb-4"   , children: [
          _jsxDEV(Camera, { className: "text-accent", size: 24,}, void 0, false, {fileName: _jsxFileName, lineNumber: 49}, this )
          , _jsxDEV('h3', { className: "text-lg font-semibold" , children: "Scan QR Code"  }, void 0, false, {fileName: _jsxFileName, lineNumber: 50}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 48}, this)
        , _jsxDEV('div', { id: "qr-reader", className: "rounded-lg overflow-hidden" ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 52}, this )
        , error && _jsxDEV('p', { className: "text-red-400 text-sm mt-2"  , children: error}, void 0, false, {fileName: _jsxFileName, lineNumber: 53}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 41}, this)
    }, void 0, false, {fileName: _jsxFileName, lineNumber: 40}, this)
  );
}
