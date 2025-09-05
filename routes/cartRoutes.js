// routes/cartRoutes.js
const express = require('express');
const router = express.Router();
const cartController = require('../controllers/cartController');
const { protect } = require('../middleware/authMiddleware');

// Example route
router.post('/add', protect, cartController.addToCart); // ✅ this must be a valid function

module.exports = router;
