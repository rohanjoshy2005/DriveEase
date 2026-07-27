import {
  FaCar,
  FaCheckCircle,
  FaCalendarAlt,
  FaTools,
} from "react-icons/fa";

import "./adminComponents.css";

function FleetOverview({ stats = {} }) {
  const total = stats.totalCars || 0;
  const available = stats.availableCars || 0;
  const booked = stats.bookedCars || 0;
  const maintenance = stats.maintenanceCars || 0;

  const availablePercent =
    total > 0 ? Math.round((available / total) * 100) : 0;

  const bookedPercent =
    total > 0 ? Math.round((booked / total) * 100) : 0;

  const maintenancePercent =
    total > 0 ? Math.round((maintenance / total) * 100) : 0;

  return (
    <div className="fleet-card">

      <div className="fleet-header">
        <h2>Fleet Overview</h2>

        <p>Current vehicle status</p>
      </div>

      <div className="fleet-grid">

        <div className="fleet-item">

          <div className="fleet-icon blue">
            <FaCar />
          </div>

          <div>
            <h3>{total}</h3>
            <span>Total Cars</span>
          </div>

        </div>

        <div className="fleet-item">

          <div className="fleet-icon green">
            <FaCheckCircle />
          </div>

          <div>
            <h3>{available}</h3>
            <span>
              Available ({availablePercent}%)
            </span>
          </div>

        </div>

        <div className="fleet-item">

          <div className="fleet-icon orange">
            <FaCalendarAlt />
          </div>

          <div>
            <h3>{booked}</h3>
            <span>
              Booked ({bookedPercent}%)
            </span>
          </div>

        </div>

        <div className="fleet-item">

          <div className="fleet-icon red">
            <FaTools />
          </div>

          <div>
            <h3>{maintenance}</h3>
            <span>
              Maintenance ({maintenancePercent}%)
            </span>
          </div>

        </div>

      </div>

      <div className="fleet-progress">

        <div className="fleet-bar">

          <div
            className="fleet-fill available"
            style={{
              width: `${availablePercent}%`,
            }}
          />

        </div>

        <div className="fleet-labels">

          <span>
            Available
          </span>

          <span>
            {availablePercent}%
          </span>

        </div>

      </div>

    </div>
  );
}

export default FleetOverview;