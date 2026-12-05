
import { useState } from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  FileText,
  Settings,
  LogOut,
  Menu,
  X,
  GraduationCap
} from "lucide-react";
import { useAdminAuth } from "./AdminAuthContext";

const navigation = [
  { label: "Dashboard", path: "/admin", icon: LayoutDashboard, end: true },
  { label: "Programs", path: "/admin/programs", icon: BookOpen },
  { label: "Pages & College Info", path: "/admin/pages", icon: FileText },
  { label: "Website Content", path: "/admin/settings", icon: Settings }
];

export default function AdminLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { admin, logout } = useAdminAuth();
  const navigate = useNavigate();

  async function handleLogout() {
  try {
    await logout();
    navigate("/", { replace: true });
  } catch (error) {
    console.error("Logout failed:", error);
    alert("Logout failed. Please try again.");
  }
}

  return (
    <div className="admin-shell">
      {menuOpen && (
        <button
          className="admin-mobile-backdrop"
          aria-label="Close navigation"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside className={`admin-sidebar ${menuOpen ? "open" : ""}`}>
        <div className="admin-brand">
          <div className="admin-brand-icon">
            <GraduationCap size={25} />
          </div>
          <div>
            <strong>College Admin</strong>
            <span>Website management</span>
          </div>
          <button
            className="admin-close-menu"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
          >
            <X size={21} />
          </button>
        </div>

        <p className="admin-nav-label">MAIN MENU</p>

        <nav className="admin-navigation">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.end}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `admin-nav-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="admin-sidebar-bottom">
          <div className="admin-user">
            <div className="admin-avatar">
              {(admin?.email || "A").charAt(0).toUpperCase()}
            </div>
            <div className="admin-user-info">
              <strong>Administrator</strong>
              <span>{admin?.email}</span>
            </div>
          </div>

          <button className="admin-logout-button" onClick={handleLogout}>
            <LogOut size={18} />
            Sign out
          </button>
        </div>
      </aside>

      <div className="admin-main">
        <header className="admin-topbar">
          <button
            className="admin-menu-toggle"
            onClick={() => setMenuOpen(true)}
            aria-label="Open navigation"
          >
            <Menu size={23} />
          </button>
          <div>
            <span className="admin-topbar-title">Website Administration</span>
            <span className="admin-topbar-subtitle">
              Manage your college website
            </span>
          </div>
        </header>

        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
