const _jsxFileName = "";import {jsxDEV as _jsxDEV} from "react/jsx-dev-runtime"; function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { useEffect, useState, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { CreditCard, Shield } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../services/api';
import { useAuthStore } from '../store/authStore';

import { formatCurrency } from '../utils/formatters';

const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (document.getElementById('razorpay-script')) {
      resolve(true);
      return;
    }
    const script = document.createElement('script');
    script.id = 'razorpay-script';
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

export default function Payment() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    const createOrder = async () => {
      if (!bookingId) return;
      try {
        const bookingResponse = await api.get(
          `/bookings/${bookingId.trim()}`
        );

        const booking = bookingResponse.data.data;
        if (booking.status !== 'PENDING') {
          toast.error('Booking is not pending payment');
          navigate('/bookings');
          return;
        }

        const { data } = await api.post('/payments/create-order', {
          bookingId: bookingId.trim(),
        });
        setOrder(data.data);
      } catch (error) {
        const message =
          _optionalChain([(error ), 'optionalAccess', _ => _.response, 'optionalAccess', _2 => _2.data
, 'optionalAccess', _3 => _3.message]) || 'Failed to create payment order';
        toast.error(message);
        navigate('/bookings');
      } finally {
        setLoading(false);
      }
    };
    createOrder();
  }, [bookingId, navigate]);

  const handlePayment = useCallback(async () => {
    if (!order || !bookingId) return;

    setPaying(true);
    const keyId = import.meta.env.VITE_RAZORPAY_KEY_ID;
    const isMock = !keyId || keyId.includes('your_');

    if (isMock) {
      try {
        await api.post('/payments/verify', {
          razorpayOrderId: order.orderId,
          razorpayPaymentId: `pay_mock_${Date.now()}`,
          razorpaySignature: 'mock_signature',
          bookingId,
        });
        toast.success('Payment successful!');
        navigate(`/bookings/${bookingId}`);
      } catch (e) {
        toast.error('Payment verification failed');
      } finally {
        setPaying(false);
      }
      return;
    }

    const loaded = await loadRazorpayScript();
    if (!loaded) {
      toast.error('Failed to load payment gateway');
      setPaying(false);
      return;
    }

    const options = {
      key: keyId,
      amount: order.amount * 100,
      currency: order.currency,
      name: 'ParkSmart',
      description: 'Parking Reservation Payment',
      order_id: order.orderId,
      handler: async (response) => {
        try {
          await api.post('/payments/verify', {
            razorpayOrderId: response.razorpay_order_id,
            razorpayPaymentId: response.razorpay_payment_id,
            razorpaySignature: response.razorpay_signature,
            bookingId,
          });
          toast.success('Payment successful!');
          navigate(`/bookings/${bookingId}`);
        } catch (e2) {
          toast.error('Payment verification failed');
        } finally {
          setPaying(false);
        }
      },
      prefill: {
        name: _optionalChain([user, 'optionalAccess', _4 => _4.name]) || '',
        email: _optionalChain([user, 'optionalAccess', _5 => _5.email]) || '',
        contact: _optionalChain([user, 'optionalAccess', _6 => _6.phone]) || '',
      },
      theme: { color: '#22c55e' },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
    setPaying(false);
  }, [order, bookingId, user, navigate]);

  if (loading) {
    return (
      _jsxDEV('div', { className: "flex items-center justify-center min-h-[50vh]"   , children: 
        _jsxDEV('div', { className: "animate-spin w-8 h-8 border-2 border-accent border-t-transparent rounded-full"      ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 136}, this )
      }, void 0, false, {fileName: _jsxFileName, lineNumber: 135}, this)
    );
  }

  return (
    _jsxDEV('div', { className: "max-w-md mx-auto" , children: [
      _jsxDEV('h1', { className: "text-2xl font-bold mb-6"  , children: "Complete Payment" }, void 0, false, {fileName: _jsxFileName, lineNumber: 143}, this)

      , _jsxDEV('div', { className: "card space-y-6" , children: [
        _jsxDEV('div', { className: "text-center", children: [
          _jsxDEV(CreditCard, { className: "mx-auto text-accent mb-3"  , size: 48,}, void 0, false, {fileName: _jsxFileName, lineNumber: 147}, this )
          , _jsxDEV('p', { className: "text-gray-400", children: "Amount to pay"  }, void 0, false, {fileName: _jsxFileName, lineNumber: 148}, this)
          , _jsxDEV('p', { className: "text-3xl font-bold text-accent mt-1"   , children: 
            formatCurrency(_optionalChain([order, 'optionalAccess', _7 => _7.amount]) || 0)
          }, void 0, false, {fileName: _jsxFileName, lineNumber: 149}, this)
        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 146}, this)

        , _jsxDEV('div', { className: "flex items-center gap-2 text-sm text-gray-400 bg-dark p-3 rounded-lg"       , children: [
          _jsxDEV(Shield, { size: 16, className: "text-accent shrink-0" ,}, void 0, false, {fileName: _jsxFileName, lineNumber: 155}, this ), "Secure payment powered by Razorpay"

        ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 154}, this)

        , _jsxDEV('button', {
          onClick: handlePayment,
          disabled: paying,
          className: "btn-primary w-full py-3 text-lg"   ,
 children: 
          paying ? 'Processing...' : 'Pay Now'
        }, void 0, false, {fileName: _jsxFileName, lineNumber: 159}, this)

        , _jsxDEV('p', { className: "text-xs text-gray-500 text-center"  , children: "Booking will be auto-cancelled if payment is not completed within 10 minutes"

        }, void 0, false, {fileName: _jsxFileName, lineNumber: 167}, this)
      ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 145}, this)
    ]}, void 0, true, {fileName: _jsxFileName, lineNumber: 142}, this)
  );
}
