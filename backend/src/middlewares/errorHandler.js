const logger = require('../utils/logger');
const { AppError } = require('../utils/errorHandler');
const { errorResponse } = require('../utils/response');

const errorHandler = (err, req, res, next) => {
  logger.error(err.stack);

  if (err.name === 'ValidationError') {
    const errors = Object.values(err.errors).map(error => ({
      field: error.path,
      message: error.message,
    }));
    return errorResponse(res, 'Validation failed', errors, 400);
  }

  if (err.name === 'CastError') {
    return errorResponse(res, 'Invalid ID format', [], 400);
  }

  if (err.code === 11000) {
    const field = Object.keys(err.keyValue)[0];
    return errorResponse(res, `${field} already exists`, [], 409);
  }

  if (err.name === 'JsonWebTokenError') {
    return errorResponse(res, 'Invalid token', [], 401);
  }

  if (err.name === 'TokenExpiredError') {
    return errorResponse(res, 'Token expired', [], 401);
  }

  if (err instanceof AppError) {
    return errorResponse(res, err.message, err.errors || [], err.statusCode);
  }

  errorResponse(res, 'Internal server error', [], 500);
};

const notFoundHandler = (req, res, next) => {
  errorResponse(res, `Route ${req.originalUrl} not found`, [], 404);
};

module.exports = {
  errorHandler,
  notFoundHandler,
};
