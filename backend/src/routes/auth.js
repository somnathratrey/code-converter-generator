const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const auth = require('../middleware/authMiddleware');
const dbConfig = require('../config/db');
const dbFallback = require('../services/dbFallback');
const { User } = require('../models/schemas');

// Generate JWT token
function generateToken(id) {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'supersecretcodeconverterkey123', {
    expiresIn: '7d'
  });
}

// @route   POST api/auth/register
// @desc    Register a user
// @access  Public
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ msg: 'Please enter all fields' });
  }

  try {
    // Check for existing user
    let user = null;
    if (dbConfig.useFallback()) {
      user = await dbFallback.findUserByEmail(email);
    } else {
      user = await User.findOne({ email });
    }

    if (user) {
      return res.status(400).json({ msg: 'User already exists' });
    }

    // Encrypt password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    let newUser = null;
    if (dbConfig.useFallback()) {
      newUser = await dbFallback.createUser({
        name,
        email,
        password: hashedPassword
      });
    } else {
      const created = new User({
        name,
        email,
        password: hashedPassword
      });
      newUser = await created.save();
    }

    const token = generateToken(newUser.userId || newUser._id);

    res.json({
      token,
      user: {
        id: newUser.userId || newUser._id,
        name: newUser.name,
        email: newUser.email
      }
    });
  } catch (err) {
    console.error('Register error:', err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ msg: 'Please enter all fields' });
  }

  try {
    // Check for user
    let user = null;
    if (dbConfig.useFallback()) {
      user = await dbFallback.findUserByEmail(email);
    } else {
      user = await User.findOne({ email });
    }

    if (!user) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    // Validate password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }

    const token = generateToken(user.userId || user._id);

    res.json({
      token,
      user: {
        id: user.userId || user._id,
        name: user.name,
        email: user.email
      }
    });
  } catch (err) {
    console.error('Login error:', err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET api/auth/profile
// @desc    Get user profile details
// @access  Private
router.get('/profile', auth, async (req, res) => {
  try {
    let user = null;
    if (dbConfig.useFallback()) {
      user = await dbFallback.findUserById(req.user.id);
    } else {
      user = await User.findById(req.user.id).select('-password');
    }

    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    res.json({
      id: user.userId || user._id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt
    });
  } catch (err) {
    console.error('Profile error:', err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT api/auth/profile
// @desc    Update user profile details
// @access  Private
router.put('/profile', auth, async (req, res) => {
  const { name, password } = req.body;
  const updateFields = {};
  if (name) updateFields.name = name;
  if (password) {
    const salt = await bcrypt.genSalt(10);
    updateFields.password = await bcrypt.hash(password, salt);
  }

  try {
    let user = null;
    if (dbConfig.useFallback()) {
      user = await dbFallback.updateUserProfile(req.user.id, updateFields);
    } else {
      user = await User.findByIdAndUpdate(
        req.user.id,
        { $set: updateFields },
        { new: true }
      ).select('-password');
    }

    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }

    res.json({
      id: user.userId || user._id,
      name: user.name,
      email: user.email
    });
  } catch (err) {
    console.error('Profile update error:', err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
