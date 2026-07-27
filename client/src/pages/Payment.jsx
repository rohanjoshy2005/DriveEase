import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import { useCars } from "../context/CarsContext";
import { createBooking } from "../services/api";
import "../styles/payment.css";



function Payment() {
  const navigate = useNavigate();
  const { fetchCars } = useCars();
  const { state } = useLocation();

  if (!state) {
    navigate("/cars");
    return null;
  }

  const {
    car,
    customer,
    booking,
    pickupDate,
    returnDate,
  } = state;

  const [method, setMethod] = useState("UPI");

  const [card, setCard] = useState({
    cardNumber: "",
    holder: "",
    expiry: "",
    cvv: "",
    upi: "",
  });

  const handleChange = (e) => {
    setCard((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

const [loading, setLoading] = useState(false);

const confirmBooking = async () => {
  try {
    setLoading(true);

   await createBooking({
  carId: car._id || car.id,
  pickupLocation: customer.pickupLocation,
  dropoffLocation: customer.returnLocation,
  pickupDate,
  returnDate,
  paymentMethod:
    method === "Credit Card" ||
    method === "Debit Card"
      ? "Card"
      : method === "Cash on Pickup"
      ? "Cash"
      : method,
  driverRequired: false,
  specialRequest:
    customer.specialRequest || "",
});
await fetchCars();

// Refresh cars immediately
await fetchCars();

navigate("/booking-success", {
      state: {
        car,
        customer,
        booking,
        pickupDate,
        returnDate,
        paymentMethod: method,
      },
    });

  } catch (err) {
    console.error(err);

    alert(
      err.response?.data?.message ||
      "Booking failed."
    );
  } finally {
    setLoading(false);
  }
};

  const image =
    Array.isArray(car.images) &&
    car.images.length > 0
      ? car.images[0]
      : car.image;

  return (
    <section className="payment-page">

      <div className="container">

        <h1>Payment</h1>

        <div className="payment-grid">

          <div className="payment-card">

            <h2>Select Payment Method</h2>

            <label className="payment-option">
              <input
                type="radio"
                checked={method === "Credit Card"}
                onChange={() =>
                  setMethod("Credit Card")
                }
              />
              Credit Card
            </label>

            <label className="payment-option">
              <input
                type="radio"
                checked={method === "Debit Card"}
                onChange={() =>
                  setMethod("Debit Card")
                }
              />
              Debit Card
            </label>

            <label className="payment-option">
              <input
                type="radio"
                checked={method === "UPI"}
                onChange={() =>
                  setMethod("UPI")
                }
              />
              UPI
            </label>

            <label className="payment-option">
              <input
                type="radio"
                checked={method === "Net Banking"}
                onChange={() =>
                  setMethod("Net Banking")
                }
              />
              Net Banking
            </label>

            <label className="payment-option">
              <input
                type="radio"
                checked={method === "Cash on Pickup"}
                onChange={() =>
                  setMethod("Cash on Pickup")
                }
              />
              Cash on Pickup
            </label>
                        {(method === "Credit Card" ||
              method === "Debit Card") && (
              <>
                <input
                  type="text"
                  name="cardNumber"
                  placeholder="Card Number"
                  value={card.cardNumber}
                  onChange={handleChange}
                />

                <input
                  type="text"
                  name="holder"
                  placeholder="Card Holder Name"
                  value={card.holder}
                  onChange={handleChange}
                />

                <div className="card-row">
                  <input
                    type="text"
                    name="expiry"
                    placeholder="MM/YY"
                    value={card.expiry}
                    onChange={handleChange}
                  />

                  <input
                    type="password"
                    name="cvv"
                    placeholder="CVV"
                    value={card.cvv}
                    onChange={handleChange}
                  />
                </div>
              </>
            )}

            {method === "UPI" && (
              <input
                type="text"
                name="upi"
                placeholder="Enter UPI ID"
                value={card.upi}
                onChange={handleChange}
              />
            )}

            {method === "Cash on Pickup" && (
              <div className="cash-info">
                <p>
                  You will pay when collecting the vehicle.
                </p>
              </div>
            )}

            <button
  className="confirm-btn"
  onClick={confirmBooking}
  disabled={loading}
>
  {loading
    ? "Creating Booking..."
    : "Confirm Booking"}
</button>

          </div>

          <div className="summary-card">

            <img
              src={image}
              alt={`${car.brand} ${car.model}`}
            />

            <h2>
              {car.brand} {car.model}
            </h2>

            <p>
              Pickup: <strong>{pickupDate}</strong>
            </p>

            <p>
              Return: <strong>{returnDate}</strong>
            </p>

            <hr />

            <div className="summary-row">
              <span>Total Days</span>
              <span>{booking.days}</span>
            </div>

            <div className="summary-row">
              <span>Total Amount</span>
              <span>
                ₹{booking.total.toLocaleString()}
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Payment;