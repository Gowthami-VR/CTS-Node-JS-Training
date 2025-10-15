const express = require('express');
const session = require('express-session');
const dotenv = require('dotenv');
dotenv.config();

const app = express();

// Middleware
const CSPHeader = require('./src/middleware/CSPHeader');
const originCheck = require('./src/middleware/originCheck');
const logger = require('./src/middleware/logger');
const errorHandler = require('./src/middleware/errorHandler');

// Routes
const userRoutes = require('./src/routes/userRoutes');
const authRoutes = require('./src/routes/authRoutes');

// Session setup
app.use(session({
  secret: process.env.SESSION_SECRET || 'your-secret-key',
  resave: false,
  saveUninitialized: false,
  cookie: {
    secure: false,
    httpOnly: true,
    sameSite: 'strict',
    maxAge: 60000
  }
}));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(CSPHeader);
// app.use(originCheck);
app.use(logger);

// Mount routes
app.use('/api/users', userRoutes);
app.use('/auth', authRoutes);

// Error handler
app.use(errorHandler);

module.exports = app;
