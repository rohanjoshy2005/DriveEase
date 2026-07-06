import { useState } from "react";
import "./admin.css";

function LicenseAdmin() {
  const [licenses, setLicenses] = useState([
    {
      id: 1,
      customer: "Rahul Sharma",
      licenseNo: "DL0420181234567",
      uploaded: "2026-07-01",
      status: "Pending",
    },
    {
      id: 2,
      customer: "Priya Nair",
      licenseNo: "KL0720196543210",
      uploaded: "2026-07-02",
      status: "Approved",
    },
    {
      id: 3,
      customer: "Arjun Patel",
      licenseNo: "GJ0120209988776",
      uploaded: "2026-07-03",
      status: "Rejected",
    },
    {
      id: 4,
      customer: "Sneha Verma",
      licenseNo: "MH1420214455667",
      uploaded: "2026-07-04",
      status: "Pending",
    },
  ]);

  const updateStatus = (id, status) => {
    setLicenses(
      licenses.map((license) =>
        license.id === id
          ? { ...license, status }
          : license
      )
    );
  };

  const deleteLicense = (id) => {
    if (window.confirm("Delete this license record?")) {
      setLicenses(
        licenses.filter((license) => license.id !== id)
      );
    }
  };

  return (
    <div className="admin-page">

      <div className="admin-header">
        <h1>Driving License Verification</h1>
        <p>Total Applications : {licenses.length}</p>
      </div>

      <div className="table-wrapper">

        <table className="admin-table">

          <thead>
            <tr>
              <th>ID</th>
              <th>Customer</th>
              <th>License Number</th>
              <th>Uploaded On</th>
              <th>Status</th>
              <th width="300">Actions</th>
            </tr>
          </thead>

          <tbody>

            {licenses.map((license) => (

              <tr key={license.id}>

                <td>{license.id}</td>

                <td>{license.customer}</td>

                <td>{license.licenseNo}</td>

                <td>{license.uploaded}</td>

                <td>
                  <span
                    className={`status ${
                      license.status === "Approved"
                        ? "available"
                        : license.status === "Pending"
                        ? "booked"
                        : "maintenance"
                    }`}
                  >
                    {license.status}
                  </span>
                </td>

                <td>

                  <select
                    value={license.status}
                    onChange={(e) =>
                      updateStatus(
                        license.id,
                        e.target.value
                      )
                    }
                    style={{
                      padding: "8px",
                      borderRadius: "8px",
                      marginRight: "10px",
                    }}
                  >
                    <option>Pending</option>
                    <option>Approved</option>
                    <option>Rejected</option>
                  </select>

                  <button
                    className="delete-btn"
                    onClick={() =>
                      deleteLicense(license.id)
                    }
                  >
                    Delete
                  </button>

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