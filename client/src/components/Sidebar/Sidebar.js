import { Link } from "react-router-dom";
import "./Sidebar.css";

function Sidebar({ role }) {
  return (
    <div className="sidebar">

      {role === "user" && (
        <>
          <Link to="/user/dashboard">Dashboard</Link>

          <Link to="/user/complaints">
            My Complaints
          </Link>

          <Link to="/user/create">
            Create Complaint
          </Link>

          <Link to="/profile">
            Profile
          </Link>
        </>
      )}

      {role === "admin" && (
        <>
          <Link to="/admin/dashboard">Dashboard</Link>

          <Link to="/admin/complaints">
            Complaints
          </Link>

          <Link to="/admin/users">
            Users
          </Link>

          <Link to="/admin/reports">
            Reports
          </Link>
        </>
      )}

    </div>
  );
}

export default Sidebar;