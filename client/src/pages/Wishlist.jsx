import { Link } from "react-router-dom";
import "../styles/wishlist.css";

function Wishlist() {
  const wishlist = [
    {
      id: 1,
      brand: "BMW",
      model: "X5",
      category: "Luxury",
      price: 9500,
      rating: 5.0,
      image:
        "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=900",
    },
    {
      id: 2,
      brand: "Toyota",
      model: "Fortuner",
      category: "SUV",
      price: 4500,
      rating: 4.9,
      image:
        "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=900",
    },
    {
      id: 3,
      brand: "Mahindra",
      model: "Thar",
      category: "Jeep",
      price: 3800,
      rating: 4.8,
      image:
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d?w=900",
    },
  ];

  return (
    <section className="wishlist-page">
      <div className="container">

        <div className="wishlist-header">
          <h1>My Wishlist</h1>
          <p>Your saved favourite cars.</p>
        </div>

        <div className="wishlist-grid">
          {wishlist.map((car) => (
            <div className="wishlist-card" key={car.id}>
              <img
                src={car.image}
                alt={`${car.brand} ${car.model}`}
              />

              <div className="wishlist-content">
                <h2>
                  {car.brand} {car.model}
                </h2>

                <p>{car.category}</p>

                <div className="wishlist-rating">
                  ⭐ {car.rating}
                </div>

                <h3>
                  ₹{car.price.toLocaleString()}
                  <span>/day</span>
                </h3>

                <div className="wishlist-buttons">
                  <Link
                    to={`/cars/${car.id}`}
                    className="view-btn"
                  >
                    View Details
                  </Link>

                  <button className="remove-btn">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Wishlist;