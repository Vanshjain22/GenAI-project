import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  MessageSquare,
  Mail,
  Map,
  Briefcase,
  Sparkles,
  LogOut,
} from "lucide-react";
import { useAuth } from "../../features/auth/hooks/useAuth";
import "./Sidebar.scss";

const NAV_ITEMS = [
  {
    section: "Overview",
    items: [
      { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    ],
  },
  {
    section: "AI Tools",
    items: [
      { to: "/resume", icon: FileText, label: "Resume Builder" },
      { to: "/interview", icon: MessageSquare, label: "Interview Prep" },
      { to: "/cover-letter", icon: Mail, label: "Cover Letter" },
      { to: "/career-roadmap", icon: Map, label: "Career Roadmap" },
      { to: "/job-match", icon: Briefcase, label: "Job Match" },
    ],
  },
];

export function Sidebar({ mobileOpen, onCloseMobile }) {
  const { user, handleLogout } = useAuth();
  const navigate = useNavigate();

  const handleLogoutClick = async () => {
    try {
      navigate("/");
      await handleLogout();
    } catch {
      navigate("/");
    }
  };

  const getInitials = (username) => {
    if (!username) return "U";
    return username.slice(0, 2).toUpperCase();
  };

  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`sidebar-mobile-overlay ${mobileOpen ? "visible" : ""}`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />

      <aside className={`app-sidebar ${mobileOpen ? "mobile-open" : ""}`} aria-label="Main navigation">
        {/* Logo */}
        <div className="sidebar-top">
          <NavLink to="/dashboard" className="sidebar-logo" onClick={onCloseMobile}>
            <div className="logo-icon" style={{ overflow: "visible", position: "relative" }}>
              <style dangerouslySetInnerHTML={{__html: `
                @keyframes spinAtom1 {
                  0% { transform: rotateX(60deg) rotateY(0deg) rotateZ(0deg); }
                  100% { transform: rotateX(60deg) rotateY(360deg) rotateZ(360deg); }
                }
                @keyframes spinAtom2 {
                  0% { transform: rotateX(-60deg) rotateY(360deg) rotateZ(360deg); }
                  100% { transform: rotateX(-60deg) rotateY(0deg) rotateZ(0deg); }
                }
                @keyframes pulseAtomCore {
                  0%, 100% { transform: scale(0.8); opacity: 0.8; }
                  50% { transform: scale(1.25); opacity: 1; }
                }
              `}} />
              <div style={{ position: "relative", width: "18px", height: "18px", perspective: "400px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {/* Orbit 1 */}
                <div style={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  border: "1.5px solid #ffffff",
                  borderRadius: "50%",
                  animation: "spinAtom1 3.5s linear infinite",
                  transformStyle: "preserve-3d",
                  opacity: 0.85,
                }} />
                {/* Orbit 2 */}
                <div style={{
                  position: "absolute",
                  width: "100%",
                  height: "100%",
                  border: "1.5px dashed #ffffff",
                  borderRadius: "50%",
                  animation: "spinAtom2 4.5s linear infinite",
                  transformStyle: "preserve-3d",
                  opacity: 0.85,
                }} />
                {/* Core */}
                <div style={{
                  position: "absolute",
                  width: "6px",
                  height: "6px",
                  background: "#ffffff",
                  borderRadius: "50%",
                  boxShadow: "0 0 6px #ffffff, 0 0 12px #ffffff",
                  animation: "pulseAtomCore 1.2s ease-in-out infinite",
                }} />
              </div>
            </div>
            <span className="logo-text">
              Career<span>AI</span>
            </span>
          </NavLink>
        </div>

        {/* Navigation */}
        <nav className="sidebar-nav">
          {NAV_ITEMS.map((section) => (
            <div key={section.section}>
              <span className="nav-section-label">{section.section}</span>
              {section.items.map(({ to, icon: Icon, label }) => (
                <NavLink
                  key={to}
                  to={to}
                  className={({ isActive }) => `nav-item ${isActive ? "active" : ""}`}
                  onClick={onCloseMobile}
                >
                  <span className="nav-icon">
                    <Icon size={18} />
                  </span>
                  {label}
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        {/* User + Logout */}
        <div className="sidebar-bottom">
          {user && (
            <div className="user-info">
              <div className="user-avatar">{getInitials(user.username)}</div>
              <div className="user-details">
                <div className="user-name">{user.username}</div>
                <div className="user-email">{user.email}</div>
              </div>
            </div>
          )}
          <button
            className="sidebar-logout-btn"
            onClick={handleLogoutClick}
            aria-label="Log out"
          >
            <LogOut size={18} />
            Log Out
          </button>

          <div className="sidebar-watermark">
            &copy; 2026 CareerAI &bull; Built by Vansh Jain
          </div>
        </div>
      </aside>
    </>
  );
}
