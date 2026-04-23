import { useMemo } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  flexRender,
} from "@tanstack/react-table";
import "./SharedTable.css";

function SharedTable({
  columns,
  data,
  globalFilter,
  onGlobalFilterChange,
  pagination,
  onPaginationChange,
  searchPlaceholder = "Search...",
  emptyMessage = "No records found",
  itemLabel = "Items",
  showRowsPerPage = true,
  paginationStyle = "simple", // "simple" or "full"
}) {
  const table = useReactTable({
    data,
    columns,
    state: {
      pagination,
      globalFilter,
    },
    onGlobalFilterChange,
    onPaginationChange,
    globalFilterFn: (row, _columnId, filterValue) => {
      const search = filterValue.toLowerCase();
      // Default global filter across all columns
      return String(row.getValue(_columnId))
        .toLowerCase()
        .includes(search);
    },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  const { pageIndex, pageSize } = table.getState().pagination;
  const paginatedRows = table.getRowModel().rows;
  const totalFiltered = table.getFilteredRowModel().rows.length;
  const showingFrom = totalFiltered === 0 ? 0 : pageIndex * pageSize + 1;
  const showingTo = Math.min((pageIndex + 1) * pageSize, totalFiltered);
  const totalPages = table.getPageCount();

  const visiblePageItems = useMemo(() => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const currentPage = pageIndex + 1;
    const items = [1];
    const windowStart = Math.max(2, currentPage - 1);
    const windowEnd = Math.min(totalPages - 1, currentPage + 1);

    if (windowStart > 2) items.push("ellipsis-left");
    for (let p = windowStart; p <= windowEnd; p += 1) items.push(p);
    if (windowEnd < totalPages - 1) items.push("ellipsis-right");
    items.push(totalPages);

    return items;
  }, [pageIndex, totalPages]);

  return (
    <>
      {/* Controls: Page Size + Search */}
      <div className="d-flex flex-column flex-md-row align-items-md-center gap-2 mb-3">
        {showRowsPerPage && (
          <div className="page-muted">
            Show{" "}
            <select
              className="form-select form-select-sm d-inline-block w-auto mx-1 border-0 page-dark-filter-control"
              value={pageSize}
              onChange={(e) => {
                table.setPageSize(Number(e.target.value));
                table.setPageIndex(0);
              }}
            >
              {[10, 25, 50].map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
            entries
          </div>
        )}

        <div className="ms-md-auto w-100 page-search-wrap-300">
          <div className="input-group input-group-sm border border-secondary rounded-3 overflow-hidden">
            <span className="input-group-text border-0 page-search-addon">
              <i className="bi bi-search" />
            </span>
            <input
              type="text"
              className="form-control border-0 page-search-input"
              value={globalFilter ?? ""}
              onChange={(e) => {
                onGlobalFilterChange(e.target.value);
                table.setPageIndex(0);
              }}
              placeholder={searchPlaceholder}
            />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="table-responsive">
        <table className="table table-hover align-middle mb-0 page-dark-table">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext(),
                        )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {paginatedRows.length > 0 ? (
              paginatedRows.map((row) => (
                <tr key={row.id}>
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext(),
                      )}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan={columns.length}
                  className="text-center page-muted py-4"
                >
                  {emptyMessage}
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination Controls */}
      <div className="d-flex flex-column flex-md-row align-items-md-center gap-2 mt-3">
        <small className="page-muted">
          Showing {showingFrom} to {showingTo} of {totalFiltered} {itemLabel}
        </small>

        <nav className="ms-md-auto" aria-label="Table pagination">
          <div className="d-flex flex-wrap justify-content-md-end gap-2">
            <button
              className="btn btn-sm btn-outline-secondary rounded-pill px-3"
              disabled={!table.getCanPreviousPage()}
              onClick={() => table.previousPage()}
            >
              <i className="bi bi-chevron-left me-1" />
              Prev
            </button>

            {paginationStyle === "full" ? (
              <div className="btn-group btn-group-sm" role="group">
                {Array.from({ length: totalPages }, (_, i) => {
                  const pageNumber = i + 1;
                  const isActive = pageNumber === pageIndex + 1;
                  return (
                    <button
                      key={pageNumber}
                      className={`btn ${
                        isActive ? "btn-primary" : "btn-outline-secondary"
                      }`}
                      onClick={() => table.setPageIndex(i)}
                    >
                      {pageNumber}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="btn-group btn-group-sm" role="group">
                {visiblePageItems.map((item) => {
                  if (typeof item === "string") {
                    return (
                      <span
                        key={item}
                        className="btn btn-outline-secondary disabled"
                      >
                        ...
                      </span>
                    );
                  }

                  const isActive = item - 1 === pageIndex;
                  return (
                    <button
                      key={item}
                      className={`btn ${
                        isActive ? "btn-primary" : "btn-outline-secondary"
                      }`}
                      onClick={() => table.setPageIndex(item - 1)}
                    >
                      {item}
                    </button>
                  );
                })}
              </div>
            )}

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
    </>
  );
}

export default SharedTable;
