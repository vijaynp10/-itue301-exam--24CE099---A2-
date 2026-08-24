const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Member = require('../models/Member');

const router = express.Router();

/**
 * POST /api/v1/auth/login
 * Authenticate member by email & password, issue JWT token.
 */
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password',
      });
    }

    // Find member by email
    const member = await Member.findOne({ email });
    if (!member) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, member.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    // Generate JWT token
    const token = jwt.sign(
      { id: member._id, role: member.role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(200).json({
      success: true,
      token,
      member: {
        id: member._id,
        name: member.name,
        email: member.email,
        role: member.role,
        membershipType: member.membershipType,
      },
    });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/v1/auth/register
 * Register a new member (convenience endpoint for testing).
 */
router.post('/register', async (req, res, next) => {
  try {
    const { name, email, password, phone, membershipType, role } = req.body;

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const member = await Member.create({
      name,
      email,
      password: hashedPassword,
      phone,
      membershipType,
      role: role || 'member',
    });

    // Generate JWT token
    const token = jwt.sign(
      { id: member._id, role: member.role },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.status(201).json({
      success: true,
      token,
      member: {
        id: member._id,
        name: member.name,
        email: member.email,
        role: member.role,
        membershipType: member.membershipType,
      },
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
