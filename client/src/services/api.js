import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// =========================================
// Attach JWT Automatically
// =========================================

API.interceptors.request.use(
  (config) => {
    // Always prefer admin token if it exists
    const adminToken = localStorage.getItem("adminToken");
    const userToken = localStorage.getItem("token");

    const token = adminToken || userToken;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// =========================================
// Normalize Backend Car Object
// =========================================

const BASE_URL = "http://localhost:5000";

const normalizeCar = (car) => {
  if (!car) return car;

  return {
    ...car,

    id: car._id,

    name: car.name || `${car.brand} ${car.model}`,

    price: car.pricePerDay,

    fuel: car.fuelType,

    status: car.available ? "Available" : "Booked",

    image:
      car.images && car.images.length > 0
        ? `${BASE_URL}${car.images[0]}`
        : "",

    images:
      car.images?.map((img) => `${BASE_URL}${img}`) || [],
  };
};

// =========================================
// Authentication
// =========================================

export const registerUser = (data) =>
  API.post("/auth/register", data);

export const loginUser = (data) =>
  API.post("/auth/login", data);

export const adminLogin = (data) =>
  API.post("/auth/admin/login", data);

export const getProfile = () =>
  API.get("/auth/me");

export const updateProfile = (data) =>
  API.put("/auth/profile", data);

// =========================================
// Cars
// =========================================

export const getCars = async () => {
  const res = await API.get("/cars");

  if (Array.isArray(res.data.cars)) {
    res.data.cars = res.data.cars.map(normalizeCar);
  }

  return res;
};

export const getFeaturedCars = async () => {
  const res = await API.get("/cars/featured");

  if (Array.isArray(res.data.cars)) {
    res.data.cars = res.data.cars.map(normalizeCar);
  }

  return res;
};

export const getCarById = async (id) => {
  const res = await API.get(`/cars/${id}`);

  if (res.data.car) {
    res.data.car = normalizeCar(res.data.car);
  }

  return res;
};

export const addCar = async (formData) => {
  const res = await API.post("/cars", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  if (res.data.car) {
    res.data.car = normalizeCar(res.data.car);
  }

  return res;
};

export const updateCar = async (id, formData) => {
  const res = await API.put(`/cars/${id}`, formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  if (res.data.car) {
    res.data.car = normalizeCar(res.data.car);
  }

  return res;
};

export const deleteCar = (id) =>
  API.delete(`/cars/${id}`);

// =========================================
// Bookings
// =========================================

// Create Booking
export const createBooking = (data) =>
  API.post("/bookings", data);

// Logged-in User Bookings
export const getMyBookings = () =>
  API.get("/bookings/my");

// Cancel Booking
// Cancel Booking (Delete Booking)
export const cancelBooking = (id) =>
  API.delete(`/bookings/${id}`);

// ================================
// Admin Bookings
// ================================

// Get All Bookings
export const getAllBookings = () =>
  API.get("/bookings");

// Update Booking Status
export const updateBookingStatus = (
  id,
  data
) =>
  API.put(`/bookings/${id}/status`, data);


  // =========================================
// Users (Admin)
// =========================================

// Get All Users
export const getUsers = () =>
  API.get("/users");

// Delete User
export const deleteUser = (id) =>
  API.delete(`/users/${id}`);

// Block / Unblock User
export const updateUserStatus = (
  id,
  isBlocked
) =>
  API.put(`/users/${id}/status`, {
    isBlocked,
  });
// =========================================
// Wishlist
// =========================================

export const getWishlist = () =>
  API.get("/wishlist");

export const addToWishlist = (carId) =>
  API.post("/wishlist", { carId });

export const removeFromWishlist = (carId) =>
  API.delete(`/wishlist/${carId}`);

// =========================================
// Reviews
// =========================================

export const getReviews = (carId) =>
  API.get(`/reviews/${carId}`);

export const addReview = (carId, data) =>
  API.post(`/reviews/${carId}`, data);

// =========================================
// License
// =========================================

export const uploadLicense = (formData) =>
  API.post("/licenses/upload", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

// =========================================
// Dashboard
// =========================================

export const getDashboardStats = () =>
  API.get("/dashboard");

export const getAnalytics = () =>
  API.get("/analytics");

export default API;