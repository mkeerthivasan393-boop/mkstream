import React from "react";
import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import AuthModal from "./components/AuthModal";
import ProtectedAdminRoute from "./components/ProtectedAdminRoute";

import Home from "./pages/Home";
import CategoryPage from "./pages/CategoryPage";
import SearchResultsPage from "./pages/SearchResultsPage";
import WatchPage from "./pages/WatchPage";

import AdminLogin from "./pages/admin/AdminLogin";
import AdminDashboard from "./pages/admin/AdminDashboard";
import AddNew from "./pages/admin/AddNew";
import ManageContent from "./pages/admin/ManageContent";
import Settings from "./pages/admin/Settings";
import Analytics from "./pages/admin/Analytics";
import TelegramBot from "./pages/admin/TelegramBot";
import Donation from "./pages/admin/Donation";

export default function App() {
  return (
    <Routes>
      <Route path="/admin/login" element={<AdminLogin />} />
      <Route
        path="/admin/*"
        element={
          <ProtectedAdminRoute>
            <AdminDashboard />
          </ProtectedAdminRoute>
        }
      >
        <Route index element={<AddNew />} />
        <Route path="manage" element={<ManageContent />} />
        <Route path="settings" element={<Settings />} />
        <Route path="analytics" element={<Analytics />} />
        <Route path="telegram" element={<TelegramBot />} />
        <Route path="donation" element={<Donation />} />
      </Route>

      <Route
        path="/*"
        element={
          <>
            <Header />
            <main className="min-h-screen">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/browse/:category" element={<CategoryPage />} />
                <Route path="/search" element={<SearchResultsPage />} />
                <Route path="/watch/:id" element={<WatchPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </main>
            <AuthModal />
            <footer className="border-t border-mk-line px-4 py-6 text-center text-xs text-white/30">
              © {new Date().getFullYear()} MK Stream. All rights reserved.
            </footer>
          </>
        }
      />
    </Routes>
  );
}

function NotFound() {
  return <div className="p-10 text-center text-white/40">Page not found.</div>;
}
