const express = require('express');
const cors = require('cors');
require('dotenv').config();
const { supabase } = require('./supabaseClient');
const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'FreshBasket Backend is running!' });
});

// Start Server
app.listen(port, () => {
  console.log(`Server is running on port: ${port}`);
});
