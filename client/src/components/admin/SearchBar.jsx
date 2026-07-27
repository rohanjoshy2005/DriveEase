import {
  FaSearch,
  FaFilter,
  FaRedo,
} from "react-icons/fa";

import "./adminComponents.css";

function SearchBar({
  search = "",
  setSearch,

  filters = [],

  onReset,
}) {
  return (
    <div className="search-toolbar">

      <div className="search-box">

        <FaSearch />

        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>

      <div className="toolbar-right">

        {filters.map((filter) => (
          <div
            className="filter-box"
            key={filter.label}
          >
            <FaFilter />

            <select
              value={filter.value}
              onChange={(e) =>
                filter.onChange(e.target.value)
              }
            >
              {filter.options.map((option) => (
                <option
                  key={option}
                  value={option}
                >
                  {option}
                </option>
              ))}
            </select>

          </div>
        ))}

        {onReset && (

          <button
            className="reset-btn"
            onClick={onReset}
          >
            <FaRedo />

            Reset

          </button>

        )}

      </div>

    </div>
  );
}

export default SearchBar;