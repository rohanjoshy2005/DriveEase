import { Routes, Route, Navigate } from "react-router-dom";

import MainLayout from "./layouts/MainLayout";
import ScrollToTop from "./components/ScrollToTop";
import AdminLayout from "./layouts/AdminLayout";
// Customer Protected Route
import CustomerProtectedRoute from "./components/CustomerProtectedRoute";
import Analytics from "./pages/admin/Analytics";
// Admin Protected Route
import AdminProtectedRoute from "./components/AdminProtectedRoute";

// Customer Pages
import Home from "./pages/Home";
import Cars from "./pages/Cars";
import CarDetails from "./pages/CarDetails";
import Booking from "./pages/Booking";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import MyBookings from "./pages/MyBookings";
import Wishlist from "./pages/Wishlist";
import About from "./pages/About";
import Contact from "./pages/Contact";
import FAQ from "./pages/FAQ";
import Checkout from "./pages/Checkout";
import Payment from "./pages/Payment";
import BookingSuccess from "./pages/BookingSuccess";

// Admin Pages
import AdminLogin from "./pages/admin/AdminLogin";
import Dashboard from "./pages/admin/Dashboard";
import CarsAdmin from "./pages/admin/CarsAdmin";
import UsersAdmin from "./pages/admin/UsersAdmin";
import BookingsAdmin from "./pages/admin/BookingsAdmin";
import LicenseAdmin from "./pages/admin/LicenseAdmin";

function App() {
  return (
    <>
      <ScrollToTop />

      <Routes>
        {/* ================= Customer Website ================= */}
        <Route path="/" element={<MainLayout />}>
          {/* Public Routes */}
          <Route index element={<Home />} />
          <Route path="cars" element={<Cars />} />
          <Route path="cars/:id" element={<CarDetails />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="faq" element={<FAQ />} />

          {/* Protected Customer Routes */}
          <Route element={<CustomerProtectedRoute />}>
            <Route path="booking/:id" element={<Booking />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="payment" element={<Payment />} />
            <Route
              path="booking-success"
              element={<BookingSuccess />}
            />
            <Route path="profile" element={<Profile />} />
            <Route
              path="my-bookings"
              element={<MyBookings />}
            />
            <Route path="wishlist" element={<Wishlist />} />
          </Route>
        </Route>

        {/* ================= Admin Login ================= */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

{/* ================= Protected Admin ================= */}
<Route element={<AdminProtectedRoute />}>
  <Route element={<AdminLayout />}>
    <Route
      path="/admin/dashboard"
      element={<Dashboard />}
    />
    <Route
  path="/admin/analytics"
  element={<Analytics />}
/>
    <Route
      path="/admin/cars"
      element={<CarsAdmin />}
    />

    <Route
      path="/admin/users"
      element={<UsersAdmin />}
    />

    <Route
      path="/admin/bookings"
      element={<BookingsAdmin />}
    />

    <Route
      path="/admin/licenses"
      element={<LicenseAdmin />}
    />
  </Route>
</Route>

        {/* ================= 404 ================= */}
        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Routes>
    </>
  );
}

export default App;