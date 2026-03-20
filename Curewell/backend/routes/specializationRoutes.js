const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/specializationController');

router.get('/', ctrl.getSpecializations);

//Will Delete This Later Just to post i have taken this
router.post('/', async (req, res) => {
  const Specialization = require('../models/Specialization');
  const data = new Specialization(req.body);
  await data.save();
  res.json(data);
});

module.exports = router;