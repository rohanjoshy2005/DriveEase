import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useCars } from "../context/CarsContext";
import "../styles/booking.css";

function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { fetchCar } = useCars();

  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);

  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");

  useEffect(() => {
    const loadCar = async () => {
      try {
        const data = await fetchCar(id);
        setCar(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadCar();
  }, [id]);

  const booking = useMemo(() => {
    if (!car || !pickupDate || !returnDate)
      return null;

    const start = new Date(pickupDate);
    const end = new Date(returnDate);

    const days = Math.max(
      1,
      Math.ceil(
        (end - start) /
          (1000 * 60 * 60 * 24)
      )
    );

    const price =
      car.price || car.pricePerDay;

    return {
      days,
      total: days * price,
    };
  }, [car, pickupDate, returnDate]);

  if (loading) {
    return (
      <section className="booking-page">
        <div className="container">
          <h2>Loading...</h2>
        </div>
      </section>
    );
  }

  if (!car) {
    return (
      <section className="booking-page">
        <div className="container">
          <h2>Car Not Found</h2>
        </div>
      </section>
    );
  }

  const image =
    Array.isArray(car.images) &&
    car.images.length > 0
      ? car.images[0]
      : car.image;

  const price =
    car.price || car.pricePerDay;

  const continueCheckout = () => {
    if (!pickupDate || !returnDate) {
      alert("Please select dates.");
      return;
    }

    navigate("/checkout", {
      state: {
        car,
        pickupDate,
        returnDate,
        booking,
      },
    });
  };

  return (
    <section className="booking-page">

      <div className="container">

        <h1>Book Your Car</h1>

        <div className="booking-card">

          <img
            src={image}
            alt={car.model}
          />

          <div className="booking-details">

            <h2>
              {car.brand} {car.model}
            </h2>

            <p>
              ₹{price.toLocaleString()}
              /day
            </p>

            <label>
              Pickup Date
            </label>

            <input
              type="date"
              value={pickupDate}
              onChange={(e) =>
                setPickupDate(e.target.value)
              }
            />

            <label>
              Return Date
            </label>

            <input
              type="date"
              value={returnDate}
              onChange={(e) =>
                setReturnDate(e.target.value)
              }
            />
                        {booking && (
              <div className="booking-summary">

                <h3>Booking Summary</h3>

                <div className="summary-row">
                  <span>Total Days</span>
                  <strong>{booking.days}</strong>
                </div>

                <div className="summary-row">
                  <span>Price Per Day</span>
                  <strong>
                    ₹{price.toLocaleString()}
                  </strong>
                </div>

                <div className="summary-row total">
                  <span>Total Amount</span>
                  <strong>
                    ₹{booking.total.toLocaleString()}
                  </strong>
                </div>

              </div>
            )}

            <button
              className="continue-btn"
              disabled={!booking}
              onClick={continueCheckout}
            >
              Continue to Checkout
            </button>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Booking;