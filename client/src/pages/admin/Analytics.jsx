import { useEffect, useState } from "react";
import {
  FaCar,
  FaUsers,
  FaCalendarCheck,
  FaRupeeSign,
  FaCheckCircle,
  FaClock,
} from "react-icons/fa";
import AdminAPI from "../../services/adminApi";
import "./admin.css";

function Analytics() {
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    totalCars: 0,
    totalBookings: 0,
    totalUsers: 0,
    totalRevenue: 0,
    availableCars: 0,
    completedBookings: 0,
    pendingBookings: 0,
  });

  useEffect(() => {
    const loadAnalytics = async () => {
      try {
        const res = await AdminAPI.get("/dashboard");
        if (res.data.success) {
          setStats(res.data.stats);
        }
      } catch (err) {
        console.error(err);
        alert(err.response?.data?.message || "Failed to load analytics.");
      } finally {
        setLoading(false);
      }
    };

    loadAnalytics();
  }, []);

  if (loading) {
    return (
      <div className="admin-page">
        <h2>Loading Analytics...</h2>
      </div>
    );
  }

  const cards = [
    {
      title: "Revenue",
      value: `₹${Number(stats.totalRevenue).toLocaleString()}`,
      icon: <FaRupeeSign />,
      cls: "purple",
    },
    {
      title: "Bookings",
      value: stats.totalBookings,
      icon: <FaCalendarCheck />,
      cls: "green",
    },
    {
      title: "Cars",
      value: stats.totalCars,
      icon: <FaCar />,
      cls: "blue",
    },
    {
      title: "Users",
      value: stats.totalUsers,
      icon: <FaUsers />,
      cls: "orange",
    },
  ];

  return (
    <div className="admin-page">
      <div className="admin-header-row">
        <div>
          <h1>Analytics</h1>
          <p>Business overview and performance summary.</p>
        </div>
      </div>

      <div className="dashboard-cards">
        {cards.map((card) => (
          <div className={`dashboard-card ${card.cls}`} key={card.title}>
            <div className="card-icon">{card.icon}</div>
            <div>
              <h2>{card.value}</h2>
              <p>{card.title}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-panel">
          <h2>Fleet Summary</h2>

          <div className="overview-item">
            <span><FaCheckCircle /> Available Cars</span>
            <strong>{stats.availableCars}</strong>
          </div>

          <div className="overview-item">
            <span><FaClock /> Pending Bookings</span>
            <strong>{stats.pendingBookings}</strong>
          </div>

          <div className="overview-item">
            <span><FaCalendarCheck /> Completed Bookings</span>
            <strong>{stats.completedBookings}</strong>
          </div>
        </div>

        <div className="dashboard-panel">
          <h2>Performance</h2>

          <div className="overview-item">
            <span>Total Revenue</span>
            <strong>₹{Number(stats.totalRevenue).toLocaleString()}</strong>
          </div>

          <div className="overview-item">
            <span>Total Customers</span>
            <strong>{stats.totalUsers}</strong>
          </div>

          <div className="overview-item">
            <span>Total Fleet</span>
            <strong>{stats.totalCars}</strong>
          </div>

          <div className="overview-item">
            <span>Total Rentals</span>
            <strong>{stats.totalBookings}</strong>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
