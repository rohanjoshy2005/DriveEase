import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  FaCar,
  FaUsers,
  FaCalendarCheck,
  FaRupeeSign,
  FaCheckCircle,
  FaClock,
  FaStar,
  FaClipboardList,
} from "react-icons/fa";
import { getDashboardStats } from "../../services/api";
import "./admin.css";

function Dashboard() {
  const [stats, setStats] = useState({
    totalCars: 0,
    totalBookings: 0,
    totalUsers: 0,
    availableCars: 0,
    completedBookings: 0,
    pendingBookings: 0,
    featuredCars: 0,
    totalRevenue: 0,
  });

  const [loading, setLoading] = useState(true);

  const loadDashboard = async () => {
    try {
      const res = await getDashboardStats();

      if (res.data.success) {
        setStats({
          totalCars: res.data.stats.totalCars || 0,
          totalBookings: res.data.stats.totalBookings || 0,
          totalUsers: res.data.stats.totalUsers || 0,
          availableCars: res.data.stats.availableCars || 0,
          completedBookings:
            res.data.stats.completedBookings || 0,
          pendingBookings:
            res.data.stats.pendingBookings || 0,
          featuredCars:
            res.data.stats.featuredCars || 0,
          totalRevenue:
            res.data.stats.totalRevenue || 0,
        });
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboard();
  }, []);

  const cards = [
    {
      title: "Total Cars",
      value: stats.totalCars,
      icon: <FaCar />,
      color: "blue",
    },
    {
      title: "Bookings",
      value: stats.totalBookings,
      icon: <FaCalendarCheck />,
      color: "green",
    },
    {
      title: "Users",
      value: stats.totalUsers,
      icon: <FaUsers />,
      color: "orange",
    },
    {
      title: "Revenue",
      value: `₹${stats.totalRevenue.toLocaleString()}`,
      icon: <FaRupeeSign />,
      color: "purple",
    },
  ];

  if (loading) {
    return (
      <div className="admin-page">
        <h2>Loading Dashboard...</h2>
      </div>
    );
  }

  return (
    <div className="admin-page">

      <div className="dashboard-banner">
        <div>
          <h1>DriveEase Admin Dashboard</h1>

          <p>
            Monitor cars, bookings, users and
            business performance in real time.
          </p>
        </div>

        <div className="dashboard-date">
          <h3>
            {new Date().toLocaleDateString()}
          </h3>
        </div>
      </div>

      <div className="dashboard-cards">

        {cards.map((card) => (
          <div
            key={card.title}
            className={`dashboard-card ${card.color}`}
          >
            <div className="card-top">

              <div className="card-icon">
                {card.icon}
              </div>

              <div>

                <h2>{card.value}</h2>

                <p>{card.title}</p>

              </div>

            </div>
          </div>
        ))}

      </div>

      <div className="dashboard-grid">

        <div className="dashboard-panel">

          <h2>Fleet Overview</h2>

          <div className="overview-item">
            <span>
              <FaCheckCircle />
              Available Cars
            </span>

            <strong>
              {stats.availableCars}
            </strong>
          </div>

          <div className="overview-item">
            <span>
              <FaClock />
              Pending Bookings
            </span>

            <strong>
              {stats.pendingBookings}
            </strong>
          </div>

          <div className="overview-item">
            <span>
              <FaClipboardList />
              Completed Bookings
            </span>

            <strong>
              {stats.completedBookings}
            </strong>
          </div>

          <div className="overview-item">
            <span>
              <FaStar />
              Featured Cars
            </span>

            <strong>
              {stats.featuredCars}
            </strong>
          </div>

        </div>

        <div className="dashboard-panel">

          <h2>Quick Actions</h2>

          <div className="quick-grid">

            <Link to="/admin/cars">
              Manage Cars
            </Link>

            <Link to="/admin/bookings">
              View Bookings
            </Link>

            <Link to="/admin/users">
              Manage Users
            </Link>

            <Link to="/admin/licenses">
              Verify Licenses
            </Link>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;