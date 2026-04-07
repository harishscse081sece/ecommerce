const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { createOrder, getMyOrders, getAllOrders, updateOrderStatus } = require('../controllers/orderController');

router.post('/', protect, createOrder);                            // Authenticated user
router.get('/my', protect, getMyOrders);                           // Authenticated user
router.get('/', protect, adminOnly, getAllOrders);                  // Admin
router.put('/:id/status', protect, adminOnly, updateOrderStatus);  // Admin

module.exports = router;
