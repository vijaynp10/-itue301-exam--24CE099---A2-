const express = require('express');
const ClassBooking = require('../models/ClassBooking');
const authGuard = require('../middleware/authGuard');

const router = express.Router();

// All booking routes are protected
router.use(authGuard);

/**
 * POST /api/v1/bookings
 * Create a new class booking.
 * Validates the request body, saves to MongoDB, returns 201 on success.
 */
router.post('/', async (req, res, next) => {
  try {
    const { trainerId, className, date, timeSlot } = req.body;

    const booking = await ClassBooking.create({
      memberId: req.member._id,
      trainerId,
      className,
      date,
      timeSlot,
      status: 'booked',
    });

    res.status(201).json({
      success: true,
      message: 'Class booked successfully',
      data: booking,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * GET /api/v1/bookings/my
 * Return the logged-in member's bookings with populated references.
 */
router.get('/my', async (req, res, next) => {
  try {
    const bookings = await ClassBooking.find({ memberId: req.member._id })
      .populate('memberId', 'name email')
      .populate('trainerId', 'name specialization')
      .sort({ date: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      data: bookings,
    });
  } catch (error) {
    next(error);
  }
});

/**
 * PATCH /api/v1/bookings/:id/status
 * Update booking status (booked → attended | cancelled).
 */
router.patch('/:id/status', async (req, res, next) => {
  try {
    const { status } = req.body;

    if (!status) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a status value',
      });
    }

    const booking = await ClassBooking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found',
      });
    }

    booking.status = status;
    await booking.save(); // triggers Mongoose validation on the enum

    res.status(200).json({
      success: true,
      message: `Booking status updated to '${status}'`,
      data: booking,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
