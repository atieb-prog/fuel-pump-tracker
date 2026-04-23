import { useMemo, useState } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
} from "@tanstack/react-table";
import { dummyTransactions } from "@dummy/transactionsData";
import AnalyticsTable from "./analyticsTable";
import { analyticsColumns } from "./analyticsColumn";
import "./analyticsPage.css";

// ── Util ──────────────────────────────────────────────────────────────────────
const uniqueOptions = (arr, key) => [...new Set(arr.map((item) => item[key]))];

function AnalyticsPage() {
  // ── External filter state ─────────────────────────────────────────────────
  const [date, setDate] = useState("");
  const [fuelType, setFuelType] = useState("All");
  const [station, setStation] = useState("All");
  const [dispenser, setDispenser] = useState("All");

  // ── React Table state ─────────────────────────────────────────────────────
  const [globalFilter, setGlobalFilter] = useState("");
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });

  // ── Dropdown options ──────────────────────────────────────────────────────
  const stationOptions = useMemo(
    () => uniqueOptions(dummyTransactions, "station"),
    []
  );
  const dispenserOptions = useMemo(
    () =>
      station === "All"
        ? []
        : uniqueOptions(
            dummyTransactions.filter((t) => t.station === station),
            "dispenser"
          ),
    [station]
  );

  // ── Pre-filter data for external dropdown filters ─────────────────────────
  // React Table's globalFilter handles the search box.
  // Dropdown filters (date, fuelType, station, dispenser) are applied here
  // before data is handed to the table — cleanest pattern for external filters.
  const preFilteredData = useMemo(
    () =>
      dummyTransactions.filter(
        (t) =>
          (date === "" || t.date === date) &&
          (fuelType === "All" || t.fuelType === fuelType) &&
          (station === "All" || t.station === station) &&
          (dispenser === "All" || t.dispenser === dispenser)
      ),
    [date, fuelType, station, dispenser]
  );

  // ── Table instance ────────────────────────────────────────────────────────
  const table = useReactTable({
    data: preFilteredData,           // ✅ external filters applied before table
    columns: analyticsColumns,
    state: {
      globalFilter,                  // ✅ search box drives globalFilter
      pagination,
    },
    onGlobalFilterChange: (val) => {
      setGlobalFilter(val);
      setPagination((p) => ({ ...p, pageIndex: 0 })); // reset to page 1 on search
    },
    onPaginationChange: setPagination,
    // ✅ Custom globalFilter: search across station, dispenser, nozzle only
    globalFilterFn: (row, _columnId, filterValue) => {
      const q = filterValue.toLowerCase();
      return (
        row.original.station.toLowerCase().includes(q) ||
        row.original.dispenser.toLowerCase().includes(q) ||
        row.original.nozzle.toLowerCase().includes(q)
      );
    },
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
  });

  // ── Stats (computed from pre-filtered + search-filtered rows) ─────────────
  // Use table's filtered rows so stats always match what's visible
  const filteredRows = table.getFilteredRowModel().rows;
  const total  = filteredRows.reduce((s, r) => s + r.original.dispensed, 0);
  const petrol = filteredRows.filter((r) => r.original.fuelType === "Petrol")
                             .reduce((s, r) => s + r.original.dispensed, 0);
  const diesel = filteredRows.filter((r) => r.original.fuelType === "Diesel")
                             .reduce((s, r) => s + r.original.dispensed, 0);
  const octane = filteredRows.filter((r) => r.original.fuelType === "High Octane")
                             .reduce((s, r) => s + r.original.dispensed, 0);

  // ── Pagination derived values ─────────────────────────────────────────────
  const { pageIndex, pageSize } = table.getState().pagination;
  const totalFiltered = filteredRows.length;
  const hasRows = totalFiltered > 0;
  const showingFrom = hasRows ? pageIndex * pageSize + 1 : 0;
  const showingTo   = hasRows ? Math.min((pageIndex + 1) * pageSize, totalFiltered) : 0;
  const totalPages  = table.getPageCount();
  const visiblePageItems = useMemo(() => {
    if (totalPages <= 0) return [];
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    const currentPage = pageIndex + 1;
    const items = [1];
    const windowStart = Math.max(2, currentPage - 1);
    const windowEnd = Math.min(totalPages - 1, currentPage + 1);

    if (windowStart > 2) items.push("ellipsis-left");

    for (let p = windowStart; p <= windowEnd; p += 1) {
      items.push(p);
    }

    if (windowEnd < totalPages - 1) items.push("ellipsis-right");
    items.push(totalPages);

    return items;
  }, [pageIndex, totalPages]);

  // ── Reset all filters + table state ──────────────────────────────────────
  const resetFilters = () => {
    setDate("");
    setFuelType("All");
    setStation("All");
    setDispenser("All");
    setGlobalFilter("");
    setPagination({ pageIndex: 0, pageSize: 10 });
  };

  // ── Summary cards ─────────────────────────────────────────────────────────
  const summaryCards = [
    {
      title: "Total Distributed",
      value: `${total.toFixed(1)} L`,
      icon: "bi-droplet-half",
      subText: `${totalFiltered} matching transactions`,
    },
    {
      title: "Petrol",
      value: `${petrol.toFixed(1)} L`,
      icon: "bi-fuel-pump",
      subText: "Premium and regular petrol",
    },
    {
      title: "Diesel",
      value: `${diesel.toFixed(1)} L`,
      icon: "bi-droplet",
      subText: "High efficiency distribution",
    },
    {
      title: "High Octane",
      value: `${octane.toFixed(1)} L`,
      icon: "bi-lightning-charge",
      subText: "Performance fuel volume",
    },
  ];

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div
      className="analytics-page px-3 px-md-4 py-4"
    >
      <div className="mb-4">
        <h3 className="fw-bold mb-1">Fuel Distribution Analytics</h3>
        <p className="page-muted mb-0">
          Transaction history, fuel trends, and station-level distribution insights.
        </p>
      </div>

      {/* ── Summary Cards ── */}
      <div className="row g-3 mb-4">
        {summaryCards.map((card, idx) => (
          <div className="col-12 col-sm-6 col-xl-3" key={card.title}>
            <div
              className="card border-0 h-100 analytics-card"
            >
              <div className="card-body p-3 p-md-4">
                <div className="d-flex align-items-start justify-content-between">
                  <div>
                    <p className="page-muted mb-2">{card.title}</p>
                    <h4 className="fw-bold mb-1 page-text">{card.value}</h4>
                    <small className="page-muted">{card.subText}</small>
                  </div>
                  <div
                    className={`d-inline-flex align-items-center justify-content-center analytics-summary-icon analytics-summary-icon-${idx}`}
                  >
                    <i className={`bi ${card.icon} text-white`} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── External Filters Card ── */}
      <div
        className="card border-0 mb-4 analytics-card"
      >
        <div className="card-body p-3 p-md-4">
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
            <div>
              <h5 className="mb-1 page-text">Filters</h5>
              <p className="mb-0 page-muted">
                Refine records by date, fuel type, station, and dispenser.
              </p>
            </div>
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={resetFilters}
            >
              <i className="bi bi-arrow-counterclockwise me-1" />
              Reset Filters
            </button>
          </div>

          <div className="row g-3">
            {/* Date */}
            <div className="col-12 col-md-6 col-lg-3">
              <label htmlFor="analytics-date-filter" className="form-label mb-1 analytics-filter-label">
                Select Date
              </label>
              <input
                id="analytics-date-filter"
                type="date"
                className="form-control border-0 analytics-filter-control"
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  setPagination((p) => ({ ...p, pageIndex: 0 }));
                }}
              />
            </div>

            {/* Fuel Type */}
            <div className="col-12 col-md-6 col-lg-3">
              <label htmlFor="analytics-fuel-filter" className="form-label mb-1 analytics-filter-label">
                Fuel Type
              </label>
              <select
                id="analytics-fuel-filter"
                className="form-select border-0 analytics-filter-control"
                value={fuelType}
                onChange={(e) => {
                  setFuelType(e.target.value);
                  setPagination((p) => ({ ...p, pageIndex: 0 }));
                }}
              >
                <option value="All">All Fuel Types</option>
                <option value="Petrol">Petrol</option>
                <option value="Diesel">Diesel</option>
                <option value="High Octane">High Octane</option>
              </select>
            </div>

            {/* Station */}
            <div className="col-12 col-md-6 col-lg-3">
              <label htmlFor="analytics-station-filter" className="form-label mb-1 analytics-filter-label">
                Station
              </label>
              <select
                id="analytics-station-filter"
                className="form-select border-0 analytics-filter-control"
                value={station}
                onChange={(e) => {
                  setStation(e.target.value);
                  setDispenser("All");
                  setPagination((p) => ({ ...p, pageIndex: 0 }));
                }}
              >
                <option value="All">All Stations</option>
                {stationOptions.map((st) => (
                  <option key={st} value={st}>{st}</option>
                ))}
              </select>
            </div>

            {/* Dispenser */}
            <div className="col-12 col-md-6 col-lg-3">
              <label htmlFor="analytics-dispenser-filter" className="form-label mb-1 analytics-filter-label">
                Dispenser
              </label>
              <select
                id="analytics-dispenser-filter"
                className="form-select border-0 analytics-filter-control"
                value={dispenser}
                onChange={(e) => {
                  setDispenser(e.target.value);
                  setPagination((p) => ({ ...p, pageIndex: 0 }));
                }}
              >
                <option value="All">All Dispensers</option>
                {dispenserOptions.map((d) => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* ── Transaction Table Card ── */}
      <AnalyticsTable
        table={table}
        globalFilter={globalFilter}
        setGlobalFilter={setGlobalFilter}
        setPagination={setPagination}
        totalFiltered={totalFiltered}
        showingFrom={showingFrom}
        showingTo={showingTo}
        visiblePageItems={visiblePageItems}
        pageIndex={pageIndex}
        pageSize={pageSize}
      />
    </div>
  );
}

export default AnalyticsPage;