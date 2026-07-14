require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { connectDB } = require('./config/db');

const app = express();

// Initialize Database Connection
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Bind API Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/code', require('./routes/code'));

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({
    status: 'healthy',
    timestamp: new Date().toISOString(),
    env: process.env.NODE_ENV || 'development'
  });
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started running on port ${PORT}`);
  console.log(`- Auth routes: http://localhost:${PORT}/api/auth`);
  console.log(`- Code routes: http://localhost:${PORT}/api/code`);
  console.log(`- Health check: http://localhost:${PORT}/health`);
});
