import { useMemo, useState } from "react";
import { dummyUsers } from "@dummy/userData";
import PageModal from "@components/modal/PageModal";
import SharedTable from "@components/table/SharedTable";
import { toast } from "react-toastify";
import { getUserColumns } from "./userColumns";
import "../../assets/styles/pageShell.css";

function UsersPage() {
  const [globalFilter, setGlobalFilter] = useState("");
  const [pagination, setPagination] = useState({ pageIndex: 0, pageSize: 10 });
  const [isAddUserModalOpen, setIsAddUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const filteredUsers = useMemo(
    () =>
      dummyUsers.filter((user) => {
        const search = globalFilter.toLowerCase();
        return (
          user.name.toLowerCase().includes(search) ||
          user.email.toLowerCase().includes(search) ||
          user.role.toLowerCase().includes(search) ||
          user.access.toLowerCase().includes(search) ||
          user.status.toLowerCase().includes(search)
        );
      }),
    [globalFilter]
  );

  const handleDeleteUser = () => {
    const confirmed = window.confirm("Delete this user? This action cannot be undone.");
    if (!confirmed) return;

    toast.success("The user has been deleted.");
  };

  const columns = useMemo(
    () =>
      getUserColumns({
        onEditUser: setEditingUser,
        onDeleteUser: handleDeleteUser,
      }),
    [handleDeleteUser]
  );

  const totalFiltered = filteredUsers.length;

  return (
    <div className="page-dark-surface px-3 px-md-4 py-4">
      <div className="mb-4">
        <div>
          <h3 className="fw-bold mb-1">Users Management</h3>
          <p className="page-muted mb-0">Manage account roles, access levels, and user status in one place.</p>
        </div>
      </div>
      
      <div className="card border-0 page-dark-card">
        <div className="card-body p-3 p-md-4">
          <div className="d-flex flex-wrap align-items-center justify-content-end gap-2 mb-3">
            <div className="d-flex gap-2">
              <span className="badge rounded-pill bg-secondary px-3 py-2 align-self-center">{totalFiltered} Users</span>
              <button
                className="btn btn-primary btn-sm"
                onClick={() => setIsAddUserModalOpen(true)}
              >
                <i className="bi bi-plus-lg me-1" />
                Add User
              </button>
            </div>
          </div>

          <SharedTable
            columns={columns}
            data={filteredUsers}
            globalFilter={globalFilter}
            onGlobalFilterChange={setGlobalFilter}
            pagination={pagination}
            onPaginationChange={setPagination}
            searchPlaceholder="Search name, email, role, access"
            emptyMessage="No users found for the current search."
            itemLabel="Users"
            paginationStyle="simple"
          />
        </div>
      </div>

      <PageModal
        isOpen={isAddUserModalOpen}
        title="Add User"
        onClose={() => setIsAddUserModalOpen(false)}
        onSubmit={(e) => e.preventDefault()}
        note="Form is UI-only for dummy data."
        submitLabel="Save User"
        submitDisabled
        submitButtonType="button"
      >
        <div className="col-12 col-md-6">
          <label className="form-label page-muted mb-1">Name *</label>
          <input type="text" className="form-control" placeholder="Enter full name" required />
        </div>
        <div className="col-12 col-md-6">
          <label className="form-label page-muted mb-1">Email *</label>
          <input type="email" className="form-control" placeholder="Enter email" required />
        </div>
        <div className="col-12 col-md-6">
          <label className="form-label page-muted mb-1">Role *</label>
          <select className="form-select" defaultValue="" required>
            <option value="" disabled>Select role</option>
            <option value="Admin">Admin</option>
            <option value="Manager">Manager</option>
            <option value="Operator">Operator</option>
          </select>
        </div>
        <div className="col-12 col-md-6">
          <label className="form-label page-muted mb-1">Access *</label>
          <select className="form-select" defaultValue="" required>
            <option value="" disabled>Select access</option>
            <option value="Station">Station</option>
            <option value="Office">Office</option>
            <option value="Both">Both</option>
          </select>
        </div>
        <div className="col-12">
          <label className="form-label page-muted mb-1">Status *</label>
          <select className="form-select" defaultValue="Active" required>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </PageModal>

      <PageModal
        isOpen={Boolean(editingUser)}
        title="Edit User"
        onClose={() => setEditingUser(null)}
        onSubmit={(e) => e.preventDefault()}
        note="Form is UI-only for dummy data."
        submitLabel="Update User"
        submitDisabled
        submitButtonType="button"
      >
        <div className="col-12 col-md-6">
          <label className="form-label page-muted mb-1">Name *</label>
          <input type="text" className="form-control" defaultValue={editingUser?.name || ""} required />
        </div>
        <div className="col-12 col-md-6">
          <label className="form-label page-muted mb-1">Email *</label>
          <input type="email" className="form-control" defaultValue={editingUser?.email || ""} required />
        </div>
        <div className="col-12 col-md-6">
          <label className="form-label page-muted mb-1">Role *</label>
          <select className="form-select" defaultValue={editingUser?.role || ""} required>
            <option value="" disabled>Select role</option>
            <option value="Admin">Admin</option>
            <option value="Manager">Manager</option>
            <option value="Operator">Operator</option>
          </select>
        </div>
        <div className="col-12 col-md-6">
          <label className="form-label page-muted mb-1">Access *</label>
          <select className="form-select" defaultValue={editingUser?.access || ""} required>
            <option value="" disabled>Select access</option>
            <option value="Station">Station</option>
            <option value="Office">Office</option>
            <option value="Both">Both</option>
          </select>
        </div>
        <div className="col-12">
          <label className="form-label page-muted mb-1">Status *</label>
          <select className="form-select" defaultValue={editingUser?.status || "Active"} required>
            <option value="Active">Active</option>
            <option value="Inactive">Inactive</option>
          </select>
        </div>
      </PageModal>
    </div>
  );
}

export default UsersPage;