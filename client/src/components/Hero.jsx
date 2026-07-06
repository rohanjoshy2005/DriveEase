import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="hero">

      <div className="container hero-content">

        <div className="hero-left">

          <span className="hero-badge">
            Premium Car Rental Platform
          </span>

          <h1>
            Rent Your Dream Car
            <br />
            Anytime, Anywhere
          </h1>

          <p>
            Choose from SUVs, Sedans, Jeeps, Luxury Cars,
            Sports Cars and more. Simple booking,
            premium experience.
          </p>

          <div className="hero-buttons">

            <Link to="/cars" className="btn">
              Browse Cars
            </Link>

            <Link to="/register" className="hero-outline">
              Get Started
            </Link>

          </div>

        </div>

        <div className="hero-right">

          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200"
            alt="Luxury Car"
          />

        </div>

      </div>
    </section>
  );
}

export default Hero;