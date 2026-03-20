const express = require("express");
const router = express.Router();
const DoctorSpec = require("../models/DoctorSpecialization");

// ADD mapping
router.post("/", async (req, res) => {
  const data = new DoctorSpec(req.body);
  await data.save();
  res.json(data);
});

// GET all mappings
router.get("/", async (req, res) => {
  const data = await DoctorSpec.find().populate("doctorId");
  res.json(data);
});

module.exports = router;