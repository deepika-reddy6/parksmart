"use strict";Object.defineProperty(exports, "__esModule", {value: true});

 class AppError extends Error {
  

  constructor(message, statusCode = 500) {
    super(message);
    this.statusCode = statusCode;
    this.name = 'AppError';
  }
} exports.AppError = AppError;

 const errorHandler = (
  err,
  _req,
  res,
  _next
) => {
  console.error('Error:', err.message);

  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const message = err.message || 'Internal server error';

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack }),
  });
}; exports.errorHandler = errorHandler;

 const notFoundHandler = (_req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
}; exports.notFoundHandler = notFoundHandler;
