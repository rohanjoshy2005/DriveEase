import "../styles/about.css";

function About() {
  return (
    <section className="about-page">
      <div className="container">

        <div className="about-hero">
          <h1>About DriveEase</h1>
          <p>
            DriveEase is a modern car rental platform built to make renting a
            vehicle simple, fast, and reliable. Whether you need a compact car
            for city travel, a luxury vehicle for business, or an SUV for a
            family trip, DriveEase offers a premium experience from booking to
            return.
          </p>
        </div>

        <div className="about-grid">

          <div className="about-card">
            <h2>Our Mission</h2>
            <p>
              Our mission is to provide customers with safe, affordable, and
              high-quality vehicles while delivering exceptional customer
              service and a seamless online booking experience.
            </p>
          </div>

          <div className="about-card">
            <h2>Our Vision</h2>
            <p>
              We aim to become one of India's most trusted car rental
              platforms by combining technology, convenience, and customer
              satisfaction.
            </p>
          </div>

          <div className="about-card">
            <h2>Why DriveEase?</h2>

            <ul>
              <li>✔ Premium fleet of well-maintained vehicles</li>
              <li>✔ Affordable and transparent pricing</li>
              <li>✔ Easy online booking process</li>
              <li>✔ Secure payments</li>
              <li>✔ 24×7 customer support</li>
              <li>✔ Trusted by thousands of customers</li>
            </ul>
          </div>

          <div className="about-card">
            <h2>Our Fleet</h2>
            <p>
              Our collection includes hatchbacks, sedans, SUVs, luxury cars,
              jeeps, electric vehicles, and premium sports cars suitable for
              every occasion and budget.
            </p>
          </div>

        </div>

        <div className="about-bottom">
          <h2>Experience the Difference</h2>

          <p>
            At DriveEase, we believe every journey should be comfortable,
            affordable, and memorable. Our dedicated team works continuously to
            ensure every customer enjoys a smooth rental experience from start
            to finish.
          </p>
        </div>

      </div>
    </section>
  );
}

export default About;