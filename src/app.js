const express = require('express');
const cors = require('cors');
const passport = require('passport');

// Import routes
const authRoutes = require('./routes/auth.routes');
const userRoutes = require('./routes/user.routes');
const skillRoutes = require('./routes/skill.routes');
const testRoutes = require('./routes/test.routes');  // ADD THIS
const verifyRoutes = require('./routes/verify.routes');

// Import middlewares
const errorMiddleware = require('./middlewares/error.middleware');

// Initialize express
const app = express();

// Passport config
require('./config/passport')(passport);

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(passport.initialize());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/user', userRoutes);
app.use('/api/skills', skillRoutes);
app.use('/api/tests', testRoutes);  // ADD THIS
app.use('/api/verify', verifyRoutes);

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Certi-Pro API is running' });
});

// Error handling middleware
app.use(errorMiddleware);

// 404 handler
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

module.exports = app;