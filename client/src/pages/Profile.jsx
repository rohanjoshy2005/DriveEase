import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getProfile, updateProfile } from "../services/api";
import "../styles/profile.css";

function Profile() {
  const { setUser: setAuthUser } = useAuth();
  const [user, setUser] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    drivingLicenseNumber: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await getProfile();
        const u = res.data.user;

        setUser({
          name: u.name || "",
          email: u.email || "",
          phone: u.phone || "",
          address: u.address || "",
          drivingLicenseNumber: u.drivingLicenseNumber || "",
        });
      } catch (err) {
        alert(err.response?.data?.message || "Failed to load profile.");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleChange = (e) => {
    setUser((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  try {
    setSaving(true);

    const res = await updateProfile(user);

    // Update the local form state
    setUser({
      name: res.data.user.name || "",
      email: res.data.user.email || "",
      phone: res.data.user.phone || "",
      address: res.data.user.address || "",
      drivingLicenseNumber:
        res.data.user.drivingLicenseNumber || "",
    });

    // Update AuthContext
    setAuthUser(res.data.user);

    // Keep localStorage in sync
    localStorage.setItem(
      "user",
      JSON.stringify(res.data.user)
    );

    alert("Profile updated successfully.");
  } catch (err) {
    alert(err.response?.data?.message || "Update failed.");
  } finally {
    setSaving(false);
  }
};

  if (loading) {
    return (
      <section className="profile-page">
        <div className="profile-container">
          <h2>Loading...</h2>
        </div>
      </section>
    );
  }

  return (
    <section className="profile-page">
      <div className="profile-container">
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              {user.name ? user.name.charAt(0).toUpperCase() : "U"}
            </div>

            <h1>My Profile</h1>
            <p>Manage your DriveEase account information.</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-grid">

              <div className="form-group">
                <label>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={user.name}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={user.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Phone</label>
                <input
                  type="text"
                  name="phone"
                  value={user.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Address</label>
                <input
                  type="text"
                  name="address"
                  value={user.address}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group full-width">
                <label>Driving License Number</label>
                <input
                  type="text"
                  name="drivingLicenseNumber"
                  value={user.drivingLicenseNumber}
                  onChange={handleChange}
                />
              </div>

            </div>

            <button
              type="submit"
              className="save-btn"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>

          </form>
        </div>
      </div>
    </section>
  );
}

export default Profile;
