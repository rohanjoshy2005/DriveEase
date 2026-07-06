import { useEffect, useState } from "react";
import {
  getUsers,
  deleteUser,
  updateUserStatus,
} from "../../services/api";
import "./admin.css";

function UsersAdmin() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadUsers = async () => {
    try {
      const res = await getUsers();
      setUsers(res.data.users || []);
    } catch (err) {
      alert(err.response?.data?.message || "Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    try {
      await deleteUser(id);
      loadUsers();
    } catch (err) {
      alert(err.response?.data?.message || "Delete failed");
    }
  };

  const handleToggle = async (user) => {
    try {
      await updateUserStatus(user._id, !user.isBlocked);
      loadUsers();
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    }
  };

  if (loading) {
    return <div className="admin-page"><h2>Loading...</h2></div>;
  }

  return (
    <div className="admin-page">
      <div className="admin-header">
        <h1>Manage Users</h1>
        <p>Total Users : {users.length}</p>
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
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone || "-"}</td>
                <td>{user.isAdmin ? "Admin" : "User"}</td>
                <td>{user.isLicenseVerified ? "Verified" : "Pending"}</td>
                <td>
                  <span className={`status ${user.isBlocked ? "maintenance" : "available"}`}>
                    {user.isBlocked ? "Blocked" : "Active"}
                  </span>
                </td>
                <td>
                  {!user.isAdmin && (
                    <>
                      <button
                        className="edit-btn"
                        onClick={() => handleToggle(user)}
                      >
                        {user.isBlocked ? "Unblock" : "Block"}
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(user._id)}
                      >
                        Delete
                      </button>
                    </>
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
