import { useState } from "react";
import { Outlet } from "react-router-dom";
import { Menu } from "lucide-react";
import { Sidebar } from "./Sidebar";
import { ToastContainer } from "../ui/Toast";
import { useToast } from "../../hooks/useToast";
import "./AppLayout.scss";

export function AppLayout() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { toasts, removeToast } = useToast();

  return (
    <div className="app-layout">
      <Sidebar
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="app-main">
        {/* Mobile topbar */}
        <div className="app-topbar">
          <button
            className="topbar-menu-btn"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
          >
            <Menu size={20} />
          </button>
          <span className="topbar-logo">
            Career<span>AI</span>
          </span>
        </div>

        {/* Page content */}
        <div className="app-content">
          <Outlet />
        </div>
      </div>

      {/* Global toast notifications */}
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </div>
  );
}
