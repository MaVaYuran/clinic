const { loginUser } = require('../controllers/user-controller');

const express = require('express');

const router = express.Router();

router.post('/login', async (req, res) => {
  try {
    const token = await loginUser(req.body.email, req.body.password);
    res
      .cookie('token', token, { httpOnly: true, sameSite: 'lax' })
      .json({ error: null, data: req.body.email });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/logout', (req, res) => {
  res.clearCookie('token', { httpOnly: true });
  res.status(200).json({ message: 'Logged out successfully' });
});

module.exports = router;
