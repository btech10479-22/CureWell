const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/surgeryController');

router.get('/today', ctrl.getTodaySurgeries);
router.put('/:id', ctrl.updateSurgery);

//Just Taken to Check
router.post('/', async (req, res) => {
  const Surgery = require('../models/Surgery');
  const data = new Surgery(req.body);
  await data.save();
  res.json(data);
});

module.exports = router;