import { useEffect, useState } from "react";
import AdminAPI from "../../services/adminApi";
import "./admin.css";

const BASE_URL = "http://localhost:5000";

function LicenseAdmin() {
  const [licenses, setLicenses] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadLicenses = async () => {
    try {
      setLoading(true);
      const res = await AdminAPI.get("/licenses");
      setLicenses(res.data.licenses || []);
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to load licenses.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadLicenses();
  }, []);

  const updateLicense = async (id, status) => {
    try {
      await AdminAPI.put(`/licenses/${id}`, {
        status,
      });

      setLicenses((prev) =>
        prev.map((item) =>
          item._id === id ? { ...item, status } : item
        )
      );
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to update license.");
    }
  };

  if (loading) {
    return (
      <div className="admin-page">
        <h2>Loading Licenses...</h2>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-header-row">
        <div>
          <h1>License Verification</h1>
          <p>Total Requests: {licenses.length}</p>
        </div>
      </div>

      <div className="table-wrapper">
        <table className="admin-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>License</th>
              <th>Status</th>
              <th>Verify</th>
            </tr>
          </thead>

          <tbody>
            {licenses.map((item) => (
              <tr key={item._id}>
                <td>{item.user?.name || "-"}</td>

                <td>{item.user?.email || "-"}</td>

                <td>
                  {item.image ? (
                    <a
                      href={`${BASE_URL}${item.image}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      View License
                    </a>
                  ) : (
                    "No Image"
                  )}
                </td>

                <td>
                  <span
                    className={`status ${String(
                      item.status || "Pending"
                    ).toLowerCase()}`}
                  >
                    {item.status || "Pending"}
                  </span>
                </td>

                <td>
                  <select
                    value={item.status || "Pending"}
                    onChange={(e) =>
                      updateLicense(
                        item._id,
                        e.target.value
                      )
                    }
                  >
                    <option value="Pending">
                      Pending
                    </option>
                    <option value="Approved">
                      Approved
                    </option>
                    <option value="Rejected">
                      Rejected
                    </option>
                  </select>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default LicenseAdmin;
