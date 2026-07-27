import {
  FaCar,
  FaCalendarAlt,
  FaUsers,
  FaArrowRight,
} from "react-icons/fa";

import "./adminComponents.css";

function WelcomeBanner({
  admin,
  stats,
}) {
  const today = new Date().toLocaleDateString(
    "en-IN",
    {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    }
  );

  return (
    <div className="welcome-banner">

      <div className="welcome-left">

        <div className="welcome-date">
          {today}
        </div>

        <h1>
          Welcome back,
          <span>
            {" "}
            {admin?.name || "Admin"}
          </span>
        </h1>

        <p>
          Here's what's happening in your
          DriveEase rental business today.
        </p>

        <button className="welcome-btn">
          View Reports

          <FaArrowRight />
        </button>

      </div>

      <div className="welcome-right">

        <div className="welcome-mini-card">

          <FaCar />

          <div>

            <h2>
              {stats?.availableCars ?? 0}
            </h2>

            <span>
              Available Cars
            </span>

          </div>

        </div>

        <div className="welcome-mini-card">

          <FaCalendarAlt />

          <div>

            <h2>
              {stats?.todayBookings ?? 0}
            </h2>

            <span>
              Today's Bookings
            </span>

          </div>

        </div>

        <div className="welcome-mini-card">

          <FaUsers />

          <div>

            <h2>
              {stats?.newUsers ?? 0}
            </h2>

            <span>
              New Users
            </span>

          </div>

        </div>

      </div>

    </div>
  );
}

export default WelcomeBanner;