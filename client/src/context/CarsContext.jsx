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
} from "../services/api";

import AdminAPI from "../services/adminApi";

const CarsContext = createContext();

export function CarsProvider({ children }) {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // ===============================
  // Fetch All Cars
  // ===============================
  const fetchCars = useCallback(async () => {
    try {
      setLoading(true);

      const res = await getCars();

      setCars(Array.isArray(res.data.cars) ? res.data.cars : []);
      setError("");
    } catch (e) {
      setError(
        e.response?.data?.message || "Failed to load cars."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  // ===============================
  // Load Cars Once
  // ===============================
  useEffect(() => {
    fetchCars();
  }, [fetchCars]);

  // ===============================
  // Get Single Car
  // ===============================
  const fetchCar = async (id) => {
    const res = await getCarById(id);
    return res.data.car;
  };

  // ===============================
  // Build FormData
  // ===============================
  const buildFormData = (car) => {
    const fd = new FormData();

    fd.append("name", car.name || `${car.brand} ${car.model}`);
    fd.append("brand", car.brand || "");
    fd.append("model", car.model || "");
    fd.append(
      "registrationNumber",
      car.registrationNumber || ""
    );
    fd.append("category", car.category || "");
    fd.append("description", car.description || "");
    fd.append("pricePerDay", car.price || car.pricePerDay || 0);
    fd.append("fuelType", car.fuel || car.fuelType || "");
    fd.append(
      "transmission",
      car.transmission || ""
    );
    fd.append("seats", car.seats || 0);
    fd.append(
      "available",
      car.status === "Available" || car.available
    );
    fd.append("featured", car.featured || false);

    if (Array.isArray(car.images)) {
      car.images.forEach((img) => {
        if (img?.file instanceof File) {
          fd.append("images", img.file);
        }
      });
    }

    return fd;
  };

  // ===============================
  // Create Car
  // ===============================
  const createCar = async (car) => {
    const res = await AdminAPI.post(
      "/cars",
      buildFormData(car),
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    await fetchCars();

    return res.data.car;
  };

  // ===============================
  // Update Car
  // ===============================
  const editCar = async (id, car) => {
    const res = await AdminAPI.put(
      `/cars/${id}`,
      buildFormData(car),
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    await fetchCars();

    return res.data.car;
  };

  // ===============================
  // Delete Car
  // ===============================
  const removeCar = async (id) => {
    await AdminAPI.delete(`/cars/${id}`);

    await fetchCars();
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