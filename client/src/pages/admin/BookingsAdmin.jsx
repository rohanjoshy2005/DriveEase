import { useEffect, useState } from "react";
import AdminAPI from "../../services/adminApi";
import { useCars } from "../../context/CarsContext";
import "./admin.css";

function BookingsAdmin() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const { fetchCars } = useCars();

  const loadBookings = async () => {
    try {
      setLoading(true);

      const res = await AdminAPI.get("/bookings");

      setBookings(res.data.bookings || []);
    } catch (err) {
      console.error(err);

      alert(
        err.response?.data?.message ||
          "Failed to load bookings."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const updateStatus = async (id, bookingStatus) => {
    try {
      await AdminAPI.put(`/bookings/${id}/status`, {
        bookingStatus,
      });

      // Refresh cars everywhere
      await fetchCars();

      // Reload bookings table
      await loadBookings();
    } catch (err) {
      console.error(err);

      alert(
        err.response?.data?.message ||
          "Failed to update booking."
      );
    }
  };

  if (loading) {
    return (
      <div className="admin-page">
        <h2>Loading Bookings...</h2>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-header-row">
        <div>
          <h1>Bookings Management</h1>
          <p>Total Bookings: {bookings.length}</p>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Car</th>
              <th>Pickup</th>
              <th>Return</th>
              <th>Total</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Update</th>
            </tr>
          </thead>

          <tbody>
            {bookings.map((booking) => (
              <tr key={booking._id}>
                <td>{booking.user?.name || "-"}</td>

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
                  {new Date(
                    booking.returnDate
                  ).toLocaleDateString()}
                </td>

                <td>
                  ₹{Number(
                    booking.totalAmount
                  ).toLocaleString()}
                </td>

                <td>{booking.paymentStatus}</td>

                <td>
                  <span
                    className={`status ${booking.bookingStatus
                      .toLowerCase()
                      .replace(/\s+/g, "-")}`}
                  >
                    {booking.bookingStatus}
                  </span>
                </td>

                <td>
                  <select
                    value={booking.bookingStatus}
                    onChange={(e) =>
                      updateStatus(
                        booking._id,
                        e.target.value
                      )
                    }
                  >
                    <option value="Pending">
                      Pending
                    </option>

                    <option value="Confirmed">
                      Confirmed
                    </option>

                    <option value="Ongoing">
                      Ongoing
                    </option>

                    <option value="Completed">
                      Completed
                    </option>

                    <option value="Cancelled">
                      Cancelled
                    </option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default BookingsAdmin;