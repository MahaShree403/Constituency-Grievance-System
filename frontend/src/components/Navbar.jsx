import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">
        🏛 Constituency Grievance System
      </div>

      <ul className="nav-links">
        <li>
          <Link to="/">Home</Link>
        </li>

        <li>
          <Link to="/submit">Submit Grievance</Link>
        </li>

        <li>
          <Link to="/track">Track Grievances</Link>
        </li>

        <li>
          <Link to="/admin">Admin Login</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;