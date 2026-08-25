import React, { useState } from "react";
import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import MobileMenu from "./MobileMenu";
import CategoryTabs from "./CategoryTabs";
import { useAuth } from "../context/AuthContext";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const { user, setAuthModalOpen, isAdmin } = useAuth();

  return (
    <header className="sticky top-0 z-30 bg-gradient-to-b from-mk-goldDim/40 to-mk-bg border-b border-mk-line backdrop-blur">
      <div className="flex items-center gap-3 px-4 py-3">
        <button aria-label="Open menu" onClick={() => setMenuOpen(true)} className="md:hidden text-mk-gold">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Logo — returns to homepage */}
        <Link to="/" className="flex items-center gap-1 shrink-0">
          <span className="font-display font-bold text-lg text-mk-gold tracking-wide">MK</span>
          <span className="font-display text-lg text-white tracking-wide">Stream</span>
        </Link>

        {/* Search bar takes the space right of the logo when there's room */}
        <div className="hidden md:block flex-1 relative">
          <SearchBar />
        </div>
        <div className="flex-1 md:hidden" />

        <button
          aria-label="Search"
          onClick={() => setMobileSearchOpen((v) => !v)}
          className="md:hidden text-mk-gold"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
          </svg>
        </button>

        <button aria-label="Bookmarks" className="hidden sm:inline text-mk-gold">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-4-7 4V5z" />
          </svg>
        </button>

        <button
          aria-label="Account"
          onClick={() => setAuthModalOpen(true)}
          className="text-mk-gold"
        >
          {user ? (
            <span className="w-8 h-8 rounded-full bg-mk-gold text-mk-bg font-semibold flex items-center justify-center text-sm">
              {user.email?.[0]?.toUpperCase() ?? "U"}
            </span>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          )}
        </button>

        {/* Admin entry point — a compact, always-visible badge (not hidden on
            mobile) so the login page is reachable even without opening the
            hamburger menu, per the spec: "admin page icon or text ... should
            be show in header." */}
        <Link
          to={isAdmin ? "/admin" : "/admin/login"}
          aria-label={isAdmin ? "Go to admin dashboard" : "Admin login"}
          className="inline-flex items-center gap-1 border border-mk-gold text-mk-gold text-[11px] sm:text-xs px-2 sm:px-2.5 py-1 rounded whitespace-nowrap hover:bg-mk-gold hover:text-mk-bg transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 10-8 0v2" />
          </svg>
          <span className="hidden xs:inline">{isAdmin ? "admin" : "admin login"}</span>
        </Link>
      </div>

      {mobileSearchOpen && (
        <div className="md:hidden px-4 pb-3 relative">
          <SearchBar variant="full" onClose={() => setMobileSearchOpen(false)} />
        </div>
      )}

      <CategoryTabs />
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
