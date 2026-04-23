export const getUserColumns = ({ onEditUser, onDeleteUser }) => [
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
    header: "Name",
    cell: ({ getValue }) => <span className="fw-semibold page-text">{getValue()}</span>,
  },
  {
    accessorKey: "email",
    header: "Email",
    cell: ({ getValue }) => <span className="page-muted">{getValue()}</span>,
  },
  {
    accessorKey: "role",
    header: "Role",
    cell: ({ getValue }) => {
      const role = getValue();
      const roleColor = role.toLowerCase() === "admin" ? "bg-danger" : "bg-primary";
      return <span className={`badge ${roleColor}`}>{role}</span>;
    },
  },
  {
    accessorKey: "access",
    header: "Access",
    cell: ({ getValue }) => {
      const access = getValue();
      const accessColor = access === "Both" ? "bg-info text-dark" : "bg-secondary";
      return <span className={`badge ${accessColor}`}>{access}</span>;
    },
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ getValue }) => {
      const status = getValue();
      const statusColor = status === "Active" ? "bg-success" : "bg-danger";
      return <span className={`badge ${statusColor}`}>{status}</span>;
    },
  },
  {
    accessorKey: "created",
    header: "Created",
    cell: ({ getValue }) => <span className="page-muted">{getValue()}</span>,
  },
  {
    id: "action",
    header: "Action",
    cell: ({ row }) => (
      <div className="d-flex gap-1">
        <button
          className="btn btn-outline-warning btn-sm"
          title="Edit"
          onClick={() => onEditUser(row.original)}
        >
          <i className="bi bi-pencil-square" />
        </button>
        <button
          className="btn btn-outline-danger btn-sm"
          title="Delete"
          onClick={() => onDeleteUser(row.original)}
        >
          <i className="bi bi-trash" />
        </button>
      </div>
    ),
    enableGlobalFilter: false,
  },
];
