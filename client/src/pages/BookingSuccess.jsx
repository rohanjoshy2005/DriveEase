import { Link, useLocation, Navigate } from "react-router-dom";
import "../styles/bookingSuccess.css";

function BookingSuccess() {
  const { state } = useLocation();

  if (!state) {
    return <Navigate to="/" replace />;
  }

  const {
    car,
    customer,
    booking,
    paymentMethod,
    pickupDate,
    returnDate,
  } = state;

  const bookingId =
    "DRV-" +
    Math.random()
      .toString(36)
      .substring(2, 10)
      .toUpperCase();

  const image =
    Array.isArray(car.images) &&
    car.images.length > 0
      ? car.images[0]
      : car.image;

  return (
    <section className="success-page">

      <div className="success-card">

        <div className="success-icon">
          ✓
        </div>

        <h1>Booking Successful!</h1>

        <p>
          Thank you for choosing DriveEase.
        </p>

        <div className="booking-id">
          Booking ID
          <strong>{bookingId}</strong>
        </div>

        <img
          src={image}
          alt={car.model}
        />

        <div className="success-details">

          <h2>
            {car.brand} {car.model}
          </h2>

          <div className="detail-row">
            <span>Customer</span>
            <strong>
              {customer.fullName}
            </strong>
          </div>

          <div className="detail-row">
            <span>Email</span>
            <strong>
              {customer.email}
            </strong>
          </div>

          <div className="detail-row">
            <span>Phone</span>
            <strong>
              {customer.phone}
            </strong>
          </div>

          <div className="detail-row">
            <span>Pickup</span>
            <strong>
              {pickupDate}
            </strong>
          </div>

          <div className="detail-row">
            <span>Return</span>
            <strong>
              {returnDate}
            </strong>
          </div>

          <div className="detail-row">
            <span>Payment</span>
            <strong>
              {paymentMethod}
            </strong>
          </div>

          <div className="detail-row">
            <span>Total Paid</span>
            <strong>
              ₹{booking.total.toLocaleString()}
            </strong>
          </div>

        </div>

        <div className="success-buttons">

          <Link
            to="/my-bookings"
            className="primary-btn"
          >
            View My Bookings
          </Link>

          <Link
            to="/"
            className="secondary-btn"
          >
            Back to Home
          </Link>

        </div>

      </div>

    </section>
  );
}

export default BookingSuccess;