import { useEffect, useRef } from 'react';
import { connectSocket, disconnectSocket } from '../services/socket';

export const useSocket = (autoConnect = true) => {
  const socketRef = useRef(connectSocket());

  useEffect(() => {
    if (autoConnect) {
      const socket = connectSocket();
      socketRef.current = socket;
    }

    return () => {
      // Keep socket alive across pages
    };
  }, [autoConnect]);

  return socketRef.current;
};

export const useSocketCleanup = () => {
  useEffect(() => {
    return () => {
      disconnectSocket();
    };
  }, []);
};
