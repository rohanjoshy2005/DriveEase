import { useLocation, useNavigate } from "react-router-dom";
import { useMemo, useState } from "react";
import "../styles/checkout.css";

function Checkout() {
  const navigate = useNavigate();
  const { state } = useLocation();

  if (!state || !state.car) {
    navigate("/cars");
    return null;
  }

  const { car, pickupDate, returnDate } = state;

  const keralaCities = [
    "Thiruvananthapuram",
    "Kollam",
    "Pathanamthitta",
    "Alappuzha",
    "Kottayam",
    "Idukki",
    "Ernakulam",
    "Thrissur",
    "Palakkad",
    "Malappuram",
    "Kozhikode",
    "Wayanad",
    "Kannur",
    "Kasaragod",
  ];

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    pickupLocation: "",
    returnLocation: "",
    specialRequest: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const booking = useMemo(() => {
    const start = new Date(pickupDate);
    const end = new Date(returnDate);

    const days = Math.max(
      1,
      Math.ceil((end - start) / (1000 * 60 * 60 * 24))
    );

    const price = car.price || car.pricePerDay;

    const rental = days * price;
    const insurance = 999;
    const security = 5000;
    const gst = Math.round(rental * 0.18);

    const total =
      rental +
      insurance +
      security +
      gst;

    return {
      days,
      rental,
      insurance,
      security,
      gst,
      total,
    };
  }, [car, pickupDate, returnDate]);

  const proceedPayment = () => {
    if (
      !form.fullName ||
      !form.email ||
      !form.phone ||
      !form.pickupLocation ||
      !form.returnLocation
    ) {
      alert("Please fill all fields.");
      return;
    }

    navigate("/payment", {
      state: {
        car,
        pickupDate,
        returnDate,
        customer: form,
        booking,
      },
    });
  };

  const image =
    Array.isArray(car.images) &&
    car.images.length > 0
      ? car.images[0]
      : car.image;

  return (
    <section className="checkout-page">
      <div className="container">

        <h1>Checkout</h1>

        <div className="checkout-grid">

          <div className="customer-card">

            <h2>Customer Details</h2>

            <input
              type="text"
              name="fullName"
              placeholder="Full Name"
              value={form.fullName}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
            />

            <input
              type="text"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
            />

            <select
              name="pickupLocation"
              value={form.pickupLocation}
              onChange={handleChange}
            >
              <option value="">
                Select Pickup City
              </option>

              {keralaCities.map((city) => (
                <option
                  key={city}
                  value={city}
                >
                  {city}
                </option>
              ))}
            </select>

            <select
              name="returnLocation"
              value={form.returnLocation}
              onChange={handleChange}
            >
              <option value="">
                Select Return City
              </option>

              {keralaCities.map((city) => (
                <option
                  key={city}
                  value={city}
                >
                  {city}
                </option>
              ))}
            </select>

            <textarea
              rows="4"
              name="specialRequest"
              placeholder="Special Request"
              value={form.specialRequest}
              onChange={handleChange}
            />

          </div>

          <div className="summary-card">

            <img
              src={image}
              alt={car.model}
            />

            <h2>
              {car.brand} {car.model}
            </h2>

            <p>
              Pickup :
              <strong> {pickupDate}</strong>
            </p>

            <p>
              Return :
              <strong> {returnDate}</strong>
            </p>

            <p>
              Duration :
              <strong>
                {" "}
                {booking.days} Day
                {booking.days > 1 ? "s" : ""}
              </strong>
            </p>

            <hr />

            <div className="summary-row">
              <span>Rental Charges</span>
              <span>
                ₹{booking.rental.toLocaleString()}
              </span>
            </div>

            <div className="summary-row">
              <span>Insurance</span>
              <span>
                ₹{booking.insurance.toLocaleString()}
              </span>
            </div>

            <div className="summary-row">
              <span>Security Deposit</span>
              <span>
                ₹{booking.security.toLocaleString()}
              </span>
            </div>

            <div className="summary-row">
              <span>GST (18%)</span>
              <span>
                ₹{booking.gst.toLocaleString()}
              </span>
            </div>

            <hr />

            <div className="summary-total">
              <span>Total</span>

              <span>
                ₹{booking.total.toLocaleString()}
              </span>
            </div>

            <button
              className="payment-btn"
              onClick={proceedPayment}
            >
              Proceed to Payment
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Checkout;