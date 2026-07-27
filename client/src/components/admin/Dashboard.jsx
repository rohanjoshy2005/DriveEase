import { useEffect, useState } from "react";

import AdminAPI from "../../services/adminApi";

import LoadingSkeleton from "../../components/admin/LoadingSkeleton";
import PageHeader from "../../components/admin/PageHeader";

import WelcomeBanner from "../../components/admin/WelcomeBanner";
import StatsGrid from "../../components/admin/StatsGrid";
import RevenueChart from "../../components/admin/RevenueChart";
import FleetOverview from "../../components/admin/FleetOverview";
import RecentBookings from "../../components/admin/RecentBookings";
import ActivityFeed from "../../components/admin/ActivityFeed";
import QuickActions from "../../components/admin/QuickActions";

import "./admin.css";

function Dashboard() {
  const [loading, setLoading] = useState(true);

  const [stats, setStats] = useState({
    totalRevenue: 0,
    totalCars: 0,
    totalBookings: 0,
    totalUsers: 0,

    availableCars: 0,
    bookedCars: 0,
    maintenanceCars: 0,

    todayBookings: 0,
    newUsers: 0,
  });

  const [bookings, setBookings] = useState([]);

  const [admin, setAdmin] = useState(() => {
    const user = localStorage.getItem("adminUser");
    return user ? JSON.parse(user) : null;
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      setLoading(true);

      const [
        dashboardRes,
        bookingsRes,
      ] = await Promise.all([
        AdminAPI.get("/dashboard"),
        AdminAPI.get("/bookings"),
      ]);

      const dashboard =
        dashboardRes.data || {};

      setStats({
        totalRevenue:
          dashboard.totalRevenue || 0,

        totalCars:
          dashboard.totalCars || 0,

        totalBookings:
          dashboard.totalBookings || 0,

        totalUsers:
          dashboard.totalUsers || 0,

        availableCars:
          dashboard.availableCars || 0,

        bookedCars:
          dashboard.bookedCars || 0,

        maintenanceCars:
          dashboard.maintenanceCars || 0,

        todayBookings:
          dashboard.todayBookings || 0,

        newUsers:
          dashboard.newUsers || 0,
      });

      setBookings(
        bookingsRes.data.bookings || []
      );
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <LoadingSkeleton
        type="dashboard"
      />
    );
  }

  return (
    <div className="admin-dashboard">

      <PageHeader
        title="Dashboard"
        subtitle="Monitor your rental business"
      />

      <WelcomeBanner
        admin={admin}
        stats={stats}
      />

      <StatsGrid
        stats={stats}
      />

      <div className="dashboard-row">

        <div className="dashboard-left">

          <RevenueChart />

        </div>

        <div className="dashboard-right">

          <FleetOverview
            stats={stats}
          />

        </div>

      </div>

      <div className="dashboard-row">

        <div className="dashboard-left">

          <RecentBookings
            bookings={bookings}
          />

        </div>

        <div className="dashboard-right">

          <QuickActions />

          <ActivityFeed />

        </div>

      </div>

    </div>
  );
}

export default Dashboard;