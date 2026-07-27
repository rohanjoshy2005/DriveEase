import { Link } from "react-router-dom";
import "../styles/cars.css";

const BASE_URL = "http://localhost:5000";

function CarCard({ car }) {
  let image = "";

  if (Array.isArray(car.images) && car.images.length > 0) {
    if (typeof car.images[0] === "string") {
      image = car.images[0].startsWith("http")
        ? car.images[0]
        : `${BASE_URL}${car.images[0]}`;
    } else if (car.images[0]?.preview) {
      image = car.images[0].preview;
    }
  } else if (car.image) {
    image = car.image.startsWith("http")
      ? car.image
      : `${BASE_URL}${car.image}`;
  }

  const id = car.id || car._id;

  // ==========================================
  // Status Logic
  // ==========================================
  let status = "Available";

  if (car.status === "Maintenance") {
    status = "Maintenance";
  } else if (car.available === false) {
    status = "Booked";
  } else {
    status = "Available";
  }

  const statusClass = status
    .toLowerCase()
    .replace(/\s+/g, "-");

  const price =
    car.price ??
    car.pricePerDay ??
    0;

  const fuel =
    car.fuel ??
    car.fuelType ??
    "N/A";

  return (
    <div className="car-card">
      <div className="car-image-wrapper">
        <img
          src={
            image ||
            "https://placehold.co/600x400?text=No+Image"
          }
          alt={`${car.brand} ${car.model}`}
          className="car-image"
          onError={(e) => {
            e.target.src =
              "https://placehold.co/600x400?text=No+Image";
          }}
        />

        <span className={`car-status ${statusClass}`}>
          {status}
        </span>
      </div>

      <div className="car-content">
        <div className="car-header">
          <div>
            <h3>
              {car.brand} {car.model}
            </h3>

            <p>{car.category}</p>
          </div>

          <div className="car-rating">
            ⭐ {car.rating || 0}
          </div>
        </div>

        <div className="car-features">
          <span>⛽ {fuel}</span>
          <span>⚙ {car.transmission}</span>
          <span>👥 {car.seats} Seats</span>
        </div>

        <div className="car-footer">
          <div className="car-price">
            ₹{Number(price).toLocaleString()}
            <small>/day</small>
          </div>

          {status === "Available" ? (
            <Link
              to={`/cars/${id}`}
              className="rent-btn"
            >
              Rent Now
            </Link>
          ) : (
            <button
              className={`rent-btn disabled ${statusClass}`}
              disabled
            >
              {status}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

export default CarCard;