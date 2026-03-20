import { useEffect, useState } from "react";
import axios from "axios";

function AddSurgery() {
  const [doctors, setDoctors] = useState([]);

  const [form, setForm] = useState({
    doctorId: "",
    surgeryDate: "",
    startTime: "",
    endTime: "",
    surgeryCategory: ""
  });

  // load doctors
  useEffect(() => {
    axios.get("http://localhost:5000/api/doctors")
      .then(res => setDoctors(res.data))
      .catch(err => console.log(err));
  }, []);

  // handle change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // submit
  const handleSubmit = () => {
    const { startTime, endTime } = form;

    // frontend validation
    if (startTime >= endTime) {
      alert("Start time must be less than end time");
      return;
    }

    axios.post("http://localhost:5000/api/surgery", form)
      .then(() => {
        alert("Surgery scheduled successfully");
      })
      .catch(err => {
        alert(err.response?.data?.message || "Error");
      });
  };

  return (
   <div className="container mt-5 p-4"
    style={{
    background: "linear-gradient(to right, #e3f2fd, #f8fbff)",
    borderRadius: "15px"
  }} >
    <div className=" shadow-lg p-4" style={{ maxWidth: "500px", 
        margin: "auto",
         borderRadius: "15px",
         }}>
       <h3 className="text-center mb-4">Add Surgery</h3>

      {/* Doctor Dropdown */}
      <div className="mb-3">
      <label className="form-label">Select Doctor</label>
      <select className="form-select" name="doctorId" onChange={handleChange}>
        <option>Select Doctor</option>
        {doctors.map(doc => (
          <option key={doc._id} value={doc._id}>
            {doc.doctorName}
          </option>
        ))}
      </select>
    </div>
      
      {/* Date */}
       <div className="mb-3">
      <label className="form-label">Surgery Date</label>
      <input type="date" className="form-control"  name="surgeryDate"
        onChange={handleChange} />
    </div>
    
     <div className="row">
      <div className="col-md-6 mb-3">
        <label className="form-label">Start Time</label>
        <input type="time" className="form-control" name="startTime"
        onChange={handleChange} />
      </div>

      <div className="col-md-6 mb-3">
        <label className="form-label">End Time</label>
        <input type="time" className="form-control" name="endTime"
        onChange={handleChange} />
      </div>
    </div>
     

      {/* Category */}
        <div className="mb-3">
      <label className="form-label">Category</label>
      <input 
        type="text" 
        className="form-control" 
        placeholder="Enter category"
        name="surgeryCategory"
        onChange={handleChange}
      />
    </div>

      <button class="btn btn-primary btn-lg " onClick={handleSubmit}>
        Schedule Surgery
      </button>
      </div>
    </div>
  );
}

export default AddSurgery;