const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const dashboardRoutes = require('./routes/dashboardRoutes');
const { errorHandler, notFound } = require('./middlewares/errorMiddleware');
const logger = require('./utils/logger');

// Initialize Express app
const app = express();

// CORS Configuration
const corsOptions = {
  origin: 'http://localhost:5173', // Your frontend URL
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Origin', 'X-Requested-With', 'Content-Type', 'Accept', 'Authorization'],
  credentials: true,
  optionsSuccessStatus: 200
};

// Apply CORS middleware
app.use(cors(corsOptions));

// Security middleware with configurations that don't block CORS
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
    crossOriginOpenerPolicy: { policy: "unsafe-none" }
  })
);

// Other middlewares
app.use(express.json());
app.use(morgan('dev'));

// API routes
app.use('/api', dashboardRoutes);

// Welcome route
app.get('/', (req, res) => {
  res.json({ message: 'E-commerce Analytics API is running' });
});

// Error handling
app.use(notFound);
app.use(errorHandler);

module.exports = app;
