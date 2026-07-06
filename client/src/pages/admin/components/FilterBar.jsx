import "./FilterBar.css";

function FilterBar({
  search,
  setSearch,
  category,
  setCategory,
  status,
  setStatus,
}) {
  return (
    <div className="filter-bar">

      <div className="search-box">

        <input
          type="text"
          placeholder="Search by Brand or Model..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

      </div>

      <div className="filter-group">

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="SUV">SUV</option>
          <option value="Sedan">Sedan</option>
          <option value="Luxury">Luxury</option>
          <option value="Jeep">Jeep</option>
          <option value="Hatchback">Hatchback</option>
        </select>

      </div>

      <div className="filter-group">

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="All">All Status</option>
          <option value="Available">Available</option>
          <option value="Booked">Booked</option>
          <option value="Maintenance">Maintenance</option>
        </select>

      </div>

    </div>
  );
}

export default FilterBar;