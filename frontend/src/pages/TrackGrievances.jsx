import { useEffect, useState } from "react";
import API from "../services/api";
import "./TrackGrievances.css";

function TrackGrievances() {
  const [grievances, setGrievances] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchGrievances();
  }, []);

  const fetchGrievances = async () => {
    try {
      const response = await API.get("/grievances");
      setGrievances(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  const filteredGrievances = grievances.filter((grievance) =>
    grievance.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="track-container">

      <h2>Track Grievances</h2>

      <input
        type="text"
        placeholder="Search by Name..."
        className="search-box"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table>

        <thead>

          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Constituency</th>
            <th>Category</th>
            <th>Status</th>
          </tr>

        </thead>

        <tbody>

          {filteredGrievances.map((grievance) => (

            <tr key={grievance._id}>

              <td>{grievance.name}</td>

              <td>{grievance.phone}</td>

              <td>{grievance.constituency}</td>

              <td>{grievance.category}</td>

              <td>

                <span
                  className={
                    grievance.status === "Resolved"
                      ? "resolved"
                      : "pending"
                  }
                >
                  {grievance.status}
                </span>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default TrackGrievances;