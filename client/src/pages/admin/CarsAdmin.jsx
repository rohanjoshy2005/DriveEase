import { useMemo, useState } from "react";
import { useCars } from "../../context/CarsContext";

import "./admin.css";

import FilterBar from "./components/FilterBar";
import CarTable from "./components/CarTable";
import CarModal from "./components/CarModal";
import DeleteModal from "./components/DeleteModal";
import Pagination from "./components/Pagination";

function CarsAdmin() {
  const {
    cars,
    loading,
    error,
    createCar,
    editCar,
    removeCar,
  } = useCars();

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");

  const [page, setPage] = useState(1);
  const perPage = 5;

  const [showModal, setShowModal] = useState(false);
  const [editingCar, setEditingCar] = useState(null);
  const [deleteCar, setDeleteCar] = useState(null);

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const keyword = search.toLowerCase();

      const matchesSearch =
        car.brand.toLowerCase().includes(keyword) ||
        car.model.toLowerCase().includes(keyword);

      const matchesCategory =
        category === "All" ||
        car.category === category;

      const matchesStatus =
        status === "All" ||
        (car.status || "Available") === status;

      return (
        matchesSearch &&
        matchesCategory &&
        matchesStatus
      );
    });
  }, [cars, search, category, status]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCars.length / perPage)
  );

  const displayedCars = filteredCars.slice(
    (page - 1) * perPage,
    page * perPage
  );

  const openAddModal = () => {
    setEditingCar(null);
    setShowModal(true);
  };

  const openEditModal = (car) => {
    setEditingCar(car);
    setShowModal(true);
  };

  const saveCar = async (carData) => {
    try {
      if (editingCar) {
        await editCar(editingCar._id, carData);

        alert("Car updated successfully.");
      } else {
        await createCar(carData);

        alert("Car added successfully.");
      }

      setShowModal(false);
      setEditingCar(null);
    } catch (err) {
      console.error(err);

      alert(
        err.response?.data?.message ||
          "Failed to save car."
      );
    }
  };

  const confirmDelete = async () => {
    try {
      await removeCar(deleteCar._id);

      alert("Car deleted successfully.");

      setDeleteCar(null);
    } catch (err) {
      console.error(err);

      alert(
        err.response?.data?.message ||
          "Failed to delete car."
      );
    }
  };

  if (loading) {
    return (
      <div className="admin-page">
        <h2>Loading cars...</h2>
      </div>
    );
  }

  if (error) {
    return (
      <div className="admin-page">
        <h2>{error}</h2>
      </div>
    );
  }

  return (
    <div className="admin-page">
      <div className="admin-header-row">
        <div>
          <h1>Cars Management</h1>

          <p>
            {cars.length} Cars •{" "}
            {filteredCars.length} Showing
          </p>
        </div>

        <button
          className="add-btn"
          onClick={openAddModal}
        >
          + Add New Car
        </button>
      </div>

      <FilterBar
        search={search}
        setSearch={setSearch}
        category={category}
        setCategory={setCategory}
        status={status}
        setStatus={setStatus}
      />

      <CarTable
        cars={displayedCars}
        onEdit={openEditModal}
        onDelete={setDeleteCar}
      />

      <Pagination
        page={page}
        totalPages={totalPages}
        setPage={setPage}
      />

      {showModal && (
        <CarModal
          car={editingCar}
          onClose={() => {
            setShowModal(false);
            setEditingCar(null);
          }}
          onSave={saveCar}
        />
      )}

      {deleteCar && (
        <DeleteModal
          car={deleteCar}
          onClose={() => setDeleteCar(null)}
          onDelete={confirmDelete}
        />
      )}
    </div>
  );
}

export default CarsAdmin;