const express = require('express');
const router = express.Router();
const auth = require('../middleware/authMiddleware');

router.get('/me', auth, (req, res) => {
  // req.user contains user id
  res.json({ msg: 'Authorized', userId: req.user });
});

module.exports = router;
