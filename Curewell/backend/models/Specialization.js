const mongoose = require('mongoose');

const specializationSchema = new mongoose.Schema({
  _id: {
    type: String   // CAR, GYN, ANE
  },
  name: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('Specialization', specializationSchema);