export default function PaginationControls({
  page = 1,
  totalPages = 1,
  onPageChange,
}) {
  const pages = Array.from({ length: totalPages }, (_, index) => index + 1);
  const isFirstPage = page <= 1;
  const isLastPage = page >= totalPages;

  return (
    <nav className="pagination" aria-label="Evidence pagination">
      <button
        type="button"
        className="page-btn"
        aria-label="Go to previous page"
        disabled={isFirstPage}
        onClick={() => onPageChange(page - 1)}
      >
        Previous
      </button>

      {pages.map((pageNumber) => (
        <button
          key={pageNumber}
          type="button"
          className="page-btn"
          aria-label={`Go to page ${pageNumber}`}
          aria-current={pageNumber === page ? 'page' : undefined}
          onClick={() => onPageChange(pageNumber)}
        >
          {pageNumber}
        </button>
      ))}

      <button
        type="button"
        className="page-btn"
        aria-label="Go to next page"
        disabled={isLastPage}
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </button>
    </nav>
  );
}
