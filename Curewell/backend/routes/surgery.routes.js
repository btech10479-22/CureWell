const express = require("express");
const router = express.Router();
const Surgery = require("../models/Surgery");

// ADD SURGERY
router.post("/", async (req, res) => {
  const { doctorId, surgeryDate, startTime, endTime, surgeryCategory } = req.body;

  // ✅ Validation 1: Start < End
  if (startTime >= endTime) {
    return res.status(400).json({ message: "Start time must be less than end time" });
  }

  // ✅ Validation 2: Check overlap
  const existing = await Surgery.find({
    doctorId,
    surgeryDate
  });

  for (let s of existing) {
    if (
      (startTime < s.endTime && endTime > s.startTime)
    ) {
      return res.status(400).json({ message: "Doctor not available in this time slot" });
    }
  }

  const newSurgery = new Surgery({
    doctorId,
    surgeryDate,
    startTime,
    endTime,
    surgeryCategory
  });

  await newSurgery.save();
  res.json(newSurgery);
});

// GET TODAY'S SURGERIES
router.get("/today", async (req, res) => {
  const today = new Date().toISOString().split("T")[0];

  const data = await Surgery.find({ surgeryDate: today })
    .populate("doctorId");

  res.json(data);
});

module.exports = router;