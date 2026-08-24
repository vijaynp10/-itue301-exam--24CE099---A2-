const express = require('express');
const Trainer = require('../models/Trainer');

const router = express.Router();

/**
 * GET /api/v1/trainers
 * Return all trainers (public route — no auth required).
 */
router.get('/', async (req, res, next) => {
  try {
    const trainers = await Trainer.find().sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: trainers.length,
      data: trainers,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
