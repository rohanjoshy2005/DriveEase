import "./adminComponents.css";

function DashboardCard({
  title,
  value,
  icon,
  color = "blue",
  change,
  positive = true,
}) {
  return (
    <div className={`dashboard-card ${color}`}>
      <div className="dashboard-card-top">
        <div className="dashboard-card-icon">
          {icon}
        </div>

        {change && (
          <span
            className={`dashboard-change ${
              positive
                ? "positive"
                : "negative"
            }`}
          >
            {positive ? "▲" : "▼"} {change}
          </span>
        )}
      </div>

      <div className="dashboard-card-body">
        <h2>{value}</h2>

        <p>{title}</p>
      </div>
    </div>
  );
}

export default DashboardCard;