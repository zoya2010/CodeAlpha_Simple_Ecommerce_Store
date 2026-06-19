const express = require('express');
const router = express.Router();
const Order = require('../models/Order'); // Import our fresh order template

// POST Route to process a new checkout order
// Address: POST http://localhost:5000/api/orders/checkout
router.post('/checkout', async (req, res) => {
    try {
        const { userEmail, cartItems, totalPrice } = req.body;

        if (!cartItems || cartItems.length === 0) {
            return res.status(400).json({ message: 'Your shopping cart is completely empty!' });
        }

        // Create a new order item row inside MongoDB
        const newOrder = await Order.create({
            userEmail,
            cartItems,
            totalPrice
        });

        res.status(201).json({
            message: '🎉 Order processed and recorded successfully!',
            orderId: newOrder._id
        });

    } catch (error) {
        res.status(500).json({ message: 'Server error processing transaction record' });
    }
});

module.exports = router;