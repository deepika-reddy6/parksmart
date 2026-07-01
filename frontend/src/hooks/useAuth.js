import { useState, useCallback } from 'react';
import api from '../services/api';
import { useAuthStore } from '../store/authStore.js';
import toast from 'react-hot-toast';

export const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const { setAuth, logout: storeLogout, user, isAuthenticated } = useAuthStore();

  const login = useCallback(
    async (email, password) => {
      setLoading(true);
      try {
        const normalizedEmail = email.trim().toLowerCase();
        const normalizedPassword = password.trim();

        if (!normalizedEmail || !normalizedPassword) {
          throw new Error('Email and password are required');
        }

        const { data } = await api.post('/auth/login', {
          email: normalizedEmail,
          password: normalizedPassword,
        });
        const { user, accessToken, refreshToken } = data.data;
        setAuth(user, accessToken, refreshToken);
        toast.success(`Welcome back, ${user.name}!`);
        return user;
      } catch (error) {
        const message =
          error?.response?.data?.message || error?.message || 'Login failed';
        toast.error(message);
        console.error('Login error:', error);
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [setAuth]
  );

  const register = useCallback(
    async (payload) => {
      setLoading(true);
      try {
        const { data } = await api.post('/auth/register', payload);
        const { user, accessToken, refreshToken } = data.data;
        setAuth(user, accessToken, refreshToken);
        toast.success('Account created successfully!');
        return user;
      } catch (error) {
        const message = error?.response?.data?.message || 'Registration failed';
        toast.error(message);
        throw error;
      } finally {
        setLoading(false);
      }
    },
    [setAuth]
  );

  const logout = useCallback(async () => {
    try {
      await api.post('/auth/logout');
    } catch {
      // ignore
    } finally {
      storeLogout();
      toast.success('Logged out');
    }
  }, [storeLogout]);

  const fetchProfile = useCallback(async () => {
    const { data } = await api.get('/auth/me');
    return data.data;
  }, []);

  return {
    loading,
    user,
    isAuthenticated,
    login,
    register,
    logout,
    fetchProfile,
  };
};
