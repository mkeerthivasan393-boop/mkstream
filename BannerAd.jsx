import React from "react";

// Small banner-ad slot. Placed below the header / above the Popular list on
// the homepage, at the very bottom of every page, and between the episode
// list and the description on the watch page — never overlapping content.
// Renders nothing if ads are disabled in the admin Settings.
export default function BannerAd({ slot = "generic", enabled = true }) {
  if (!enabled) return null;
  return (
    <div className="mx-4 my-3 border border-dashed border-mk-line rounded-lg py-3 text-center text-[11px] text-white/30" data-ad-slot={slot}>
      Ad space — {slot}
    </div>
  );
}
