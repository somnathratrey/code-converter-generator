const jwt = require('jsonwebtoken');
const dbConfig = require('../config/db');
const dbFallback = require('../services/dbFallback');
const schemas = require('../models/schemas');

module.exports = async (req, res, next) => {
  // Get token from header
  const authHeader = req.header('Authorization');
  if (!authHeader) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  const token = authHeader.replace('Bearer ', '');
  if (!token) {
    return res.status(401).json({ msg: 'No token, authorization denied' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'supersecretcodeconverterkey123');
    
    // Check if user still exists
    let user = null;
    if (dbConfig.useFallback()) {
      user = await dbFallback.findUserById(decoded.id);
    } else {
      user = await schemas.User.findById(decoded.id);
    }

    if (!user) {
      return res.status(401).json({ msg: 'User does not exist, token is invalid' });
    }

    // Attach user payload
    req.user = {
      id: user.userId || user._id,
      name: user.name,
      email: user.email
    };
    next();
  } catch (err) {
    res.status(401).json({ msg: 'Token is not valid' });
  }
};
