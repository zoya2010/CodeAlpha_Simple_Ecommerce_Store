const mongoose = require('mongoose');

// This acts like a checklist template for any product we add to our database [cite: 31]
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true,
        default: 0
    },
    imageURL: {
        type: String,
        default: "https://via.placeholder.com/150" // A temporary image link if none is added
    },
    category: {
        type: String,
        required: true
    },
    stock: {
        type: Number,
        required: true,
        default: 0
    }
}, { timestamps: true }); // Automatically remembers *when* the product was added

module.exports = mongoose.model('Product', productSchema);