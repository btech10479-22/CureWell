import { useState } from "react";
import axios from "axios";

function AddDoctor() {
  const [doctorName, setDoctorName] = useState("");
  const [specializations, setSpecializations] = useState("");

  const addDoctor = () => {
      if (!doctorName || !specializations) {
      alert("All fields are required");
      return;
    }

    axios.post("http://localhost:5000/api/doctors", {
      doctorName: doctorName,
      specializations:specializations
    })
    .then(() => {
      alert("Doctor added successfully");
      setDoctorName("");
      setSpecializations("");
    })
    .catch(err => console.log(err));
  };
  
  return (
    
    <div className="container mt-5 p-4"
     style={{
    background: "linear-gradient(to right, #e3f2fd, #f8fbff)",
    borderRadius: "15px"
  }}
    >
  <div 
    className=" shadow-lg p-4"
    style={{ maxWidth: "500px", margin: "auto", borderRadius: "15px" }}
  >
    <h3 className="text-center mb-4">Add a New Doctor</h3>

      {/* Doctor Name */}
    <div className="mb-3">
      <label className="form-label">Doctor Name</label>
      <input
        type="text"
        className="form-control"
        placeholder="Enter Doctor Name"
        value={doctorName}
        onChange={(e) => setDoctorName(e.target.value)}
      />
    </div>
      
       {/* Specialization */}
    <div className="mb-3">
      <label className="form-label">Specialization</label>
      <input
        type="text"
        className="form-control"
        placeholder="Enter Specialization"
        value={specializations}
        onChange={(e) => setSpecializations(e.target.value)}
      />
    </div>



      <button type="button" class="btn btn-success" onClick={addDoctor}>Add Doctor</button>
      
    </div>
    </div>
  );
}

export default AddDoctor;