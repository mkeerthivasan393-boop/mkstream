import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { categories, subcategories } from "../lib/mockData";

// Half-page slide-down overlay menu. Selecting a leaf option (one with no
// sub-options) navigates and auto-closes the menu, per the notes: "after
// entered that page the menu should be closed automatically."
export default function MobileMenu({ open, onClose }) {
  const [expanded, setExpanded] = useState(null);
  const navigate = useNavigate();

  if (!open) return null;

  function go(path) {
    navigate(path);
    onClose();
  }

  return (
    <div className="fixed inset-0 z-50 flex flex-col">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div className="relative bg-mk-panel border-b border-mk-line h-1/2 min-h-[360px] overflow-y-auto animate-[fadeIn_0.15s_ease-out]">
        <div className="flex items-center justify-between px-4 py-3 border-b border-mk-line">
          <button aria-label="Back to home" onClick={() => go("/")} className="text-mk-gold">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l9-9 9 9M4 10v10a1 1 0 001 1h4a1 1 0 001-1v-4h4v4a1 1 0 001 1h4a1 1 0 001-1V10" />
            </svg>
          </button>
          <span className="font-display text-mk-gold tracking-wide">MK Stream</span>
          <button aria-label="Close menu" onClick={onClose} className="text-mk-gold text-xl leading-none">
            ✕
          </button>
        </div>

        <nav className="p-2">
          {categories.map((c) => {
            const subs = subcategories[c.slug];
            const isOpen = expanded === c.slug;
            return (
              <div key={c.slug}>
                <button
                  onClick={() =>
                    subs ? setExpanded(isOpen ? null : c.slug) : go(c.slug === "all" ? "/" : `/browse/${c.slug}`)
                  }
                  className="w-full flex items-center justify-between px-3 py-3 rounded-lg hover:bg-mk-panel2 text-left"
                >
                  <span>{c.label}</span>
                  {subs && (
                    <span className={`transition-transform ${isOpen ? "rotate-180" : ""}`}>⌄</span>
                  )}
                </button>
                {subs && isOpen && (
                  <div className="pl-6 pb-2">
                    {subs.map((s) => (
                      <button
                        key={s.slug}
                        onClick={() => go(`/browse/${c.slug}?sub=${s.slug}`)}
                        className="block w-full text-left px-3 py-2 text-sm text-white/70 hover:text-mk-gold"
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
          <div className="border-t border-mk-line mt-2 pt-2">
            <button onClick={() => go("/admin/login")} className="w-full text-left px-3 py-3 rounded-lg hover:bg-mk-panel2 text-mk-gold">
              Admin
            </button>
          </div>
        </nav>
      </div>
    </div>
  );
}
