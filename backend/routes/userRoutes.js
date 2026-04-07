const express = require('express');
const router = express.Router();
const { protect, adminOnly } = require('../middleware/authMiddleware');
const { getAllUsers, deleteUser, getProfile } = require('../controllers/userController');

router.get('/profile', protect, getProfile);           // Authenticated user
router.get('/', protect, adminOnly, getAllUsers);       // Admin
router.delete('/:id', protect, adminOnly, deleteUser); // Admin

module.exports = router;
