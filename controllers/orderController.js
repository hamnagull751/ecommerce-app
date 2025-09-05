const Order = require('../models/orderModel');
const Cart = require('../models/cartModel');

exports.createOrder = async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user._id });

  if (!cart || cart.items.length === 0) {
    return res.status(400).json({ message: 'Cart is empty' });
  }

  const totalAmount = cart.items.reduce((sum, item) => {
    return sum + item.quantity * 10; // Replace 10 with product.price (if populated)
  }, 0);

  const order = await Order.create({
    userId: req.user._id,
    items: cart.items,
    totalAmount
  });

  // Clear cart after order
  cart.items = [];
  await cart.save();

  res.status(201).json(order);
};

exports.getUserOrders = async (req, res) => {
  const orders = await Order.find({ userId: req.user._id });
  res.status(200).json(orders);
};
