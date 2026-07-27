import { NavLink, useNavigate } from "react-router-dom";
import {
  FaBars,
  FaCar,
  FaChartLine,
  FaClipboardList,
  FaIdCard,
  FaSignOutAlt,
  FaTachometerAlt,
  FaUsers,
} from "react-icons/fa";

import { useAdminAuth } from "../../context/AdminAuthContext";

function Sidebar({
  collapsed,
  mobileOpen,
  onClose,
}) {
  const navigate = useNavigate();

  const { logout, admin } = useAdminAuth();

  const handleLogout = () => {
    logout();
    navigate("/admin/login");
  };

  const menu = [
    {
      title: "Dashboard",
      icon: <FaTachometerAlt />,
      path: "/admin/dashboard",
    },
    {
      title: "Cars",
      icon: <FaCar />,
      path: "/admin/cars",
    },
    {
      title: "Bookings",
      icon: <FaClipboardList />,
      path: "/admin/bookings",
    },
    {
      title: "Users",
      icon: <FaUsers />,
      path: "/admin/users",
    },
    {
      title: "License Verification",
      icon: <FaIdCard />,
      path: "/admin/licenses",
    },
    {
      title: "Analytics",
      icon: <FaChartLine />,
      path: "/admin/analytics",
    },
  ];

  return (
    <aside
      className={`admin-sidebar ${
        collapsed ? "collapsed" : ""
      } ${mobileOpen ? "mobile-open" : ""}`}
    >
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <FaBars className="logo-icon" />

          {!collapsed && (
            <div>
              <h2>DriveEase</h2>

              <span>Admin Panel</span>
            </div>
          )}
        </div>
      </div>

      <div className="sidebar-user">
        <div className="sidebar-avatar">
          {admin?.name?.charAt(0).toUpperCase()}
        </div>

        {!collapsed && (
          <div>
            <h4>{admin?.name}</h4>

            <p>Administrator</p>
          </div>
        )}
      </div>

      <nav className="sidebar-menu">
        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              isActive
                ? "sidebar-link active"
                : "sidebar-link"
            }
            onClick={onClose}
          >
            <span className="sidebar-icon">
              {item.icon}
            </span>

            {!collapsed && (
              <span>{item.title}</span>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button
          className="logout-sidebar"
          onClick={handleLogout}
        >
          <FaSignOutAlt />

          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;