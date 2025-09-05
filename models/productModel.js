// models/productModel.js
const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String },
  brand: { type: String },
  category: { type: String },
  countInStock: { type: Number, default: 0 },
  description: { type: String },
}, {
  timestamps: true,
});

// Prevent OverwriteModelError
module.exports = mongoose.models.Product || mongoose.model('Product', productSchema);