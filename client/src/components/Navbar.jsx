import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="navbar">
      <div className="navbar-container">

        <Link to="/" className="logo">
          Drive<span>Ease</span>
        </Link>

        <nav className="nav-links">

          <NavLink to="/">Home</NavLink>

          <NavLink to="/cars">Cars</NavLink>

          {user && (
            <NavLink to="/my-bookings">
              My Bookings
            </NavLink>
          )}

          <NavLink to="/contact">Contact</NavLink>

          {!user ? (
            <NavLink to="/login">
              Login
            </NavLink>
          ) : (
            <>
              <NavLink to="/profile">
                {user.name}
              </NavLink>

              {user.isAdmin && (
                <NavLink to="/admin/dashboard">
                  Admin
                </NavLink>
              )}

              <button
                className="logout-btn"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          )}

        </nav>

      </div>
    </header>
  );
}

export default Navbar;