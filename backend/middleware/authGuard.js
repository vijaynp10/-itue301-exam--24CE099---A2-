const jwt = require('jsonwebtoken');
const Member = require('../models/Member');

/**
 * Auth Guard Middleware
 * Validates the Bearer token from the Authorization header.
 * Decodes the JWT and attaches the member document to req.member.
 * Returns 401 for missing or invalid tokens.
 */
const authGuard = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No token provided.',
      });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const member = await Member.findById(decoded.id).select('-password');
    if (!member) {
      return res.status(401).json({
        success: false,
        message: 'Invalid token. Member not found.',
      });
    }

    req.member = member;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Invalid or expired token.',
    });
  }
};

module.exports = authGuard;
