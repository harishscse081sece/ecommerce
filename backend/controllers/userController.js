const User = require('../models/User');

// @route GET /api/users — Admin: get all users
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find().select('-password').sort({ createdAt: -1 });
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route DELETE /api/users/:id — Admin: delete user
const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// @route GET /api/users/profile — Get own profile
const getProfile = async (req, res) => {
  res.json(req.user);
};

module.exports = { getAllUsers, deleteUser, getProfile };
