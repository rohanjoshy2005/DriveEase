function DeleteModal({
  car,
  onClose,
  onDelete,
}) {
  return (
    <div className="modal-overlay">

      <div className="delete-modal">

        <div className="delete-icon">
          🗑
        </div>

        <h2>Delete Car</h2>

        <p>
          Are you sure you want to delete
        </p>

        <h3>
          {car.brand} {car.model}
        </h3>

        <p className="delete-warning">
          This action cannot be undone.
        </p>

        <div className="delete-actions">

          <button
            className="cancel-btn"
            onClick={onClose}
          >
            Cancel
          </button>

          <button
            className="confirm-delete-btn"
            onClick={onDelete}
          >
            Delete Car
          </button>

        </div>

      </div>

    </div>
  );
}

export default DeleteModal;