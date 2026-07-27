import { useMemo, useState } from "react";
import { useCars } from "../../context/CarsContext";
import FilterBar from "./components/FilterBar";
import CarTable from "./components/CarTable";
import CarModal from "./components/CarModal";
import DeleteModal from "./components/DeleteModal";
import Pagination from "./components/Pagination";
import "./admin.css";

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

  const [showModal, setShowModal] = useState(false);
  const [editingCar, setEditingCar] = useState(null);
  const [deleteCar, setDeleteCar] = useState(null);

  const perPage = 6;

  const filteredCars = useMemo(() => {
    return cars.filter((car) => {
      const q = search.toLowerCase();
      const okSearch =
        car.brand.toLowerCase().includes(q) ||
        car.model.toLowerCase().includes(q);

      const okCategory =
        category === "All" ||
        car.category === category;

      const carStatus = car.status || (car.available ? "Available" : "Booked");

      const okStatus =
        status === "All" ||
        carStatus === status;

      return okSearch && okCategory && okStatus;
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

  const saveCar = async (data) => {
    if (editingCar) {
      await editCar(editingCar._id, data);
    } else {
      await createCar(data);
    }

    setShowModal(false);
    setEditingCar(null);
  };

  const deleteSelected = async () => {
    await removeCar(deleteCar._id);
    setDeleteCar(null);
  };

  if (loading) {
    return (
      <div className="admin-page">
        <h2>Loading Cars...</h2>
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
          <p>{cars.length} Cars</p>
        </div>

        <button
          className="add-btn"
          onClick={() => {
            setEditingCar(null);
            setShowModal(true);
          }}
        >
          + Add Car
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
        onEdit={(car) => {
          setEditingCar(car);
          setShowModal(true);
        }}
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
          onDelete={deleteSelected}
        />
      )}
    </div>
  );
}

export default CarsAdmin;
