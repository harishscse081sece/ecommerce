const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const {
  getProducts, getProductById, createProduct, updateProduct, deleteProduct,
} = require('../controllers/productController');

router.get('/', getProducts);                                      // Public
router.get('/:id', getProductById);                                // Public
router.post('/', protect, adminOnly, createProduct);               // Admin
router.put('/:id', protect, adminOnly, updateProduct);             // Admin
router.delete('/:id', protect, adminOnly, deleteProduct);          // Admin

module.exports = router;
