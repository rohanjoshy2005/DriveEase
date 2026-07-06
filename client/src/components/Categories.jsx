import { Link } from "react-router-dom";
import { useMemo } from "react";
import { useCars } from "../context/CarsContext";

import {
  FaCar,
  FaTruckPickup,
  FaBolt,
  FaGem,
} from "react-icons/fa";

import { MdDirectionsCar } from "react-icons/md";
import { GiJeep, GiRaceCar } from "react-icons/gi";

import "../styles/categories.css";

function Categories() {
  const { cars } = useCars();

  const categories = useMemo(() => {
    const icons = {
      SUV: {
        icon: <FaTruckPickup />,
        color: "#2563eb",
      },
      Jeep: {
        icon: <GiJeep />,
        color: "#16a34a",
      },
      Sedan: {
        icon: <MdDirectionsCar />,
        color: "#f59e0b",
      },
      Luxury: {
        icon: <FaGem />,
        color: "#9333ea",
      },
      Sports: {
        icon: <GiRaceCar />,
        color: "#dc2626",
      },
      Electric: {
        icon: <FaBolt />,
        color: "#0ea5e9",
      },
      Hatchback: {
        icon: <FaCar />,
        color: "#14b8a6",
      },
      Convertible: {
        icon: <GiRaceCar />,
        color: "#ec4899",
      },
    };

    const counts = {};

    cars.forEach((car) => {
      if (!car.category) return;

      counts[car.category] =
        (counts[car.category] || 0) + 1;
    });

    return Object.keys(icons).map((name, index) => ({
      id: index + 1,
      name,
      icon: icons[name].icon,
      color: icons[name].color,
      count: counts[name] || 0,
    }));
  }, [cars]);

  return (
    <>
      <div className="section-heading">
        <h2 className="section-title">
          Browse by Category
        </h2>

        <p className="section-subtitle">
          Find the perfect vehicle for every journey.
        </p>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <Link
            key={category.id}
            to={`/cars?category=${category.name}`}
            className="category-card"
          >
            <div
              className="category-icon"
              style={{
                background: category.color,
              }}
            >
              {category.icon}
            </div>

            <h3>{category.name}</h3>

            <p>
              {category.count}{" "}
              {category.count === 1
                ? "Car"
                : "Cars"}
            </p>
          </Link>
        ))}
      </div>
    </>
  );
}

export default Categories;