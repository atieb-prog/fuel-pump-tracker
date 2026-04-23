const getOil = (oils, type) =>
  oils.find((o) => o.type === type) || { level: 0, capacity: 0 };

export const stationColumns = [
  {
    id: "index",
    header: "#",
    cell: ({ row, table }) => {
      const { pageIndex, pageSize } = table.getState().pagination;
      return pageIndex * pageSize + row.index + 1;
    },
    enableGlobalFilter: false,
  },
  {
    accessorKey: "name",
    header: "Station",
    cell: ({ getValue }) => (
      <span className="fw-semibold">{getValue()}</span>
    ),
  },
  {
    accessorKey: "location",
    header: "City",
  },
  {
    accessorKey: "tanks",
    header: "Tanks",
    enableGlobalFilter: false,
  },
  {
    accessorKey: "dispensers",
    header: "Dispensers",
    enableGlobalFilter: false,
  },
  {
    id: "petrol",
    header: "Petrol",
    enableGlobalFilter: false,
    cell: ({ row }) => {
      const oil = getOil(row.original.oils, "Petrol");
      return (
        <>
          <span className="page-text">{oil.level.toLocaleString()}</span>
          <span className="page-muted"> / {oil.capacity.toLocaleString()} L</span>
        </>
      );
    },
  },
  {
    id: "diesel",
    header: "Diesel",
    enableGlobalFilter: false,
    cell: ({ row }) => {
      const oil = getOil(row.original.oils, "Diesel");
      return (
        <>
          <span className="page-text">{oil.level.toLocaleString()}</span>
          <span className="page-muted"> / {oil.capacity.toLocaleString()} L</span>
        </>
      );
    },
  },
  {
    id: "octane",
    header: "Octane",
    enableGlobalFilter: false,
    cell: ({ row }) => {
      const oil = getOil(row.original.oils, "High Octane");
      return (
        <>
          <span className="page-text">{oil.level.toLocaleString()}</span>
          <span className="page-muted"> / {oil.capacity.toLocaleString()} L</span>
        </>
      );
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ getValue }) => {
      const status = getValue();
      return (
        <span
          className={`badge ${status === "Active" ? "bg-success" : "bg-danger"}`}
        >
          {status}
        </span>
      );
    },
  },
];
