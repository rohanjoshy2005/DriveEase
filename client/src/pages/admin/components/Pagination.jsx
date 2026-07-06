function Pagination({
  page,
  totalPages,
  setPage,
}) {
  if (totalPages <= 1) return null;

  const pages = [];

  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div className="pagination">

      <button
        className="page-btn"
        disabled={page === 1}
        onClick={() => setPage(page - 1)}
      >
        ← Previous
      </button>

      <div className="page-numbers">

        {pages.map((number) => (

          <button
            key={number}
            className={
              page === number
                ? "page-number active"
                : "page-number"
            }
            onClick={() => setPage(number)}
          >
            {number}
          </button>

        ))}

      </div>

      <button
        className="page-btn"
        disabled={page === totalPages}
        onClick={() => setPage(page + 1)}
      >
        Next →
      </button>

    </div>
  );
}

export default Pagination;