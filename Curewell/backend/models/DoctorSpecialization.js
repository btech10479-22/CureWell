const mongoose = require("mongoose");

const doctorSpecializationSchema = new mongoose.Schema({
  doctorId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Doctor",
    required: true
  },
  specializationCode: {
    type: String,
    required: true
  }
});

module.exports = mongoose.model("DoctorSpecialization", doctorSpecializationSchema);