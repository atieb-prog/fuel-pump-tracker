import { flexRender } from "@tanstack/react-table";

function AnalyticsTable({
  table,
  globalFilter,
  setGlobalFilter,
  setPagination,
  totalFiltered,
  showingFrom,
  showingTo,
  visiblePageItems,
  pageIndex,
  pageSize,
}) {
  return (
    <div className="card border-0 analytics-card">
      <div className="card-body p-3 p-md-4">
        <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
          <div>
            <h5 className="mb-1 page-text">Transaction History</h5>
            <p className="mb-0 page-muted">
              Track all filtered transactions in one place.
            </p>
          </div>
          <span className="badge rounded-pill bg-secondary px-3 py-2">
            {totalFiltered} Transactions
          </span>
        </div>

        {/* Page Size + Search */}
        <div className="d-flex flex-column flex-md-row align-items-md-center gap-2 mb-3">
          <div className="page-muted">
            Show{" "}
            <select
              className="form-select form-select-sm d-inline-block w-auto mx-1 border-0 analytics-filter-control"
              value={pageSize}
              onChange={(e) => {
                table.setPageSize(Number(e.target.value));
              }}
            >
              {[10, 25, 50].map((size) => (
                <option key={size} value={size}>{size}</option>
              ))}
            </select>
            entries
          </div>

          <div className="ms-md-auto w-100 analytics-search-wrap">
            <div className="input-group input-group-sm border border-secondary rounded-3 overflow-hidden">
              <span className="input-group-text border-0 analytics-search-addon">
                <i className="bi bi-search" />
              </span>
              <input
                type="text"
                className="form-control border-0 analytics-search-input"
                value={globalFilter ?? ""}
                placeholder="Search by station, dispenser, or nozzle"
                onChange={(e) => {
                  setGlobalFilter(e.target.value);
                  setPagination((p) => ({ ...p, pageIndex: 0 }));
                }}
              />
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0 analytics-table">
            <thead>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel().rows.length > 0 ? (
                table.getRowModel().rows.map((row) => (
                  <tr key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id}>
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="text-center page-muted py-4">
                    No transactions found for the current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="d-flex flex-column flex-md-row align-items-md-center gap-2 mt-3">
          <small className="page-muted">
            Showing {showingFrom} to {showingTo} of {totalFiltered} entries
          </small>

          <nav className="ms-md-auto" aria-label="Transaction pagination">
            <div className="d-flex flex-wrap justify-content-md-end gap-2">
              <button
                className="btn btn-sm btn-outline-secondary rounded-pill px-3"
                disabled={!table.getCanPreviousPage()}
                onClick={() => table.previousPage()}
              >
                <i className="bi bi-chevron-left me-1" />
                Prev
              </button>

              <div className="btn-group btn-group-sm" role="group">
                {visiblePageItems.map((item) => {
                  if (typeof item === "string") {
                    return (
                      <span key={item} className="btn btn-outline-secondary disabled">
                        ...
                      </span>
                    );
                  }

                  const isActive = item - 1 === pageIndex;
                  return (
                    <button
                      key={item}
                      className={`btn ${isActive ? "btn-primary" : "btn-outline-secondary"}`}
                      onClick={() => table.setPageIndex(item - 1)}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>

              <button
                className="btn btn-sm btn-outline-secondary rounded-pill px-3"
                disabled={!table.getCanNextPage()}
                onClick={() => table.nextPage()}
              >
                Next
                <i className="bi bi-chevron-right ms-1" />
              </button>
            </div>
          </nav>
        </div>
      </div>
    </div>
  );
}

export default AnalyticsTable;
