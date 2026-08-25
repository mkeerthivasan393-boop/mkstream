import React from "react";
import ContentCard from "./ContentCard";

// Responsive grid: 3 columns on mobile, 4 on tablet, 5+ on desktop, matching
// the "mobile grid 3x8, tablet 4x3, desktop 5x8" note.
export default function ContentGrid({ items, showProgress = false }) {
  if (!items?.length) {
    return <p className="text-white/40 text-sm px-4 py-8 text-center">Nothing here yet.</p>;
  }
  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4 px-4">
      {items.map((item) => (
        <ContentCard key={item.id} item={item} showProgress={showProgress} />
      ))}
    </div>
  );
}
