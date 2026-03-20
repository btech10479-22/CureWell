import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ViewDoctors() {
  const [doctors, setDoctors] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios.get("http://localhost:5000/api/doctors")
      .then(res => setDoctors(res.data));
  }, []);

  const deleteDoctor = (id) => {
    axios.delete(`http://localhost:5000/api/doctors/${id}`)
      .then(() => {
        alert("Doctor deleted");

        // refresh list
        setDoctors(doctors.filter(doc => doc._id !== id));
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
    style={{ maxWidth: "2000px", margin: "auto", borderRadius: "12px" }}
  >
      <h2>View Doctors</h2>

      <table class="rwd-table" style={{width: "100%"}}>
        
        <thead>
          <tr>
            <th>Doctor Id</th>
            <th>Doctor Name</th>
            <th>Specialization</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {doctors.map(doc => (
            <tr key={doc._id}>
              <td>{doc._id}</td>
              <td>{doc.doctorName}</td>
              <td>
                {doc.specializations}
              </td>
              <td>
                <button type="button" class="btn btn-danger" onClick={() => deleteDoctor(doc._id)}>Delete</button>

                <button type="button" class="btn btn-warning" onClick={() => navigate(`/edit/${doc._id}`)}>
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
  );
}

export default ViewDoctors;