import { useEffect, useMemo, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCars } from "../context/CarsContext";
import CarCard from "../components/CarCard";
import "../styles/cardetails.css";

function CarDetails() {
  const { id } = useParams();

  const { cars, fetchCar, loading } = useCars();

  const [car, setCar] = useState(null);
  const [pageLoading, setPageLoading] = useState(true);

  useEffect(() => {
    const loadCar = async () => {
      try {
        const existingCar = cars.find(
          (item) => item._id === id
        );

        if (existingCar) {
          setCar(existingCar);
          setPageLoading(false);
          return;
        }

        const data = await fetchCar(id);
        setCar(data);
      } catch (error) {
        console.error(error);
        setCar(null);
      } finally {
        setPageLoading(false);
      }
    };

    loadCar();
  }, [id, cars, fetchCar]);

  const relatedCars = useMemo(() => {
    if (!car) return [];

    return cars
      .filter(
        (item) =>
          item.category === car.category &&
          item._id !== car._id
      )
      .slice(0, 3);
  }, [cars, car]);

  if (loading || pageLoading) {
    return (
      <section className="car-details-page">
        <div className="container">
          <div className="car-not-found">
            <h2>Loading...</h2>
          </div>
        </div>
      </section>
    );
  }

  if (!car) {
    return (
      <section className="car-details-page">
        <div className="container">
          <div className="car-not-found">
            <h2>Car Not Found</h2>

            <p>
              The requested car does not exist.
            </p>

            <Link
              to="/cars"
              className="back-btn"
            >
              ← Back to Cars
            </Link>
          </div>
        </div>
      </section>
    );
  }

  const image =
    Array.isArray(car.images) &&
    car.images.length > 0
      ? car.images[0]
      : car.image;

  const status = car.status || "Available";

  return (
    <section className="car-details-page">
      <div className="container">
        <div className="car-details-grid">
          <div className="car-image-section">
            <img
              src={image}
              alt={`${car.brand} ${car.model}`}
            />
          </div>

          <div className="car-info-section">
            <span
              className={`status-badge ${status
                .toLowerCase()
                .replace(/\s+/g, "-")}`}
            >
              {status}
            </span>

            <h1>
              {car.brand} {car.model}
            </h1>

            <p className="category">
              {car.category}
            </p>

            <div className="rating">
              ⭐ {car.rating || 0} / 5
            </div>

            <div className="specifications">
              <div className="spec-card">
                <h4>Fuel</h4>
                <p>{car.fuel}</p>
              </div>

              <div className="spec-card">
                <h4>Transmission</h4>
                <p>{car.transmission}</p>
              </div>

              <div className="spec-card">
                <h4>Seats</h4>
                <p>{car.seats}</p>
              </div>

              <div className="spec-card">
                <h4>Category</h4>
                <p>{car.category}</p>
              </div>
            </div>

            <div className="price-box">
              <h2>
                ₹{Number(car.price).toLocaleString()}
                <span>/day</span>
              </h2>
            </div>

            <div className="details-buttons">
              <Link
                to={`/booking/${car._id}`}
                className={`book-btn ${
                  status !== "Available"
                    ? "disabled"
                    : ""
                }`}
              >
                {status === "Available"
                  ? "Book Now"
                  : status}
              </Link>

              <Link
                to="/cars"
                className="secondary-btn"
              >
                Back to Cars
              </Link>
            </div>
          </div>
        </div>

        <div className="description-box">
          <h2>About this Car</h2>

          <p>
            {car.description ||
              `Experience a premium driving experience with the ${car.brand} ${car.model}. This vehicle offers excellent comfort, performance, fuel efficiency and safety, making it suitable for family trips, business travel and weekend adventures.`}
          </p>
        </div>

        {relatedCars.length > 0 && (
          <>
            <div className="related-title">
              <h2>Related Cars</h2>
            </div>

            <div className="cars-grid">
              {relatedCars.map((item) => (
                <CarCard
                  key={item._id}
                  car={item}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
}

export default CarDetails;