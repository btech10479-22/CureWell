const Surgery = require('../models/Surgery');

// GET today's surgeries
exports.getTodaySurgeries = async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);

    const surgeries = await Surgery.find({
      surgeryDate: {
        $gte: today,
        $lt: tomorrow
      }
    }).populate({
      path: "doctorId",
      model: "Doctor",        
      select: "doctorName"
    });

    res.json(surgeries);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE surgery
exports.updateSurgery = async (req, res) => {
  try {
    const { startTime, endTime } = req.body;

    // ❗ validation
    if (startTime >= endTime) {
      return res.status(400).json({
        message: "Start time must be less than end time"
      });
    }

    const updated = await Surgery.findByIdAndUpdate(
      req.params.id,
      {
        startTime,
        endTime
      },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};