import React from "react";
import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const NAV = [
  { to: "/admin", label: "Add New", icon: "➕", end: true },
  { to: "/admin/manage", label: "Manage Content", icon: "📋" },
  { to: "/admin/settings", label: "Settings", icon: "⚙️" },
  { to: "/admin/analytics", label: "Analytics", icon: "📊" },
  { to: "/admin/telegram", label: "Telegram Bot", icon: "🤖" },
  { to: "/admin/donation", label: "Donation", icon: "💰" }
];

export default function AdminDashboard() {
  const { adminSignOut } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="flex flex-col lg:flex-row min-h-[80vh]">
      <aside className="lg:w-56 shrink-0 border-b lg:border-b-0 lg:border-r border-mk-line p-3">
        <p className="text-center font-display text-mk-gold text-sm uppercase tracking-widest mb-3">
          Admin Dashboard
        </p>
        <nav className="flex lg:flex-col gap-1 overflow-x-auto no-scrollbar">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center gap-2 px-3 py-2 rounded-lg text-sm whitespace-nowrap ${
                  isActive ? "bg-mk-gold text-mk-bg font-semibold" : "hover:bg-mk-panel2 text-white/80"
                }`
              }
            >
              <span>{item.icon}</span> {item.label}
            </NavLink>
          ))}
          <button
            onClick={() => {
              adminSignOut();
              navigate("/admin/login");
            }}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-red-400 hover:bg-mk-panel2 mt-2"
          >
            🚪 Log Out
          </button>
        </nav>
      </aside>
      <main className="flex-1 p-4">
        <Outlet />
      </main>
    </div>
  );
}
