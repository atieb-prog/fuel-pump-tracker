import { useMemo, useState } from "react";
import { dummyStations } from "@dummy/stationData";
import SharedTable from "@components/table/SharedTable";
import { stationColumns } from "./stationColumns";
import "../../assets/styles/pageShell.css";

function StationsPage() {
  const [globalFilter, setGlobalFilter] = useState("");
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });

  const filteredStations = useMemo(() => {
    const search = globalFilter.toLowerCase();
    if (!search) return dummyStations;

    return dummyStations.filter(
      (station) =>
        station.name.toLowerCase().includes(search) ||
        station.location.toLowerCase().includes(search) ||
        station.status.toLowerCase().includes(search)
    );
  }, [globalFilter]);

  return (
    <div
      className="page-dark-surface px-3 px-md-4 py-4"
    >
      <div className="mb-4">
        <h3 className="fw-bold mb-1">Stations</h3>
        <p className="page-muted mb-0">
          Monitor station inventory, status, and fuel capacity at a glance.
        </p>
      </div>

      <div
        className="card border-0 page-dark-card"
      >
        <div className="card-body p-3 p-md-4">
          <div className="d-flex flex-wrap align-items-center justify-content-end gap-2 mb-3">
            <span className="badge rounded-pill bg-secondary px-3 py-2">
              {filteredStations.length} Stations
            </span>
          </div>

          <SharedTable
            columns={stationColumns}
            data={filteredStations}
            globalFilter={globalFilter}
            onGlobalFilterChange={setGlobalFilter}
            pagination={pagination}
            onPaginationChange={setPagination}
            searchPlaceholder="Search station, city, or status"
            emptyMessage="No stations found for your current search."
            itemLabel="Stations"
            paginationStyle="full"
          />
        </div>
      </div>
    </div>
  );
}

export default StationsPage;