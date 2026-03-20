const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  doctorName: {
    type: String,
    required: true
  },
  specializations: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model('Doctor', doctorSchema);