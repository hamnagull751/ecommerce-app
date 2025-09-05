const Product = require('../models/Product');

// Create Product
exports.createProduct = async (req, res) => {
  const { name, description, price, category, countInStock } = req.body;

  const product = await Product.create({ name, description, price, category, countInStock });
  res.status(201).json(product);
};

// Get All Products
exports.getProducts = async (req, res) => {
  const products = await Product.find();
  res.json(products);
};

// Get Single Product
exports.getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json(product);
};

// Update Product
exports.updateProduct = async (req, res) => {
  const { name, description, price, category, countInStock } = req.body;

  const product = await Product.findById(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });

  product.name = name || product.name;
  product.description = description || product.description;
  product.price = price || product.price;
  product.category = category || product.category;
  product.countInStock = countInStock ?? product.countInStock;

  const updatedProduct = await product.save();
  res.json(updatedProduct);
};

// Delete Product
exports.deleteProduct = async (req, res) => {
  const product = await Product.findByIdAndDelete(req.params.id);
  if (!product) return res.status(404).json({ message: 'Product not found' });
  res.json({ message: 'Product deleted' });
};
