import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyBookings, cancelBooking } from "../services/api";
import "../styles/myBookings.css";

const BASE_URL = "http://localhost:5000";

function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadBookings = async () => {
    try {
      setLoading(true);
      const res = await getMyBookings();
      setBookings(res.data.bookings || []);
      setError("");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load bookings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadBookings();
  }, []);

  const handleCancel = async (id) => {
    if (!window.confirm("Cancel this booking?")) return;
    try {
      await cancelBooking(id);
      loadBookings();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to cancel booking.");
    }
  };

  if (loading) return <section className="my-bookings-page"><div className="container"><h2>Loading...</h2></div></section>;
  if (error) return <section className="my-bookings-page"><div className="container"><h2>{error}</h2></div></section>;

  return (
    <section className="my-bookings-page">
      <div className="container">
        <div className="page-header">
          <h1>My Bookings</h1>
          <p>Your bookings from MongoDB</p>
        </div>

        {bookings.length === 0 ? (
          <div className="empty-bookings">
            <h2>No bookings yet.</h2>
            <Link to="/cars" className="details-btn">Browse Cars</Link>
          </div>
        ) : (
          <div className="booking-list">
            {bookings.map((booking) => {
              const car = booking.car || {};
              const image = car.images && car.images.length ? `${BASE_URL}${car.images[0]}` : "";
              return (
                <div className="booking-card" key={booking._id}>
                  <img src={image} alt={car.model || "Car"} />
                  <div className="booking-content">
                    <h2>{car.brand} {car.model}</h2>
                    <div className="booking-info">
                      <p><strong>Pickup:</strong> {new Date(booking.pickupDate).toLocaleDateString()}</p>
                      <p><strong>Return:</strong> {new Date(booking.returnDate).toLocaleDateString()}</p>
                      <p><strong>Total:</strong> ₹{booking.totalAmount.toLocaleString()}</p>
                      <div className="booking-status">

  <p>
    <strong>Booking Status:</strong>

    <span
      className={`status ${booking.bookingStatus.toLowerCase()}`}
    >
      {booking.bookingStatus}
    </span>
  </p>

  <p>
    <strong>Payment:</strong>

    <span
      className={`payment ${booking.paymentStatus.toLowerCase()}`}
    >
      {booking.paymentStatus}
    </span>
  </p>

  <p>
    <strong>Car Status:</strong>

    <span
      className={`status ${
        booking.car.available
          ? "available"
          : "booked"
      }`}
    >
      {booking.car.available
        ? "Available"
        : "Booked"}
    </span>
  </p>

</div>
                      <span className={`status ${booking.bookingStatus.toLowerCase()}`}>{booking.bookingStatus}</span>
                    </div>
                    <div className="booking-actions">
                      <Link to={`/cars/${car._id}`} className="details-btn">View Car</Link>
                      {booking.bookingStatus !== "Cancelled" && (
                        <button className="cancel-btn" onClick={() => handleCancel(booking._id)}>Cancel Booking</button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default MyBookings;
