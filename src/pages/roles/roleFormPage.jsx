import { useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import { dummyRoles } from "@dummy/roles";
import RoutePath from "@routes/routes";
import "../../assets/styles/pageShell.css";
import "./roleFormPage.css";

const PERMISSION_MODULES = [
  { label: "Users", key: "users" },
  { label: "Stations", key: "stations" },
  { label: "Sales", key: "sales" },
  { label: "Analytics", key: "analytics" },
  { label: "Roles", key: "roles" },
];

const PERMISSION_ACTIONS = ["view", "create", "edit", "delete"];

function RoleFormPage() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const roleToEdit = useMemo(
    () => dummyRoles.find((role) => String(role.id) === String(id)),
    [id],
  );

  const [roleName, setRoleName] = useState(roleToEdit?.role || "");
  const [selectedPermissions, setSelectedPermissions] = useState(
    roleToEdit?.permissions
      ?.split(",")
      .map((permission) => permission.trim())
      .filter(Boolean) || [],
  );

  const togglePermission = (permission) => {
    setSelectedPermissions((previous) =>
      previous.includes(permission)
        ? previous.filter((item) => item !== permission)
        : [...previous, permission],
    );
  };

  const isAllSelected = (key) =>
    PERMISSION_ACTIONS.every((a) => selectedPermissions.includes(`${key}.${a}`));

  const toggleModule = (key) => {
    const all = PERMISSION_ACTIONS.map((a) => `${key}.${a}`);
    if (isAllSelected(key)) {
      setSelectedPermissions((prev) => prev.filter((p) => !all.includes(p)));
    } else {
      setSelectedPermissions((prev) => [...new Set([...prev, ...all])]);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!roleName.trim()) {
      toast.warning("Role name required. Please enter a role name.");
      return;
    }

    if (!selectedPermissions.length) {
      toast.warning("Select at least one permission using the checkboxes.");
      return;
    }

    toast.success(
      isEditMode ? "Role updated successfully." : "Role created successfully.",
    );
    navigate(RoutePath.ROLES);
  };

  if (isEditMode && !roleToEdit) {
    return (
      <div className="page-dark-surface px-3 px-md-4 py-4 role-form-page">
        <div className="card border-0 page-dark-card role-form-card">
          <div className="card-body p-4">
            <h4 className="fw-bold mb-2">Role not found</h4>
            <p className="page-muted mb-4">
              The role you are trying to edit does not exist.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => navigate(RoutePath.ROLES)}
            >
              Back to Roles
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="page-dark-surface px-3 px-md-4 py-4 role-form-page">
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
        <div>
          <h3 className="fw-bold mb-1">
            {isEditMode ? "Edit Role" : "Create Role"}
          </h3>
          <p className="page-muted mb-0">
            Set the role name and choose permissions with checkboxes.
          </p>
        </div>
        <button
          type="button"
          className="btn btn-outline-secondary"
          onClick={() => navigate(RoutePath.ROLES)}
        >
          <i className="bi bi-arrow-left me-1" />
          Back to Roles
        </button>
      </div>

      <div className="card border-0 page-dark-card role-form-card">
        <div className="card-body p-3 p-md-4">
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label htmlFor="role-name" className="form-label page-muted mb-1">
                Role Name
              </label>
              <input
                id="role-name"
                type="text"
                className="form-control"
                value={roleName}
                onChange={(event) => setRoleName(event.target.value)}
                placeholder="Enter role name"
              />
            </div>

            <div className="mb-4">
              <label className="form-label page-muted mb-2 d-block">
                Select Permissions
              </label>
              <div className="perm-table">
                <div className="perm-table-head">
                  <div className="perm-module-col">Module</div>
                  <div className="perm-actions-col">Permissions</div>
                </div>
                {PERMISSION_MODULES.map(({ label, key }) => (
                  <div key={key} className="perm-table-row">
                    <div className="perm-module-col">
                      <input
                        type="checkbox"
                        checked={isAllSelected(key)}
                        onChange={() => toggleModule(key)}
                        aria-label={`Select all ${label} permissions`}
                      />
                      {label}
                    </div>
                    <div className="perm-actions-col">
                      {PERMISSION_ACTIONS.map((action) => {
                        const perm = `${key}.${action}`;
                        return (
                          <label key={perm} className="perm-checkbox-item">
                            <input
                              type="checkbox"
                              checked={selectedPermissions.includes(perm)}
                              onChange={() => togglePermission(perm)}
                            />
                            <span>{action}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="d-flex flex-wrap gap-2">
              <button type="submit" className="btn btn-primary">
                {isEditMode ? "Update Role" : "Create Role"}
              </button>
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => navigate(RoutePath.ROLES)}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default RoleFormPage;
