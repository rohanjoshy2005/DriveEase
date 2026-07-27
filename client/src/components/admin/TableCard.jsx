import "./adminComponents.css";

function TableCard({
  title,
  subtitle,
  actions,
  children,
}) {
  return (
    <div className="table-card">

      <div className="table-card-header">

        <div>

          <h2>{title}</h2>

          {subtitle && (
            <p>{subtitle}</p>
          )}

        </div>

        {actions && (
          <div className="table-card-actions">
            {actions}
          </div>
        )}

      </div>

      <div className="table-card-body">
        {children}
      </div>

    </div>
  );
}

export default TableCard;