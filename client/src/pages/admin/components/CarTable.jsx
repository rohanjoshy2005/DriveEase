import { FaEdit, FaTrash } from "react-icons/fa";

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
            <th>Car Details</th>
            <th>Specifications</th>
            <th>Price / Day</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {cars.length === 0 ? (
            <tr>
              <td colSpan={6} className="empty-table">
                No Cars Found
              </td>
            </tr>
          ) : (
            cars.map((car) => {
              const image =
                car.images?.length > 0
                  ? car.images[0]
                  : car.image ||
                    "https://via.placeholder.com/80x55?text=Car";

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
                    <div className="car-info">
                      <h4>{car.brand}</h4>
                      <p>{car.model}</p>
                    </div>
                  </td>

                  <td>
                    <div className="specs">
                      <span>{car.category}</span>
                      <span>{car.fuel}</span>
                      <span>{car.transmission}</span>
                      <span>{car.seats} Seats</span>
                    </div>
                  </td>

                  <td>
                    <strong>
                      ₹{Number(car.price).toLocaleString()}
                    </strong>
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
                        className="icon-btn edit-btn"
                        onClick={() => onEdit(car)}
                        title="Edit"
                      >
                        <FaEdit />
                      </button>

                      <button
                        className="icon-btn delete-btn"
                        onClick={() => onDelete(car)}
                        title="Delete"
                      >
                        <FaTrash />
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