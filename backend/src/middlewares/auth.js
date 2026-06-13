const userRepository = require('../repositories/UserRepository');
const { verifyAccessToken, verifyRefreshToken } = require('../utils/jwt');
const { UnauthorizedError, ForbiddenError } = require('../utils/errorHandler');
const { ROLES } = require('../constants');

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedError('Access token is required');
    }

    const token = authHeader.substring(7);
    const decoded = verifyAccessToken(token);
    
    const user = await userRepository.findById(decoded.userId);
    
    if (!user) {
      throw new UnauthorizedError('User not found');
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError' || error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Token expired or invalid',
      });
    }
    next(error);
  }
};

const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return next(new UnauthorizedError('Authentication required'));
    }

    if (!roles.includes(req.user.role)) {
      return next(new ForbiddenError('Insufficient permissions'));
    }

    next();
  };
};

const verifyRefresh = async (req, res, next) => {
  try {
    const { refreshToken } = req.body;
    
    if (!refreshToken) {
      throw new UnauthorizedError('Refresh token is required');
    }

    const decoded = verifyRefreshToken(refreshToken);
    
    const user = await userRepository.findByIdWithPassword(decoded.userId);
    
    if (!user || user.refreshToken !== refreshToken) {
      throw new UnauthorizedError('Invalid refresh token');
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === 'TokenExpiredError' || error.name === 'JsonWebTokenError') {
      return res.status(401).json({
        success: false,
        message: 'Refresh token expired or invalid',
      });
    }
    next(error);
  }
};

module.exports = {
  authenticate,
  authorize,
  verifyRefresh,
};
