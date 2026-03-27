const express = require('express');
const Appeal = require('../models/Appeal');
const auth = require('../middlewares/auth');

const router = express.Router();

router.get('/', async (req, res) => {
  const appeals = await Appeal.find();
  res.status(200).json(appeals);
});

router.post('/new', auth, async (req, res) => {
  const { name, phone, appealText } = req.body;
  try {
    const newAppeal = await Appeal.create({ name, phone, appealText });
    res.status(201).json(newAppeal);
  } catch (error) {
    console.error('Creating error', error.message);
    res.status(400).json({ error: 'Creating error' });
  }
});

module.exports = router;
