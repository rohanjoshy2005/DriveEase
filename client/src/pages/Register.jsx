import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/register.css";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState({});

  const [loading, setLoading] = useState(false);

  const validate = (name, value) => {
    switch (name) {
      case "name":
        if (!value.trim())
          return "Name is required.";

        if (!/^[A-Za-z ]+$/.test(value))
          return "Name can contain only letters and spaces.";

        return "";

      case "email":
        if (!value.trim())
          return "Email is required.";

        if (!/^\S+@\S+\.\S+$/.test(value))
          return "Enter a valid email address.";

        return "";

      case "phone":
        if (!/^[0-9]{10}$/.test(value))
          return "Phone number must contain exactly 10 digits.";

        return "";

      case "password":
        if (value.length < 6)
          return "Password must be at least 6 characters.";

        return "";

      case "confirmPassword":
        if (value !== form.password)
          return "Passwords do not match.";

        return "";

      default:
        return "";
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: validate(name, value),
    }));

    if (name === "password") {
      setErrors((prev) => ({
        ...prev,
        confirmPassword:
          form.confirmPassword &&
          form.confirmPassword !== value
            ? "Passwords do not match."
            : "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newErrors = {
      name: validate("name", form.name),
      email: validate("email", form.email),
      phone: validate("phone", form.phone),
      password: validate("password", form.password),
      confirmPassword: validate(
        "confirmPassword",
        form.confirmPassword
      ),
    };

    setErrors(newErrors);

    if (Object.values(newErrors).some((x) => x !== "")) {
      return;
    }

    try {
      setLoading(true);

      await register({
        name: form.name.trim(),
        email: form.email.trim(),
        phone: form.phone,
        password: form.password,
      });

      alert("Registration Successful!");

      navigate("/");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Registration failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="register-page">
      <div className="register-card">

        <h1>Create Account</h1>

        <p>
          Register to start booking cars with DriveEase.
        </p>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={form.name}
            onChange={handleChange}
            className={errors.name ? "input-error" : ""}
          />

          {errors.name && (
            <small className="error-text">
              {errors.name}
            </small>
          )}

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={form.email}
            onChange={handleChange}
            className={errors.email ? "input-error" : ""}
          />

          {errors.email && (
            <small className="error-text">
              {errors.email}
            </small>
          )}

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={handleChange}
            className={errors.phone ? "input-error" : ""}
          />

          {errors.phone && (
            <small className="error-text">
              {errors.phone}
            </small>
          )}

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className={errors.password ? "input-error" : ""}
          />

          {errors.password && (
            <small className="error-text">
              {errors.password}
            </small>
          )}

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={handleChange}
            className={
              errors.confirmPassword
                ? "input-error"
                : ""
            }
          />

          {errors.confirmPassword && (
            <small className="error-text">
              {errors.confirmPassword}
            </small>
          )}

          <button
            type="submit"
            disabled={
              loading ||
              Object.values(errors).some(
                (x) => x !== ""
              )
            }
          >
            {loading
              ? "Creating Account..."
              : "Create Account"}
          </button>

        </form>

        <div className="register-footer">
          Already have an account?{" "}
          <Link to="/login">
            Login
          </Link>
        </div>

      </div>
    </section>
  );
}

export default Register;