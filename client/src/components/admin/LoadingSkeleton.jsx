import "./adminComponents.css";

function LoadingSkeleton({
  type = "card",
  rows = 5,
}) {
  if (type === "dashboard") {
    return (
      <>
        <div className="skeleton-dashboard">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="skeleton-card"
            >
              <div className="skeleton skeleton-icon"></div>

              <div className="skeleton skeleton-title"></div>

              <div className="skeleton skeleton-value"></div>
            </div>
          ))}
        </div>
      </>
    );
  }

  if (type === "table") {
    return (
      <table className="admin-table">
        <tbody>
          {Array.from({
            length: rows,
          }).map((_, index) => (
            <tr key={index}>
              <td>
                <div className="skeleton skeleton-text"></div>
              </td>

              <td>
                <div className="skeleton skeleton-text"></div>
              </td>

              <td>
                <div className="skeleton skeleton-text"></div>
              </td>

              <td>
                <div className="skeleton skeleton-text"></div>
              </td>

              <td>
                <div className="skeleton skeleton-button"></div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    );
  }

  return (
    <div className="skeleton-card">
      <div className="skeleton skeleton-icon"></div>

      <div className="skeleton skeleton-title"></div>

      <div className="skeleton skeleton-value"></div>
    </div>
  );
}

export default LoadingSkeleton;