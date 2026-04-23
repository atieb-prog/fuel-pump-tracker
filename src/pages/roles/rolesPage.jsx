import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { dummyRoles } from "@dummy/roles";
import SharedTable from "@components/table/SharedTable";
import { toast } from "react-toastify";
import { getRolesColumns } from "./rolesColumns";
import RoutePath from "@routes/routes";
import "../../assets/styles/pageShell.css";
import "./rolesPage.css";

function RolesPage() {
  const [globalFilter, setGlobalFilter] = useState("");
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const navigate = useNavigate();

  const rolesWithMeta = useMemo(
    () =>
      dummyRoles.map((role) => ({
        ...role,
        permissionsList: role.permissions
          .split(",")
          .map((p) => p.trim())
          .filter(Boolean),
      })),
    [],
  );

  const filteredRoles = useMemo(() => {
    const q = globalFilter.trim().toLowerCase();
    if (!q) return rolesWithMeta;

    return rolesWithMeta.filter(
      (r) =>
        r.role.toLowerCase().includes(q) ||
        r.permissions.toLowerCase().includes(q),
    );
  }, [globalFilter, rolesWithMeta]);

  const totalFiltered = filteredRoles.length;

  const handleDeleteRole = (role) => {
    const confirmed = window.confirm(
      `Delete the "${role.role}" role? This action cannot be undone.`,
    );
    if (!confirmed) return;

    toast.success(`The "${role.role}" role has been deleted.`);
  };

  const columns = useMemo(
    () =>
      getRolesColumns({
        onEditRole: (role) =>
          navigate(RoutePath.ROLES_EDIT.replace(":id", String(role.id))),
        onDeleteRole: handleDeleteRole,
      }),
    [handleDeleteRole, navigate],
  );

  return (
    <div
      className="page-dark-surface px-3 px-md-4 py-4"
    >
      <div className="mb-4">
        <div>
          <h3 className="fw-bold mb-1">Roles Management</h3>
          <p className="page-muted mb-0">
            Define role-based access control and permission scopes.
          </p>
        </div>
      </div>

      <div
        className="card border-0 page-dark-card"
      >
        <div className="card-body p-3 p-md-4">
          <div className="d-flex flex-wrap align-items-center justify-content-end gap-2 mb-3">
            <div className="d-flex gap-2">
              <span className="badge rounded-pill bg-secondary px-3 py-2 align-self-center">
                {totalFiltered} Roles
              </span>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => navigate(RoutePath.ROLES_CREATE)}
              >
                <i className="bi bi-plus-lg me-1" />
                Add Role
              </button>
            </div>
          </div>

          <SharedTable
            columns={columns}
            data={filteredRoles}
            globalFilter={globalFilter}
            onGlobalFilterChange={setGlobalFilter}
            pagination={pagination}
            onPaginationChange={setPagination}
            searchPlaceholder="Search role or permissions"
            emptyMessage="No roles found for the current search."
            itemLabel="Roles"
            paginationStyle="simple"
          />
        </div>
      </div>
    </div>
  );
}

export default RolesPage;