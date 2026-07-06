import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import FeaturedCars from "../components/FeaturedCars";
import Categories from "../components/Categories";
import WhyChooseUs from "../components/WhyChooseUs";
import Stats from "../components/Stats";
import Testimonials from "../components/Testimonials";

import "../styles/home.css";

function Home() {
  return (
    <>
      <Hero />

      <section className="search-section">
        <div className="container">
          <SearchBar />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Categories />
        </div>
      </section>

      <section className="section featured-bg">
        <div className="container">
          <FeaturedCars />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <WhyChooseUs />
        </div>
      </section>

      <section className="stats-section">
        <div className="container">
          <Stats />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <Testimonials />
        </div>
      </section>
    </>
  );
}

export default Home;