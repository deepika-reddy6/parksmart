"use strict";Object.defineProperty(exports, "__esModule", {value: true});
var _socketio = require('socket.io');
var _events = require('../socket/events');

let io = null;

 const initSocket = (httpServer) => {
  io = new (0, _socketio.Server)(httpServer, {
    cors: {
      origin: process.env.CLIENT_URL || 'http://localhost:5173',
      methods: ['GET', 'POST'],
      credentials: true,
    },
  });

  _events.setupSocketEvents.call(void 0, io);
  return io;
}; exports.initSocket = initSocket;

 const getIO = () => {
  if (!io) {
    throw new Error('Socket.io not initialized');
  }
  return io;
}; exports.getIO = getIO;

;
