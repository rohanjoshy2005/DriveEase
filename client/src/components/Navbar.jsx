import { useEffect, useRef, useState } from "react";
import {
  Link,
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  FaCarSide,
  FaBars,
  FaTimes,
  FaBell,
  FaSearch,
  FaChevronDown,
  FaUser,
  FaCalendarAlt,
  FaCog,
  FaSignOutAlt,
  FaTachometerAlt,
} from "react-icons/fa";

import { useAuth } from "../context/AuthContext";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const { user, logout } = useAuth();

  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [navbarSolid, setNavbarSolid] = useState(false);

  const dropdownRef = useRef(null);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setNavbarSolid(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
    setDropdownOpen(false);
    setSearchOpen(false);
  }, [location]);

  useEffect(() => {
    const handleOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setDropdownOpen(false);
      }

      if (
        searchRef.current &&
        !searchRef.current.contains(e.target)
      ) {
        setSearchOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleOutside
    );

    return () =>
      document.removeEventListener(
        "mousedown",
        handleOutside
      );
  }, []);

  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setDropdownOpen(false);
        setSearchOpen(false);
      }
    };

    window.addEventListener("keydown", handleEsc);

    return () =>
      window.removeEventListener(
        "keydown",
        handleEsc
      );
  }, []);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <>
      <header
        className={`navbar ${
          navbarSolid ? "navbar-solid" : ""
        }`}
      >
        <div className="navbar-wrapper">

          {/* Logo */}

          <Link
            to="/"
            className="logo"
          >
            <div className="logo-icon">
              <FaCarSide />
            </div>

            <div className="logo-text">
              <h2>
                Drive<span>Ease</span>
              </h2>

              <small>
                Premium Car Rentals
              </small>
            </div>
          </Link>

          {/* Desktop Navigation */}

          <nav className="desktop-nav">

            <NavLink to="/">
              Home
            </NavLink>

            <NavLink to="/cars">
              Cars
            </NavLink>

            <NavLink to="/about">
              About
            </NavLink>

            <NavLink to="/contact">
              Contact
            </NavLink>

            <NavLink to="/faq">
              FAQ
            </NavLink>

            {user && (
              <NavLink to="/my-bookings">
                My Bookings
              </NavLink>
            )}

          </nav>

          {/* Right Section */}

          <div className="navbar-right">

            <div
              className={`search-box ${
                searchOpen ? "active" : ""
              }`}
              ref={searchRef}
            >
              <button
                className="icon-btn"
                onClick={() =>
                  setSearchOpen(!searchOpen)
                }
                aria-label="Search"
              >
                <FaSearch />
              </button>

              <input
                type="text"
                placeholder="Search cars..."
              />
            </div>
                        {!user ? (
              <>
                <Link
                  to="/login"
                  className="login-btn"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="register-btn"
                >
                  Register
                </Link>
              </>
            ) : (
              <>
                <button
                  className="icon-btn notification-btn"
                  aria-label="Notifications"
                >
                  <FaBell />
                  <span className="notification-badge">
                    0
                  </span>
                </button>

                <div
                  className="profile-area"
                  ref={dropdownRef}
                >
                  <button
                    className="profile-btn"
                    onClick={() =>
                      setDropdownOpen(
                        !dropdownOpen
                      )
                    }
                    aria-label="Profile"
                  >
                    <div className="avatar">
                      {user?.name
                        ?.charAt(0)
                        .toUpperCase()}
                    </div>

                    <div className="profile-info">
                      <span className="profile-name">
                        {user?.name}
                      </span>

                      <small>
                        {user?.isAdmin
                          ? "Administrator"
                          : "Customer"}
                      </small>
                    </div>

                    <FaChevronDown
                      className={`chevron ${
                        dropdownOpen
                          ? "rotate"
                          : ""
                      }`}
                    />
                  </button>

                  {dropdownOpen && (
                    <div className="profile-dropdown">

                      <div className="dropdown-header">

                        <div className="avatar large">
                          {user?.name
                            ?.charAt(0)
                            .toUpperCase()}
                        </div>

                        <div>
                          <h4>{user?.name}</h4>

                          <p>{user?.email}</p>
                        </div>

                      </div>

                      <div className="dropdown-divider"></div>

                      <Link to="/profile">
                        <FaUser />
                        <span>
                          My Profile
                        </span>
                      </Link>

                      <Link to="/my-bookings">
                        <FaCalendarAlt />
                        <span>
                          My Bookings
                        </span>
                      </Link>

                      <Link to="#">
                        <FaCog />
                        <span>
                          Settings
                        </span>
                      </Link>

                      {user?.isAdmin && (
                        <Link to="/admin/dashboard">
                          <FaTachometerAlt />
                          <span>
                            Admin Dashboard
                          </span>
                        </Link>
                      )}

                      <button
                        className="logout-dropdown"
                        onClick={handleLogout}
                      >
                        <FaSignOutAlt />

                        <span>
                          Logout
                        </span>
                      </button>

                    </div>
                  )}
                </div>
              </>
            )}

            <button
              className="mobile-toggle"
              onClick={() =>
                setMenuOpen(!menuOpen)
              }
              aria-label="Toggle Menu"
            >
              {menuOpen ? (
                <FaTimes />
              ) : (
                <FaBars />
              )}
            </button>

          </div>

        </div>
      </header>
            <aside
        className={`mobile-sidebar ${
          menuOpen ? "open" : ""
        }`}
      >
        {user ? (
          <div className="mobile-profile">

            <div className="avatar large">
              {user?.name?.charAt(0).toUpperCase()}
            </div>

            <h3>{user?.name}</h3>

            <p>{user?.email}</p>

          </div>
        ) : (
          <div className="mobile-logo">

            <FaCarSide />

            <div>
              <h3>DriveEase</h3>
              <small>
                Premium Car Rentals
              </small>
            </div>

          </div>
        )}

        <nav className="mobile-nav">

          <NavLink
            to="/"
            onClick={() =>
              setMenuOpen(false)
            }
          >
            Home
          </NavLink>

          <NavLink
            to="/cars"
            onClick={() =>
              setMenuOpen(false)
            }
          >
            Cars
          </NavLink>

          <NavLink
            to="/about"
            onClick={() =>
              setMenuOpen(false)
            }
          >
            About
          </NavLink>

          <NavLink
            to="/contact"
            onClick={() =>
              setMenuOpen(false)
            }
          >
            Contact
          </NavLink>

          <NavLink
            to="/faq"
            onClick={() =>
              setMenuOpen(false)
            }
          >
            FAQ
          </NavLink>

          {user && (
            <>
              <NavLink
                to="/my-bookings"
                onClick={() =>
                  setMenuOpen(false)
                }
              >
                My Bookings
              </NavLink>

              <NavLink
                to="/profile"
                onClick={() =>
                  setMenuOpen(false)
                }
              >
                My Profile
              </NavLink>

              {user.isAdmin && (
                <NavLink
                  to="/admin/dashboard"
                  onClick={() =>
                    setMenuOpen(false)
                  }
                >
                  Admin Dashboard
                </NavLink>
              )}
            </>
          )}

        </nav>

        {!user ? (
          <div className="mobile-auth">

            <Link
              to="/login"
              className="login-btn"
              onClick={() =>
                setMenuOpen(false)
              }
            >
              Login
            </Link>

            <Link
              to="/register"
              className="register-btn"
              onClick={() =>
                setMenuOpen(false)
              }
            >
              Register
            </Link>

          </div>
        ) : (
          <button
            className="mobile-logout"
            onClick={() => {
              handleLogout();
              setMenuOpen(false);
            }}
          >
            <FaSignOutAlt />

            Logout
          </button>
        )}
      </aside>

      {menuOpen && (
        <div
          className="mobile-overlay"
          onClick={() =>
            setMenuOpen(false)
          }
        />
      )}
    </>
  );
}

export default Navbar;