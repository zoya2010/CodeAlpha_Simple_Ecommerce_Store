const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config/db');

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json()); 

// API Routes Mapping
app.use('/api/products', require('./routes/productRoutes'));
app.use('/api/users', require('./routes/userRoutes')); 
app.use('/api/orders', require('./routes/orderRoutes')); // 👈 Add this line right here!

// Home Base Status Route
app.get('/', (req, res) => {
    res.send('Your E-commerce Backend Server is Running Smoothly!');
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`Server is happily running on port ${PORT}`);
});