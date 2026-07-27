function StatusBadge({ status }) {
  const value = String(status || "")
    .toLowerCase()
    .trim();

  let className = "badge gray";

  switch (value) {
    case "available":
    case "approved":
    case "completed":
    case "verified":
    case "paid":
    case "active":
      className = "badge green";
      break;

    case "pending":
      className = "badge orange";
      break;

    case "confirmed":
      className = "badge blue";
      break;

    case "booked":
    case "ongoing":
      className = "badge purple";
      break;

    case "maintenance":
      className = "badge yellow";
      break;

    case "cancelled":
    case "blocked":
    case "rejected":
    case "failed":
      className = "badge red";
      break;

    default:
      className = "badge gray";
  }

  return (
    <span className={className}>
      {status}
    </span>
  );
}

export default StatusBadge;