import { NavLink } from "react-router";
import {
  StickyNote,
  Star,
  Trash,
  User,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
} from "lucide-react";

import { useState } from "react";

const navItems = [
  {
    title: "Notes",
    icon: <StickyNote size={20} />,
    to: "/",
  },
  {
    title: "Favourite",
    icon: <Star size={20} />,
    to: "/favorites",
  },
  {
    title: "Trash",
    icon: <Trash size={20} />,
    to: "/trash",
  },
];

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  return (
    <>
      {/* Mobile Hamburger Button */}
      <button
        type="button"
        onClick={() => setIsMobileOpen(true)}
        aria-label="Open sidebar"
        className="fixed right-4 top-4 z-30 rounded-lg border border-border bg-sidebar p-2 text-foreground shadow-md lg:hidden"
      >
        <Menu size={22} />
      </button>

      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          onClick={() => setIsMobileOpen(false)}
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex h-screen flex-col
          border-r border-border bg-sidebar p-2 text-foreground
          transition-all duration-300 ease-in-out
          w-64
          ${isCollapsed ? "lg:w-15" : "lg:w-60"}
          ${isMobileOpen ? "translate-x-0" : "-translate-x-full"}
          lg:static lg:z-auto lg:translate-x-0
        `}
      >
        {/* Sidebar Header */}
        <div className="mb-6 flex items-center justify-between px-3 pt-3">
          <span
            className={`${isCollapsed ? "lg:hidden" : ""} whitespace-nowrap text-xl font-bold flex min-w-0 items-center gap-2`}
          >
            <span className="shrink-0 text-3xl font-bold text-primary">
              <img
                className="h-10 w-10 object-contain transition-transform duration-200 hover:scale-105"
                src="/logo.webp"
                alt="Thinkboard"
              />
            </span>
            Thinkboard
          </span>

          {/* Desktop Collapse Button */}
          <button
            type="button"
            onClick={() => setIsCollapsed(!isCollapsed)}
            aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            className="hidden text-muted-foreground  hover:text-foreground lg:block"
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
            onClick={() => setIsMobileOpen(false)}
            aria-label="Close sidebar"
            className="rounded-md p-1.5 text-muted-foreground hover:bg-accent hover:text-foreground lg:hidden"
          >
            <X size={21} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex flex-1 flex-col justify-between gap-2">

          <div className="flex flex-col gap-2">
            {navItems.map((item) => (
              <NavLink
                key={item.title}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setIsMobileOpen(false)}
                title={isCollapsed ? item.title : undefined}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-md px-3 py-1 text-base font-medium tracking-tight transition-colors
                  ${isCollapsed ? "lg:justify-center lg:px-2" : ""}
                  ${isActive
                    ? "bg-primary/20 "
                    : "hover:bg-primary/5"
                  }`
                }
              >
                {item.icon}

                <span
                  className={`${isCollapsed ? "lg:hidden" : ""} whitespace-nowrap`}
                >
                  {item.title}
                </span>
              </NavLink>
            ))}
          </div>

          {/* Account */}
          <button
            type="button"
            title={isCollapsed ? "Account" : undefined}
            onClick={() => setIsMobileOpen(false)}
            className={`flex items-center gap-3 rounded-md px-3 py-2 text-base font-medium transition-colors hover:bg-primary/5
              ${isCollapsed ? "lg:justify-center lg:px-2" : ""}`}
          >
            <User size={20} />

            <span className={`${isCollapsed ? "lg:hidden" : ""}`}>
              Account
            </span>
          </button>

        </nav>
      </aside>
    </>
  );
}
