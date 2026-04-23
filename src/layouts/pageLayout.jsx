import { useEffect, useRef, useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import RoutePath from "@routes/routes";
import { toast } from "react-toastify";
import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "@features/ui/uiSlice";
import "./pageLayout.css";

const navClass = ({ isActive }) => (isActive ? "nav-item-link active" : "nav-item-link");

function PageLayout() {
  const [usersOpen, setUsersOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.ui.theme);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target)) {
        setProfileMenuOpen(false);
      }
    };

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setProfileMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeSidebarOnMobile = () => {
    if (window.innerWidth < 992) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className={`layout-shell ${theme === "dark" ? "dark-theme" : "light-theme"}`}>
      <aside className={`sidebar-panel ${sidebarOpen ? "open" : ""}`}>
        <div className="sidebar-logo-wrap">
          <img
            src="http://devdigital.exdnow.com/pak-fuel-sync/images/logo.png"
            alt="Logo"
            className="sidebar-logo"
          />
          <div className="sidebar-title">PAK FUEL SYNC</div>
        </div>

        <ul className="nav-list">
          <li>
            <NavLink to={RoutePath.DASHBOARD} className={navClass} onClick={closeSidebarOnMobile}>
              <i className="bi bi-grid me-2"></i>
              Dashboard
            </NavLink>
          </li>

          <li>
            <NavLink to={RoutePath.MAP_VIEW} className={navClass} onClick={closeSidebarOnMobile}>
              <i className="bi bi-map me-2"></i>
              Map View
            </NavLink>
          </li>

          <li>
            <NavLink to={RoutePath.ANALYTICS} className={navClass} onClick={closeSidebarOnMobile}>
              <i className="bi bi-graph-up me-2"></i>
              Analytics
            </NavLink>
          </li>

          <li>
            <NavLink to={RoutePath.STATIONS} className={navClass} onClick={closeSidebarOnMobile}>
              <i className="bi bi-building me-2"></i>
              Stations
            </NavLink>
          </li>

          <li>
            <button
              type="button"
              className={`users-toggle ${usersOpen ? "open" : ""}`}
              onClick={() => setUsersOpen(!usersOpen)}
              aria-expanded={usersOpen}
            >
              <div>
                <i className="bi bi-people me-2"></i>
                Users
              </div>
              <i className={`bi bi-chevron-down users-chevron ${usersOpen ? "open" : ""}`}></i>
            </button>

            <ul className={`users-submenu ${usersOpen ? "open" : ""}`}>
              <li>
                <NavLink to={RoutePath.USERS} className={navClass} onClick={closeSidebarOnMobile}>
                  <i className="bi bi-dot submenu-dot"></i>
                  Manage Users
                </NavLink>
              </li>
              <li>
                <NavLink to={RoutePath.ROLES} className={navClass} onClick={closeSidebarOnMobile}>
                  <i className="bi bi-dot submenu-dot"></i>
                  Roles
                </NavLink>
              </li>
            </ul>
          </li>
        </ul>
      </aside>

      {sidebarOpen && (
        <button
          type="button"
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-label="Close sidebar"
        ></button>
      )}

      <main className="content-panel">
        <div className="content-topbar">
          <button
            type="button"
            className="menu-toggle-btn"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle menu"
          >
            <i className="bi bi-list"></i>
          </button>

          <button
            type="button"
            className="topbar-theme-toggle"
            onClick={() => dispatch(toggleTheme())}
            aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
            title={theme === "light" ? "Dark theme" : "Light theme"}
          >
            <i className={`bi ${theme === "light" ? "bi-moon-stars" : "bi-sun"}`}></i>
          </button>

          <div className="topbar-profile-wrap" ref={profileMenuRef}>
            <button
              type="button"
              className="topbar-profile-trigger"
              onClick={() => setProfileMenuOpen((prev) => !prev)}
              aria-expanded={profileMenuOpen}
              aria-haspopup="true"
            >
              <span className="topbar-profile-user">
                <i className="bi bi-person-circle"></i>
                Admin
              </span>
              <i
                className={`bi bi-chevron-down topbar-profile-chevron ${
                  profileMenuOpen ? "open" : ""
                }`}
              ></i>
            </button>

            <div className={`topbar-profile-dropdown ${profileMenuOpen ? "open" : ""}`}>
              <button type="button" className="topbar-profile-item" onClick={() => navigate(RoutePath.PROFILE)}>
                <i className="bi bi-person"></i>
                Profile
              </button>
              <button
                type="button"
                className="topbar-profile-item danger"
                onClick={() => toast.info("Logging out...")}
              >
                <i className="bi bi-box-arrow-right"></i>
                Logout
              </button>
            </div>
          </div>
        </div>

        <div className="content-body">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default PageLayout;