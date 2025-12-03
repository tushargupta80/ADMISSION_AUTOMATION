import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="nav-brand">
        <div className="nav-logo" />
        <span>Admission Portal</span>
      </div>

      <nav className="nav-links">
        {user && user.role === "student" && (
          <>
            <Link className="nav-link" to="/student/dashboard">
              Dashboard
            </Link>
            <Link className="nav-link" to="/student/applications">
              Applications
            </Link>
          </>
        )}

        {user && user.role === "admin" && (
          <>
            <Link className="nav-link" to="/admin/dashboard">
              Admin Dashboard
            </Link>
            <Link className="nav-link" to="/admin/applications">
              Applications
            </Link>
          </>
        )}

        {!user && (
          <>
            <Link className="nav-link" to="/login">
              Login
            </Link>
            <Link className="nav-link" to="/register">
              Register
            </Link>
          </>
        )}

        {user && (
          <div className="nav-user">
            <span>
              {user.name} <span style={{ opacity: 0.7 }}>({user.role})</span>
            </span>
            <button className="btn btn-sm" onClick={handleLogout}>
              Logout
            </button>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
