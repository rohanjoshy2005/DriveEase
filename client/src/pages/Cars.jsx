import { useMemo, useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import CarCard from "../components/CarCard";
import { useCars } from "../context/CarsContext";
import "../styles/cars.css";

function Cars() {
  const { cars, loading, error } = useCars();
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

useEffect(() => {
  const selectedCategory =
    searchParams.get("category");

  if (selectedCategory) {
    setCategory(selectedCategory);
  } else {
    setCategory("All");
  }
}, [searchParams]);

  const [status, setStatus] = useState("All");
  const [sort, setSort] = useState("default");

  const categories = useMemo(() => {
    return [
      "All",
      ...new Set(cars.map((car) => car.category)),
    ];
  }, [cars]);

  const filteredCars = useMemo(() => {
    let filtered = [...cars];

    if (search.trim()) {
      const keyword = search.toLowerCase();

      filtered = filtered.filter((car) =>
        `${car.brand} ${car.model} ${car.category}`
          .toLowerCase()
          .includes(keyword)
      );
    }

    if (category !== "All") {
      filtered = filtered.filter(
        (car) => car.category === category
      );
    }

    if (status !== "All") {
      filtered = filtered.filter(
        (car) =>
          (car.status || "Available") === status
      );
    }

    switch (sort) {
      case "priceLow":
        filtered.sort(
          (a, b) =>
            Number(a.price) - Number(b.price)
        );
        break;

      case "priceHigh":
        filtered.sort(
          (a, b) =>
            Number(b.price) - Number(a.price)
        );
        break;

      case "rating":
        filtered.sort(
          (a, b) =>
            Number(b.rating || 0) -
            Number(a.rating || 0)
        );
        break;

      case "name":
        filtered.sort((a, b) =>
          `${a.brand} ${a.model}`.localeCompare(
            `${b.brand} ${b.model}`
          )
        );
        break;

      default:
        break;
    }

    return filtered;
  }, [cars, search, category, status, sort]);

  return (
    <section className="cars-page">
      <div className="container">
        <div className="cars-heading">
          <h1>Browse Cars</h1>

          <p>
            Choose from our premium collection of rental cars.
          </p>
        </div>

        <div className="cars-filters">
          <input
            type="text"
            placeholder="Search by brand, model or category..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            <option value="All">All</option>
            <option value="Available">
              Available
            </option>
            <option value="Booked">
              Booked
            </option>
            <option value="Maintenance">
              Maintenance
            </option>
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="default">
              Sort By
            </option>

            <option value="priceLow">
              Price: Low to High
            </option>

            <option value="priceHigh">
              Price: High to Low
            </option>

            <option value="rating">
              Highest Rated
            </option>

            <option value="name">
              Name (A-Z)
            </option>
          </select>
        </div>

        {loading ? (
          <div className="no-cars">
            <h2>Loading Cars...</h2>
          </div>
        ) : error ? (
          <div className="no-cars">
            <h2>Error</h2>
            <p>{error}</p>
          </div>
        ) : filteredCars.length === 0 ? (
          <div className="no-cars">
            <h2>No Cars Found</h2>
            <p>Try changing your filters.</p>
          </div>
        ) : (
          <div className="cars-grid">
            {filteredCars.map((car) => (
              <CarCard
                key={car._id}
                car={car}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default Cars;