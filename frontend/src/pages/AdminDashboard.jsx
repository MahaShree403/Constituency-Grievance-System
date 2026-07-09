import { useEffect, useState } from "react";
import API from "../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {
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
      console.log(error);
    }
  };

  const updateStatus = async (id) => {
    try {
      await API.put(`/grievances/${id}`, {
        status: "Resolved",
      });

      alert("Status Updated Successfully");

      fetchGrievances();
    } catch (error) {
      console.log(error);
    }
  };

  const deleteGrievance = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this grievance?"
    );

    if (!confirmDelete) return;

    try {
      await API.delete(`/grievances/${id}`);

      alert("Grievance Deleted");

      fetchGrievances();
    } catch (error) {
      console.log(error);
    }
  };

  const filteredGrievances = grievances.filter((grievance) =>
    grievance.name.toLowerCase().includes(search.toLowerCase())
  );

  const total = grievances.length;

  const pending = grievances.filter(
    (g) => g.status === "Pending"
  ).length;

  const resolved = grievances.filter(
    (g) => g.status === "Resolved"
  ).length;

  return (
    <div className="dashboard">

      <h1>Admin Dashboard</h1>

      <div className="cards">

        <div className="card">
          <h2>{total}</h2>
          <p>Total Grievances</p>
        </div>

        <div className="card pending-card">
          <h2>{pending}</h2>
          <p>Pending</p>
        </div>

        <div className="card resolved-card">
          <h2>{resolved}</h2>
          <p>Resolved</p>
        </div>

      </div>

      <input
        className="search"
        placeholder="Search by Name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <table>

        <thead>

          <tr>
            <th>Name</th>
            <th>Phone</th>
            <th>Category</th>
            <th>Status</th>
            <th>Update</th>
            <th>Delete</th>
          </tr>

        </thead>

        <tbody>

          {filteredGrievances.map((grievance) => (

            <tr key={grievance._id}>

              <td>{grievance.name}</td>

              <td>{grievance.phone}</td>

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

              <td>

                <button
                  className="update-btn"
                  onClick={() => updateStatus(grievance._id)}
                >
                  Resolve
                </button>

              </td>

              <td>

                <button
                  className="delete-btn"
                  onClick={() => deleteGrievance(grievance._id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default AdminDashboard;