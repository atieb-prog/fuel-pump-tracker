import { useState } from "react";
import { dummyUsers } from "@dummy/userData";
import "../../assets/styles/pageShell.css";
import "./profilePage.css";

const ME = dummyUsers.find((u) => u.id === 3);

function ProfilePage() {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const handlePasswordChange = (e) => {
    e.preventDefault();
    // UI-only: validation placeholder
  };

  return (
    <div className="page-dark-surface px-3 px-md-4 py-4 profile-page">
      <div className="mb-4">
        <h3 className="fw-bold mb-1">My Profile</h3>
        <p className="page-muted mb-0">View your account details and manage your password.</p>
      </div>

      {/* ── Profile header card ── */}
      <div className="card border-0 page-dark-card profile-header-card mb-4">
        <div className="card-body p-3 p-md-4 d-flex flex-wrap align-items-center gap-4">
          <div className="profile-avatar">
            <i className="bi bi-person-fill" />
          </div>
          <div>
            <h4 className="fw-bold mb-1">{ME.name}</h4>
            <span className="badge bg-primary me-2">{ME.role}</span>
            <span className={`badge ${ME.status === "Active" ? "bg-success" : "bg-secondary"}`}>
              {ME.status}
            </span>
            <p className="page-muted mt-2 mb-0" style={{ fontSize: "0.88rem" }}>
              <i className="bi bi-calendar3 me-1" />
              Member since {ME.created}
            </p>
          </div>
        </div>
      </div>

      <div className="row g-4">
        {/* ── Account info ── */}
        <div className="col-12 col-lg-6">
          <div className="card border-0 page-dark-card h-100">
            <div className="card-body p-3 p-md-4">
              <h6 className="fw-bold mb-3">
                <i className="bi bi-person-lines-fill me-2 text-primary" />
                Account Information
              </h6>

              <div className="profile-info-row">
                <span className="profile-info-label page-muted">Full Name</span>
                <span className="profile-info-value">{ME.name}</span>
              </div>
              <div className="profile-info-row">
                <span className="profile-info-label page-muted">Email Address</span>
                <span className="profile-info-value">{ME.email}</span>
              </div>
              <div className="profile-info-row">
                <span className="profile-info-label page-muted">Role</span>
                <span className="profile-info-value">{ME.role}</span>
              </div>
              <div className="profile-info-row">
                <span className="profile-info-label page-muted">Access</span>
                <span className="profile-info-value">{ME.access}</span>
              </div>
              <div className="profile-info-row" style={{ borderBottom: "none" }}>
                <span className="profile-info-label page-muted">Status</span>
                <span className={`badge ${ME.status === "Active" ? "bg-success" : "bg-secondary"}`}>
                  {ME.status}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── Change password ── */}
        <div className="col-12 col-lg-6">
          <div className="card border-0 page-dark-card h-100">
            <div className="card-body p-3 p-md-4">
              <h6 className="fw-bold mb-3">
                <i className="bi bi-shield-lock-fill me-2 text-primary" />
                Change Password
              </h6>

              <form onSubmit={handlePasswordChange}>
                <div className="mb-3">
                  <label className="profile-label page-muted">Current Password</label>
                  <div className="profile-password-wrap">
                    <input
                      type={showCurrent ? "text" : "password"}
                      className="form-control"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="Enter current password"
                    />
                    <button
                      type="button"
                      className="profile-password-eye"
                      onClick={() => setShowCurrent((p) => !p)}
                      aria-label="Toggle visibility"
                    >
                      <i className={`bi ${showCurrent ? "bi-eye-slash" : "bi-eye"}`} />
                    </button>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="profile-label page-muted">New Password</label>
                  <div className="profile-password-wrap">
                    <input
                      type={showNew ? "text" : "password"}
                      className="form-control"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter new password"
                    />
                    <button
                      type="button"
                      className="profile-password-eye"
                      onClick={() => setShowNew((p) => !p)}
                      aria-label="Toggle visibility"
                    >
                      <i className={`bi ${showNew ? "bi-eye-slash" : "bi-eye"}`} />
                    </button>
                  </div>
                </div>

                <div className="mb-4">
                  <label className="profile-label page-muted">Confirm New Password</label>
                  <div className="profile-password-wrap">
                    <input
                      type={showConfirm ? "text" : "password"}
                      className="form-control"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Re-enter new password"
                    />
                    <button
                      type="button"
                      className="profile-password-eye"
                      onClick={() => setShowConfirm((p) => !p)}
                      aria-label="Toggle visibility"
                    >
                      <i className={`bi ${showConfirm ? "bi-eye-slash" : "bi-eye"}`} />
                    </button>
                  </div>
                </div>

                <button type="submit" className="btn btn-primary w-100">
                  Update Password
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;