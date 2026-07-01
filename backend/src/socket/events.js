"use strict";Object.defineProperty(exports, "__esModule", {value: true});

 const setupSocketEvents = (io) => {
  io.on('connection', (socket) => {
    console.log(`Client connected: ${socket.id}`);

    socket.on('lot:subscribe', (lotId) => {
      if (lotId) {
        socket.join(`lot:${lotId}`);
        console.log(`Socket ${socket.id} joined lot:${lotId}`);
      }
    });

    socket.on('lot:unsubscribe', (lotId) => {
      if (lotId) {
        socket.leave(`lot:${lotId}`);
        console.log(`Socket ${socket.id} left lot:${lotId}`);
      }
    });

    socket.on('user:subscribe', (userId) => {
      if (userId) {
        socket.join(`user:${userId}`);
      }
    });

    socket.on('disconnect', () => {
      console.log(`Client disconnected: ${socket.id}`);
    });
  });
}; exports.setupSocketEvents = setupSocketEvents;
