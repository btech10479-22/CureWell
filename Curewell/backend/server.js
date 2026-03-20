const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect('mongodb://127.0.0.1:27017/curewell')
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

// test route
app.get('/', (req, res) => {
  res.send("CureWell API Running...");
});
//use routes
app.use('/api/doctors', require('./routes/doctorRoutes'));
app.use('/api/specializations', require('./routes/specializationRoutes'));
app.use('/api/surgery', require('./routes/surgeryRoutes'));
// const docSpecRoutes = require("./routes/doctorSpec.routes");

app.use("/api/doctor-spec", require("./routes/doctorSpec.routes"));
const surgeryRoutes = require("./routes/surgery.routes");

app.use("/api/surgery", surgeryRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});