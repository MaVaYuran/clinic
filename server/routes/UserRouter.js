const { loginUser } = require('../controllers/user-controller');

const express = require('express');

const router = express.Router();

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const token = await loginUser(email, password);
    res
      .cookie('token', token, { httpOnly: true })
      .json({ error: null, data: req.body.email });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

router.post('/logout', (req, res) => {
  res.cookie('token', '', { httpOnly: true });
  res.redirect('/login');
});

module.exports = router;
