function CarTable({
  cars,
  onEdit,
  onDelete,
}) {
  return (
    <div className="table-wrapper">
      <table className="admin-table">
        <thead>
          <tr>
            <th>Image</th>
            <th>Brand</th>
            <th>Model</th>
            <th>Category</th>
            <th>Fuel</th>
            <th>Transmission</th>
            <th>Seats</th>
            <th>Price / Day</th>
            <th>Rating</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {cars.length === 0 ? (
            <tr>
              <td
                colSpan="11"
                className="empty-table"
              >
                No Cars Found
              </td>
            </tr>
          ) : (
            cars.map((car) => {
              const image =
                Array.isArray(car.images) &&
                car.images.length > 0
                  ? car.images[0]
                  : car.image;

              return (
                <tr key={car._id}>
                  <td>
                    <img
                      src={image}
                      alt={`${car.brand} ${car.model}`}
                      className="table-image"
                    />
                  </td>

                  <td>
                    <strong>{car.brand}</strong>
                  </td>

                  <td>{car.model}</td>

                  <td>{car.category}</td>

                  <td>{car.fuel}</td>

                  <td>{car.transmission}</td>

                  <td>{car.seats}</td>

                  <td>
                    ₹{Number(car.price).toLocaleString()}
                  </td>

                  <td>
                    ⭐ {car.rating || 0}
                  </td>

                  <td>
                    <span
                      className={`status ${(car.status || "Available")
                        .toLowerCase()
                        .replace(/\s+/g, "-")}`}
                    >
                      {car.status || "Available"}
                    </span>
                  </td>

                  <td>
                    <div className="action-buttons">
                      <button
                        className="edit-btn"
                        onClick={() => onEdit(car)}
                      >
                        ✏ Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => onDelete(car)}
                      >
                        🗑 Delete
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

export default CarTable;