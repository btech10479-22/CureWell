import { useEffect, useState } from "react";
import axios from "axios";

function ViewDoctorSpec() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/doctor-spec")
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
       <div
  className="container mt-5 p-5"
  style={{
    background: "linear-gradient(to right, #e3f2fd, #f8fbff)",
    borderRadius: "15px"
  }}
>
  <div
    className="card shadow-sm p-4"
    style={{ maxWidth: "3000px", margin: "auto", borderRadius: "12px" }}
  >
      <h2>Doctor Specializations</h2>

      <table class="rwd-table" style={{width: "100%"}}>
        <thead>
          <tr>
            <th>Specialization</th>
            <th>Specialization Code</th>
          </tr>
        </thead>

        <tbody>
          {data.map(item => (
            <tr key={item._id}>
              <td>{item.doctorId?.doctorName}</td>
              <td>{item.specializationCode}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
  );
}

export default ViewDoctorSpec;