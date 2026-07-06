import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  getCars,
  getCarById,
  addCar,
  updateCar,
  deleteCar,
} from "../services/api";

const CarsContext = createContext();

export function CarsProvider({ children }) {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchCars = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getCars();
      setCars(Array.isArray(res.data.cars) ? res.data.cars : []);
setError("");
    } catch (e) {
      setError(e.response?.data?.message || "Failed to load cars.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCars();
  }, [fetchCars]);

  const fetchCar = async (id) => {
    const res = await getCarById(id);
    return res.data.car;
  };

  const buildFormData = (car) => {
    const fd = new FormData();

    fd.append("name", car.name || `${car.brand} ${car.model}`);
    fd.append("brand", car.brand);
    fd.append("model", car.model);
    fd.append("registrationNumber", car.registrationNumber);
    fd.append("category", car.category);
    fd.append("description", car.description || "");
    fd.append("pricePerDay", car.price);
    fd.append("fuelType", car.fuel);
    fd.append("transmission", car.transmission);
    fd.append("seats", car.seats);
    fd.append("available", car.status === "Available");
    fd.append("featured", car.featured || false);

    if (Array.isArray(car.images)) {
      car.images.forEach((img) => {
        if (img.file instanceof File) {
          fd.append("images", img.file);
        }
      });
    }

    return fd;
  };

  const createCar = async (car) => {
    const res = await addCar(buildFormData(car));
    setCars((prev) => [res.data.car, ...prev]);
    return res.data.car;
  };

  const editCar = async (id, car) => {
    const res = await updateCar(id, buildFormData(car));
    setCars((prev) =>
      prev.map((c) => (c._id === id ? res.data.car : c))
    );
    return res.data.car;
  };

  const removeCar = async (id) => {
    await deleteCar(id);
    setCars((prev) => prev.filter((c) => c._id !== id));
  };

  return (
    <CarsContext.Provider
      value={{
        cars,
        loading,
        error,
        fetchCars,
        fetchCar,
        createCar,
        editCar,
        removeCar,
      }}
    >
      {children}
    </CarsContext.Provider>
  );
}

export const useCars = () => useContext(CarsContext);

export default CarsContext;
