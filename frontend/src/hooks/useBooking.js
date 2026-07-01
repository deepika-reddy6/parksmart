 function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { useState, useCallback } from 'react';
import api from '../services/api';
import { useBookingStore } from '../store/bookingStore';

import toast from 'react-hot-toast';

export const useBooking = () => {
  const [loading, setLoading] = useState(false);
  const { setBookings, addBooking, updateBooking } = useBookingStore();

  const fetchBookings = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/bookings');
      setBookings(data.data);
      return data.data;
    } catch (error) {
      toast.error('Failed to fetch bookings');
      throw error;
    } finally {
      setLoading(false);
    }
  }, [setBookings]);

  const fetchBooking = useCallback(async (id) => {
    setLoading(true);
    try {
      const { data } = await api.get(`/bookings/${id}`);
      return data.data;
    } catch (error) {
      toast.error('Failed to fetch booking');
      throw error;
    } finally {
      setLoading(false);
    }
  }, []);

  const createBooking = useCallback(
    async (payload




) => {
      setLoading(true);
      try {
        const { data } = await api.post('/bookings', payload);
        addBooking(data.data);
        toast.success('Booking created! Proceed to payment.');
        return data.data;
      } catch (error) {
        const message =
          _optionalChain([(error ), 'optionalAccess', _ => _.response, 'optionalAccess', _2 => _2.data
, 'optionalAccess', _3 => _3.message]) || 'Failed to create booking';
        toast.error(message);
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [addBooking]
  );

  const cancelBooking = useCallback(
    async (id, reason) => {
      setLoading(true);
      try {
        const { data } = await api.patch(
          `/bookings/${id}/cancel`,
          { reason }
        );
        updateBooking(id, data.data);
        toast.success('Booking cancelled');
        return data.data;
      } catch (error) {
        const message =
          _optionalChain([(error ), 'optionalAccess', _4 => _4.response, 'optionalAccess', _5 => _5.data
, 'optionalAccess', _6 => _6.message]) || 'Failed to cancel booking';
        toast.error(message);
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [updateBooking]
  );

  return {
    loading,
    fetchBookings,
    fetchBooking,
    createBooking,
    cancelBooking,
  };
};
