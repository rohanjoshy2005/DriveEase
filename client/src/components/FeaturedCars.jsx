import { Link } from "react-router-dom";
import {
  FaGasPump,
  FaCog,
  FaUserFriends,
  FaStar,
} from "react-icons/fa";

import { useCars } from "../context/CarsContext";

import "../styles/featuredCars.css";

function FeaturedCars() {
  const { cars, loading, error } = useCars();

  // Show first 6 featured/latest cars
  const featuredCars = cars.slice(0, 6);

  if (loading) {
    return (
      <>
        <div className="section-heading">
          <h2 className="section-title">Featured Cars</h2>
          <p className="section-subtitle">
            Browse our most popular rental vehicles.
          </p>
        </div>

        <div className="cars-grid">
          <p>Loading cars...</p>
        </div>
      </>
    );
  }

  if (error) {
    return (
      <>
        <div className="section-heading">
          <h2 className="section-title">Featured Cars</h2>
          <p className="section-subtitle">
            Browse our most popular rental vehicles.
          </p>
        </div>

        <div className="cars-grid">
          <p>{error}</p>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="section-heading">
        <h2 className="section-title">Featured Cars</h2>

        <p className="section-subtitle">
          Browse our most popular rental vehicles.
        </p>
      </div>

      <div className="cars-grid">
        {featuredCars.map((car) => (
          <div className="car-card" key={car._id}>
            <div className="car-image">
              <img
                src={
                  Array.isArray(car.images) && car.images.length > 0
                    ? car.images[0]
                    : car.image
                }
                alt={`${car.brand} ${car.model}`}
              />

              <span
                className={`status ${(car.status || "Available")
                  .toLowerCase()
                  .replace(/\s+/g, "-")}`}
              >
                {car.status || "Available"}
              </span>
            </div>

            <div className="car-body">
              <div className="car-top">
                <div>
                  <h3>
                    {car.brand} {car.model}
                  </h3>

                  <p>{car.category}</p>
                </div>

                <div className="rating">
                  <FaStar />
                  {car.rating || 0}
                </div>
              </div>

              <div className="specs">
                <div>
                  <FaGasPump />
                  <span>{car.fuel}</span>
                </div>

                <div>
                  <FaCog />
                  <span>{car.transmission}</span>
                </div>

                <div>
                  <FaUserFriends />
                  <span>{car.seats} Seats</span>
                </div>
              </div>

              <div className="price-row">
                <div>
                  <span className="price">
                    ₹{Number(car.price).toLocaleString()}
                  </span>

                  <small>/ day</small>
                </div>

                <Link
                  to={`/cars/${car._id}`}
                  className="details-btn"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}

        {!featuredCars.length && (
          <p>No cars available.</p>
        )}
      </div>
    </>
  );
}

export default FeaturedCars;