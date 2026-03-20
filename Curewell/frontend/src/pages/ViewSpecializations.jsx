import { useEffect, useState } from "react";
import axios from "axios";

function ViewSpecializations() {
  const [data, setData] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/specializations")
      .then(res => setData(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Specializations</h2>

      <table border="1">
        <thead>
          <tr>
            <th>Code</th>
            <th>Name</th>
          </tr>
        </thead>

        <tbody>
          {data.map(item => (
            <tr key={item._id}>
              <td>{item.specializationCode}</td>
              <td>{item.specializationName}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ViewSpecializations;