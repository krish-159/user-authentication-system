const express = require('express');
const User = require('../models/User');
const { protect, authorize } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/users', protect, authorize('admin'), async (req, res, next) => {
  try {
    const users = await User.find().sort({ createdAt: -1 });
    res.json({
      count: users.length,
      users: users.map((user) => user.toPublicJSON())
    });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
