export const getRolesColumns = ({ onEditRole, onDeleteRole }) => [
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
    accessorKey: "role",
    header: "Role",
    cell: ({ getValue }) => {
      const role = getValue();
      const isAdmin = role.toLowerCase() === "admin";
      return (
        <span
          className={`badge roles-role-badge ${
            isAdmin ? "roles-role-badge-admin" : "roles-role-badge-default"
          }`}
        >
          {role}
        </span>
      );
    },
  },
  {
    accessorKey: "permissions",
    header: "Permissions",
    cell: ({ row }) => {
      const list = row.original.permissionsList;

      return (
        <div className="d-flex flex-wrap gap-1 roles-permissions-wrap">
          {list.map((permission) => (
            <span
              key={permission}
              className="badge roles-permission-badge"
            >
              {permission}
            </span>
          ))}
        </div>
      );
    },
  },
  {
    accessorKey: "created",
    header: "Created",
    cell: ({ getValue }) => (
      <span className="page-muted">{getValue()}</span>
    ),
  },
  {
    id: "action",
    header: "Action",
    cell: ({ row }) => (
      <div className="d-flex gap-1">
        <button
          className="btn btn-outline-warning btn-sm"
          title="Edit"
          onClick={() => onEditRole(row.original)}
        >
          <i className="bi bi-pencil-square" />
        </button>
        <button
          className="btn btn-outline-danger btn-sm"
          title="Delete"
          onClick={() => onDeleteRole(row.original)}
        >
          <i className="bi bi-trash" />
        </button>
      </div>
    ),
    enableGlobalFilter: false,
  },
];
