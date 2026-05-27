const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json()); // Essential for parsing raw JSON bodies

// Import blog routes
const blogRoutes = require('./routes/blogs');

// Mount routes
app.use('/api/blogs', blogRoutes);

// Simple root route to test if server is alive
app.get('/', (req, res) => {
  res.send('MERN Blog App API is running...');
});

// Connect to MongoDB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/simple-blog-db')
  .then(() => {
    console.log('Successfully connected to MongoDB Database');
    // Start listening on port
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Database connection failed: ', err);
  });
