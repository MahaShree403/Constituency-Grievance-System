import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">

      <h1>Constituency Grievance Portal</h1>

      <p className="subtitle">
        Report issues, track grievance status, and help improve your constituency.
      </p>

      <div className="card-container">

        <div className="card">
          <h2>📝 Submit Grievance</h2>

          <p>
            Register your grievance quickly and easily. Our team will review
            your complaint and begin the resolution process.
          </p>

          <button onClick={() => navigate("/submit")}>
            Go
          </button>
        </div>

        <div className="card">
          <h2>📋 Track Grievances</h2>

          <p>
            View the current status of your submitted grievances and stay
            updated with the latest progress.
          </p>

          <button onClick={() => navigate("/track")}>
            Go
          </button>
        </div>

        <div className="card">
          <h2>👨‍💼 Admin</h2>

          <p>
            Login securely to manage grievances, update their status, and
            maintain the grievance records.
          </p>

          <button onClick={() => navigate("/admin")}>
            Go
          </button>
        </div>

      </div>

    </div>
  );
}

export default Home;