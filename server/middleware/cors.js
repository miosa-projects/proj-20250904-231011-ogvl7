// This file is included for completeness, but CORS is configured directly in app.js
// You can use this file for more complex CORS configurations

const cors = require('cors');

const corsOptions = {
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://your-app.onrender.com'] // Replace with your actual domain
    : ['http://localhost:3000', 'http://localhost:3001'],
  credentials: true,
  optionsSuccessStatus: 200
};

module.exports = cors(corsOptions);