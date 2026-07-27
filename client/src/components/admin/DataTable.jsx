import "./adminComponents.css";

function DataTable({
  columns = [],
  data = [],
  emptyMessage = "No data found.",
}) {
  return (
    <div className="data-table-wrapper">
      <table className="admin-table">

        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key}>
                {column.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>

          {data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="empty-table"
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <tr key={row._id || rowIndex}>

                {columns.map((column) => (
                  <td key={column.key}>
                    {column.render
                      ? column.render(row)
                      : row[column.key]}
                  </td>
                ))}

              </tr>
            ))
          )}

        </tbody>

      </table>
    </div>
  );
}

export default DataTable;