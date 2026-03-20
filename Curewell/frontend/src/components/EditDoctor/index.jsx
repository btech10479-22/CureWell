import { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function EditDoctor() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [doctorName, setDoctorName] = useState("");

  // fetch doctor by id
  useEffect(() => {
    axios.get(`http://localhost:5000/api/doctors/${id}`)
      .then(res => {
        setDoctorName(res.data.doctorName);
      })
      .catch(err => console.log(err));
  }, [id]);

  // update doctor
  const updateDoctor = () => {
    if (!doctorName) {
      alert("Doctor name is required");
      return;
    }

    axios.put(`http://localhost:5000/api/doctors/${id}`, {
      doctorName: doctorName
    })
    .then(() => {
      alert("Doctor updated successfully");
      navigate("/");
    })
    .catch(err => console.log(err));
  };

  return (
  <div
  className="container mt-5 p-4"
  style={{
    background: "linear-gradient(to right, #e3f2fd, #f8fbff)",
    borderRadius: "15px"
  }}
>
  <div
    className="card shadow-sm p-4"
    style={{ maxWidth: "500px", margin: "auto", borderRadius: "12px" }}
  >
    <h3 className="text-center mb-4 text-primary">
      Update Doctor
    </h3>

    {/* Doctor Name */}
    <div className="mb-3">
      <label className="form-label">Doctor Name</label>
      <input
        type="text"
        className="form-control rounded-3"
        placeholder="Enter Doctor Name"
        value={doctorName}
        onChange={(e) => setDoctorName(e.target.value)}
      />
    </div>

    {/* Buttons */}
    <div className="d-flex justify-content-between mt-4">
      <button
        className="btn btn-secondary"
        onClick={() => navigate("/view-doctors")}
      >
        Cancel
      </button>

      <button
        className="btn btn-success px-4"
        onClick={updateDoctor}
      >
        Update
      </button>
    </div>
  </div>
</div>
  );
}

export default EditDoctor;