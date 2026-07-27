import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyBookings, cancelBooking } from "../services/api";
import { useCars } from "../context/CarsContext";
import "../styles/myBookings.css";

const BASE_URL = "http://localhost:5000";

function MyBookings() {
  const { fetchCars } = useCars();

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
      console.error(err);

      setError(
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

  const handleCancel = async (bookingId) => {
    const ok = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!ok) return;

    try {
      await cancelBooking(bookingId);

      await fetchCars();

      await loadBookings();

      alert("Booking cancelled successfully.");
    } catch (err) {
      console.error(err);

      alert(
        err.response?.data?.message ||
          "Failed to cancel booking."
      );
    }
  };

  if (loading) {
    return (
      <section className="my-bookings-page">
        <div className="container">
          <h2>Loading bookings...</h2>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="my-bookings-page">
        <div className="container">
          <h2>{error}</h2>
        </div>
      </section>
    );
  }

  return (
    <section className="my-bookings-page">
      <div className="container">

        <div className="page-header">
          <h1>My Bookings</h1>
          <p>
            View and manage all your bookings.
          </p>
        </div>

        {bookings.length === 0 ? (
          <div className="empty-bookings">

            <h2>No bookings found.</h2>

            <Link
              to="/cars"
              className="details-btn"
            >
              Browse Cars
            </Link>

          </div>
        ) : (
          <div className="booking-list">

            {bookings.map((booking) => {
              const car = booking.car || {};

              const image =
                car.images &&
                car.images.length
                  ? `${BASE_URL}${car.images[0]}`
                  : "";

              return (
                <div
                  key={booking._id}
                  className="booking-card"
                >
                  <img
                    src={image}
                    alt={car.model || "Car"}
                  />

                  <div className="booking-content">

                    <h2>
                      {car.brand} {car.model}
                    </h2>

                    <div className="booking-info">

                      <p>
                        <strong>Pickup:</strong>{" "}
                        {new Date(
                          booking.pickupDate
                        ).toLocaleDateString()}
                      </p>

                      <p>
                        <strong>Return:</strong>{" "}
                        {new Date(
                          booking.returnDate
                        ).toLocaleDateString()}
                      </p>

                      <p>
                        <strong>Total:</strong> ₹
                        {Number(
                          booking.totalAmount
                        ).toLocaleString()}
                      </p>

                      <div className="booking-status">

                        <div className="status-row">
                          <strong>Payment</strong>

                          <span
                            className={`payment-status-badge ${booking.paymentStatus
  .toLowerCase()
  .replace(/\s+/g, "-")}`}
                          >
                            {booking.paymentStatus}
                          </span>
                        </div>

                        <div className="status-row">
                          <strong>Car Status</strong>

                          <span
                            className={`booking-status-badge ${booking.bookingStatus
  .toLowerCase()
  .replace(/\s+/g, "-")}`}
                          >
                            {booking.bookingStatus}
                          </span>
                        </div>

                      </div>

                    </div>

                    <div className="booking-actions">
                                            <Link
                        to={`/cars/${car._id}`}
                        className="details-btn"
                      >
                        View Car
                      </Link>

                      {booking.bookingStatus !== "Cancelled" &&
                        booking.bookingStatus !== "Completed" && (
                          <button
                            className="cancel-btn"
                            onClick={() =>
                              handleCancel(booking._id)
                            }
                          >
                            Cancel Booking
                          </button>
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