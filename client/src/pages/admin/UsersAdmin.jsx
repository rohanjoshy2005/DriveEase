import { useEffect, useState } from "react";
import AdminAPI from "../../services/adminApi";
import "./admin.css";

function UsersAdmin() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadUsers = async () => {
    try {
      setLoading(true);
      const res = await AdminAPI.get("/users");
      setUsers(res.data.users || []);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to load users.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const deleteUser = async (id) => {
    if (!window.confirm("Delete this user?")) return;

    try {
      await AdminAPI.delete(`/users/${id}`);
      setUsers((prev) => prev.filter((u) => u._id !== id));
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to delete user.");
    }
  };

  if (loading) {
    return (
      <div className="admin-page">
        <h2>Loading Users...</h2>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-header-row">
        <div>
          <h1>Users Management</h1>
          <p>Total Users: {users.length}</p>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Role</th>
              <th>License</th>
              <th>Status</th>
              <th>Joined</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone || "-"}</td>
                <td>{user.isAdmin ? "Admin" : "Customer"}</td>
                <td>
                  {user.isLicenseVerified ? (
                    <span className="status available">Verified</span>
                  ) : (
                    <span className="status pending">Pending</span>
                  )}
                </td>
                <td>
                  {user.isBlocked ? (
                    <span className="status cancelled">Blocked</span>
                  ) : (
                    <span className="status available">Active</span>
                  )}
                </td>
                <td>
                  {new Date(user.createdAt).toLocaleDateString()}
                </td>
                <td>
                  {!user.isAdmin && (
                    <button
                      className="delete-btn"
                      onClick={() => deleteUser(user._id)}
                    >
                      Delete
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default UsersAdmin;
