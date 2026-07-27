import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";
import "./adminComponents.css";

function RecentBookings({ bookings = [] }) {
  const recent = bookings.slice(0, 5);

  return (
    <div className="recent-bookings-card">
      <div className="recent-header">
        <div>
          <h2>Recent Bookings</h2>
          <p>Latest customer reservations</p>
        </div>

        <Link
          to="/admin/bookings"
          className="view-all-btn"
        >
          View All
        </Link>
      </div>

      {recent.length === 0 ? (
        <div className="recent-empty">
          No bookings found.
        </div>
      ) : (
        <div className="recent-table">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Car</th>
                <th>Pickup</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {recent.map((booking) => (
                <tr key={booking._id}>
                  <td>
                    {booking.user?.name || "-"}
                  </td>

                  <td>
                    {booking.car
                      ? `${booking.car.brand} ${booking.car.model}`
                      : "-"}
                  </td>

                  <td>
                    {new Date(
                      booking.pickupDate
                    ).toLocaleDateString()}
                  </td>

                  <td>
                    ₹
                    {Number(
                      booking.totalAmount || 0
                    ).toLocaleString()}
                  </td>

                  <td>
                    <StatusBadge
                      status={
                        booking.bookingStatus
                      }
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default RecentBookings;