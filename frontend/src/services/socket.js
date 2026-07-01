 function _optionalChain(ops) { let lastAccessLHS = undefined; let value = ops[0]; let i = 1; while (i < ops.length) { const op = ops[i]; const fn = ops[i + 1]; i += 2; if ((op === 'optionalAccess' || op === 'optionalCall') && value == null) { return undefined; } if (op === 'access' || op === 'optionalAccess') { lastAccessLHS = value; value = fn(value); } else if (op === 'call' || op === 'optionalCall') { value = fn((...args) => value.call(lastAccessLHS, ...args)); lastAccessLHS = undefined; } } return value; }import { io, } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

let socket = null;

export const getSocket = () => {
  if (!socket) {
    socket = io(SOCKET_URL, {
      autoConnect: false,
      transports: ['websocket', 'polling'],
    });
  }
  return socket;
};

export const connectSocket = () => {
  const s = getSocket();
  if (!s.connected) {
    s.connect();
  }
  return s;
};

export const disconnectSocket = () => {
  if (_optionalChain([socket, 'optionalAccess', _ => _.connected])) {
    socket.disconnect();
  }
};

export const subscribeToLot = (lotId) => {
  const s = connectSocket();
  s.emit('lot:subscribe', lotId);
};

export const unsubscribeFromLot = (lotId) => {
  const s = getSocket();
  s.emit('lot:unsubscribe', lotId);
};

export const subscribeToUser = (userId) => {
  const s = connectSocket();
  s.emit('user:subscribe', userId);
};
