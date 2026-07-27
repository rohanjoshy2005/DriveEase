import {
  FaCar,
  FaUsers,
  FaCalendarCheck,
  FaRupeeSign,
} from "react-icons/fa";

import DashboardCard from "./DashboardCard";

function StatsGrid({ stats }) {
  return (
    <div className="dashboard-cards">

      <DashboardCard
        title="Total Revenue"
        value={`₹${(
          stats?.totalRevenue || 0
        ).toLocaleString()}`}
        icon={<FaRupeeSign />}
        color="green"
        change="18%"
        positive
      />

      <DashboardCard
        title="Total Cars"
        value={stats?.totalCars || 0}
        icon={<FaCar />}
        color="blue"
        change="6%"
        positive
      />

      <DashboardCard
        title="Bookings"
        value={stats?.totalBookings || 0}
        icon={<FaCalendarCheck />}
        color="orange"
        change="12%"
        positive
      />

      <DashboardCard
        title="Users"
        value={stats?.totalUsers || 0}
        icon={<FaUsers />}
        color="purple"
        change="9%"
        positive
      />

    </div>
  );
}

export default StatsGrid;