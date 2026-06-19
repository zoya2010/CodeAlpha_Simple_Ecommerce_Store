const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    userEmail: {
        type: String,
        required: true
    },
    cartItems: {
        type: Array, // This will store our list of product names
        required: true
    },
    totalPrice: {
        type: Number,
        required: true
    },
    status: {
        type: String,
        default: 'Pending Dispatch'
    }
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);