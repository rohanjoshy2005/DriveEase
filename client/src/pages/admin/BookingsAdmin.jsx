import { useEffect, useState } from "react";
import { getAllBookings, updateBookingStatus } from "../../services/api";
import "./admin.css";

function BookingsAdmin() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadBookings = async () => {
    try {
      const res = await getAllBookings();
      setBookings(res.data.bookings || []);
    } catch (e) {
      alert(e.response?.data?.message || "Failed to load bookings");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const changeStatus = async (id, bookingStatus) => {
    try {
      await updateBookingStatus(id, { bookingStatus });
      loadBookings();
    } catch (e) {
      alert(e.response?.data?.message || "Update failed");
    }
  };

  if (loading) return <div className="admin-page"><h2>Loading...</h2></div>;

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Manage Bookings</h1>
        <p>Total Bookings : {bookings.length}</p>
      </div>

      <div className="table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Car</th>
              <th>Pickup</th>
              <th>Return</th>
              <th>Amount</th>
              <th>Payment</th>
              <th>Status</th>
              <th>Update</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((b) => (
              <tr key={b._id}>
                <td>{b.user?.name || "-"}</td>
                <td>{b.car ? `${b.car.brand} ${b.car.model}` : "-"}</td>
                <td>{new Date(b.pickupDate).toLocaleDateString()}</td>
                <td>{new Date(b.returnDate).toLocaleDateString()}</td>
                <td>₹{b.totalAmount?.toLocaleString()}</td>
                <td>{b.paymentStatus}</td>
                <td>
                  <span className="status available">{b.bookingStatus}</span>
                </td>
                <td>
                  <select
                    value={b.bookingStatus}
                    onChange={(e)=>changeStatus(b._id,e.target.value)}
                  >
                    <option>Pending</option>
                    <option>Confirmed</option>
                    <option>Ongoing</option>
                    <option>Completed</option>
                    <option>Cancelled</option>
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
