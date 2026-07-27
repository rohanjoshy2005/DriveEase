import {
  FaCar,
  FaUsers,
  FaCalendarCheck,
  FaIdCard,
  FaChartLine,
  FaCog,
} from "react-icons/fa";

import { useNavigate } from "react-router-dom";

import "./adminComponents.css";

function QuickActions() {
  const navigate = useNavigate();

  const actions = [
    {
      title: "Manage Cars",
      icon: <FaCar />,
      color: "blue",
      path: "/admin/cars",
    },
    {
      title: "Manage Users",
      icon: <FaUsers />,
      color: "green",
      path: "/admin/users",
    },
    {
      title: "Bookings",
      icon: <FaCalendarCheck />,
      color: "orange",
      path: "/admin/bookings",
    },
    {
      title: "Licenses",
      icon: <FaIdCard />,
      color: "purple",
      path: "/admin/licenses",
    },
    {
      title: "Analytics",
      icon: <FaChartLine />,
      color: "red",
      path: "/admin/analytics",
    },
    {
      title: "Settings",
      icon: <FaCog />,
      color: "gray",
      path: "#",
    },
  ];

  return (
    <div className="quick-actions-card">
      <div className="quick-header">
        <h2>Quick Actions</h2>

        <p>
          Frequently used shortcuts
        </p>
      </div>

      <div className="quick-grid">
        {actions.map((action) => (
          <button
            key={action.title}
            className={`quick-action ${action.color}`}
            onClick={() =>
              action.path !== "#" &&
              navigate(action.path)
            }
          >
            <div className="quick-icon">
              {action.icon}
            </div>

            <span>{action.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default QuickActions;