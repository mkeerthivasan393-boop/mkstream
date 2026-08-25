import React from "react";

// Simple numeric pagination with Previous/Next, used on category pages,
// episode lists, and admin tables per the spec's "should have pagination".
export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).slice(0, 4);

  return (
    <div className="flex items-center justify-center gap-2 py-4 text-sm">
      <button
        disabled={page <= 1}
        onClick={() => onChange(page - 1)}
        className="pill disabled:opacity-30"
      >
        « Previous
      </button>
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={`pill ${p === page ? "pill-active" : ""}`}
        >
          {p}
        </button>
      ))}
      <button
        disabled={page >= totalPages}
        onClick={() => onChange(page + 1)}
        className="pill disabled:opacity-30"
      >
        Next »
      </button>
    </div>
  );
}
