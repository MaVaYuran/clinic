const express = require('express');
const auth = require('../middlewares/auth');
const { addAppeal, getAppeals } = require('../controllers/appeal-controller');

const router = express.Router();

router.get('/', auth, async (req, res) => {
  try {
    const { sort = 'По имени', order = 'asc', page = 1, limit = 4 } = req.query;
    const appealsData = await getAppeals(
      sort,
      order,
      parseInt(page, 10),
      parseInt(limit, 10),
    );
    res.status(200).json(appealsData);
  } catch (error) {
    console.error('Fetching appeals error:', error.message);
    res.status(500).json({ error: 'Failed to fetch appeals' });
  }
});

router.post('/new', async (req, res) => {
  const { name, phone, appealText } = req.body;
  try {
    const newAppeal = await addAppeal({ name, phone, appealText });
    res.status(201).json(newAppeal);
  } catch (error) {
    console.error('Creating error', error.message);
    res.status(400).json({ error: 'Creating error' });
  }
});

module.exports = router;
