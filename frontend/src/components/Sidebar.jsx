import { NavLink, useNavigate } from "react-router";
import {
  StickyNote,
  Star,
  Trash,
  User,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronUp,
  LogOut,
} from "lucide-react";
import { showError } from "../utils/toast.jsx";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth.js";

const navItems = [
  {
    title: "Notes",
    icon: <StickyNote size={20} />,
    to: "/app",
  },
  {
    title: "Favorites",
    icon: <Star size={20} />,
    to: "/app/favorites",
  },
  {
    title: "Trash",
    icon: <Trash size={20} />,
    to: "/app/trash",
  },
];

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      setIsAccountOpen(false);
      setIsMobileOpen(false);
      navigate("/login", { replace: true });
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error("Logout failed:", error);
      }
      showError("Unable to sign out. Please check your connection and try again.");
    }
  };

  return (

    <>
      {/* Mobile Hamburger Button */}
      {!isMobileOpen && (
        <button
          type="button"
          onClick={() => setIsMobileOpen(true)}
          aria-label="Open sidebar"
          aria-expanded={isMobileOpen}
          className="fixed right-4 top-4 z-40 flex items-center justify-center border border-border bg-sidebar p-2 text-foreground shadow-md lg:hidden"
        >
          <Menu size={22} />
        </button>
      )}

      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={() => {
            setIsMobileOpen(false);
            setIsAccountOpen(false);
          }}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
      fixed inset-y-0 left-0 z-50
      flex h-dvh flex-col
      border-r border-border
      bg-sidebar text-foreground
      transition-all duration-300 ease-in-out

      w-64
      ${isCollapsed ? "lg:w-16" : "lg:w-64"}

      ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}

      lg:static lg:translate-x-0
    `}
      >
        {/* Sidebar Header */}
        <div className={`flex ${isCollapsed ? "justify-center" : ""} shrink-0 items-center justify-between gap-2 py-4 px-4 border-b border-border`}>

          <div
            className={`flex min-w-0 items-center gap-2
          whitespace-nowrap text-xl font-bold
          ${isCollapsed ? "lg:hidden" : ""}
        `}
          >
            <img
              className="h-10 w-10 shrink-0 object-contain transition-transform duration-200 hover:scale-105"
              src="/logo.webp"
              alt="Thinkboard"
            />
            Thinkboard
          </div>

          {/* Desktop Collapse Button */}
          <button
            type="button"
            onClick={() => {
              setIsCollapsed(!isCollapsed);
              setIsAccountOpen(false);
            }}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden shrink-0 text-muted-foreground hover:text-foreground lg:block"
          >
            {isCollapsed ? (
              <PanelLeftOpen size={20} />
            ) : (
              <PanelLeftClose size={20} />
            )}
          </button>

          {/* Mobile Close Button */}
          <button
            type="button"
            onClick={() => {
              setIsMobileOpen(false);
              setIsAccountOpen(false);
            }}
            aria-label="Close sidebar"
            className="shrink-0 p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground lg:hidden"
          >
            <X size={21} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="mt-1 flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto py-2">
          <div className="flex flex-col gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.title}
                to={item.to}
                end
                onClick={() => {
                  setIsMobileOpen(false);
                  setIsAccountOpen(false);
                }}
                title={isCollapsed ? item.title : undefined}
                className={({ isActive }) =>
                  `
                mx-2 flex items-center gap-3
                px-3 py-2.5
                text-base font-medium tracking-tight border-border text-muted-foreground
                transition-colors
                ${isCollapsed ? "lg:justify-center lg:px-2" : ""}
                ${isActive ? "bg-card border text-primary shadow-md" : "hover:text-white"}
              `
                }
              >
                {item.icon}

                <span
                  className={`
                whitespace-nowrap
                ${isCollapsed ? "lg:hidden" : ""}
              `}
                >
                  {item.title}
                </span>
              </NavLink>
            ))}
          </div>
        </nav>

        {/* Account Section */}
        <div className="relative mt-auto shrink-0 border-t border-border pt-1">

          {/* Account Dropdown */}
          {isAccountOpen && (
            <div
              className={`
            absolute bottom-full z-50 mb-2
            w-[calc(100%-1rem)] min-w-0
            border border-border bg-card p-2 shadow-xl
            ${isCollapsed ? "left-full ml-2 lg:w-60" : "left-2"}
            lg:${isCollapsed ? "left-full" : "left-0"}
          `}
            >
              <div className="flex items-center gap-3 border-b border-border px-2 py-3">

                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <User size={19} />
                </div>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-foreground">
                    {user?.name || "User"}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {user?.email || ""}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleLogout}
                className="mt-1 flex w-full items-center gap-3 px-3 py-2 text-sm text-red-400 transition-colors hover:bg-red-500/10"
              >
                <LogOut size={17} />
                Sign out
              </button>
            </div>
          )}

          {/* Account Button */}
          <button
            type="button"
            title={isCollapsed ? user?.name || "Account" : undefined}
            aria-expanded={isAccountOpen}
            onClick={() => setIsAccountOpen(!isAccountOpen)}
            className={`
          flex w-full items-center py-3
          text-sm font-medium transition-colors
          hover:bg-accent/50
          ${isCollapsed ? "lg:justify-center lg:px-0" : "gap-3 px-3"}
        `}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
              <User size={19} />
            </div>

            <span
              className={`
            min-w-0 flex-1 truncate text-left
            ${isCollapsed ? "lg:hidden" : ""}
          `}
            >
              {user?.name || "Account"}
            </span>

            <ChevronUp
              size={16}
              className={`
            shrink-0
            ${isCollapsed ? "lg:hidden" : ""}
          `}
            />
          </button>
        </div>
      </aside>
    </>

  );
}
