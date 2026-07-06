import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaSearch,
} from "react-icons/fa";
import "../styles/searchbar.css";

function SearchBar() {
  const navigate = useNavigate();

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
    pickupLocation: "",
    returnLocation: "",
    pickupDate: "",
    returnDate: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSearch = (e) => {
    e.preventDefault();

    navigate(
      `/cars?pickupLocation=${encodeURIComponent(
        form.pickupLocation
      )}&returnLocation=${encodeURIComponent(
        form.returnLocation
      )}&pickupDate=${form.pickupDate}&returnDate=${form.returnDate}`
    );
  };

  return (
    <form
      className="search-card"
      onSubmit={handleSearch}
    >
      {/* Pickup */}
      <div className="search-field">
        <FaMapMarkerAlt className="icon" />

        <div>
          <label>Pickup Location</label>

          <select
            name="pickupLocation"
            value={form.pickupLocation}
            onChange={handleChange}
            required
          >
            <option value="">
              Select Pickup City
            </option>

            {keralaCities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Return */}
      <div className="search-field">
        <FaMapMarkerAlt className="icon" />

        <div>
          <label>Return Location</label>

          <select
            name="returnLocation"
            value={form.returnLocation}
            onChange={handleChange}
            required
          >
            <option value="">
              Select Return City
            </option>

            {keralaCities.map((city) => (
              <option key={city} value={city}>
                {city}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Pickup Date */}
      <div className="search-field">
        <FaCalendarAlt className="icon" />

        <div>
          <label>Pickup Date</label>

          <input
            type="date"
            name="pickupDate"
            value={form.pickupDate}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      {/* Return Date */}
      <div className="search-field">
        <FaCalendarAlt className="icon" />

        <div>
          <label>Return Date</label>

          <input
            type="date"
            name="returnDate"
            value={form.returnDate}
            onChange={handleChange}
            required
          />
        </div>
      </div>

      <button
        type="submit"
        className="search-btn"
      >
        <FaSearch />
        Search Cars
      </button>
    </form>
  );
}

export default SearchBar;