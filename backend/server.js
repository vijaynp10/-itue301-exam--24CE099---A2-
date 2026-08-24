const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

// Import middleware
const requestLogger = require('./middleware/requestLogger');
const errorHandler = require('./middleware/errorHandler');

// Import routes
const authRoutes = require('./routes/auth');
const trainerRoutes = require('./routes/trainers');
const bookingRoutes = require('./routes/bookings');

const app = express();
const PORT = process.env.PORT || 5000;

// ── Core Middleware ──────────────────────────────────────────────────
app.use(cors());
app.use(express.json());

// ── Request Logger (global — applied to every request) ───────────
app.use(requestLogger);

// ── Routes ──────────────────────────────────────────────────────────
// Public routes (no authGuard)
app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/trainers', trainerRoutes);

// Protected routes (authGuard applied inside the router)
app.use('/api/v1/bookings', bookingRoutes);

// ── Health Check ────────────────────────────────────────────────────
app.get('/', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'FitZone API is running',
  });
});

// ── 404 Handler ─────────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.originalUrl} not found`,
  });
});

// ── Global Error Handler (must be last) ─────────────────────────────
app.use(errorHandler);

// ── Connect to MongoDB and Start Server ─────────────────────────────
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ Connected to MongoDB');
    app.listen(PORT, () => {
      console.log(`🚀 FitZone API server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1);
  });
