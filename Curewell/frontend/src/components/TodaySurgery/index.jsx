import { useEffect, useState } from "react";
import axios from "axios";

function ViewTodaySurgery() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/surgery/today")
      .then(res => {
        console.log(res.data);
        setData(res.data);
      })
      .catch(err => console.log(err));
  }, []);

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
      <h2>Today's Surgeries</h2>

      <table class="rwd-table" style={{width: "100%",
        border: "1px solid #ad1010"
      }}>
        <thead>
          <tr>
            <th>Doctor</th>
            <th>Date</th>
            <th>Start</th>
            <th>End</th>
            <th>Category</th>
          </tr>
        </thead>

        <tbody>
          {data.map(item => (
            <tr key={item._id}>
              <td>{item.doctorId?.doctorName}</td>
              <td>{item.surgeryDate.split("T")[0]}</td>
              <td>{item.startTime}</td>
              <td>{item.endTime}</td>
              <td>{item.surgeryCategory}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    </div>
  );
}

export default ViewTodaySurgery;