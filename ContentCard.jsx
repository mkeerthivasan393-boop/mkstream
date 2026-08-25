import React from "react";
import { Link } from "react-router-dom";

// Grid card used everywhere content is listed: thumbnail, title, current
// episode/total, rating, and an optional continue-watching progress bar.
export default function ContentCard({ item, showProgress = false }) {
  return (
    <Link to={`/watch/${item.id}`} className="group block">
      <div className="relative aspect-[3/4.2] rounded-lg overflow-hidden border border-mk-line">
        <img
          src={item.thumbnail}
          alt={item.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {item.format && (
          <span className="absolute top-1.5 left-1.5 bg-black/70 text-[10px] px-1.5 py-0.5 rounded text-mk-gold">
            {item.format}
          </span>
        )}
        {typeof item.rating === "number" && (
          <span className="absolute top-1.5 right-1.5 bg-black/70 text-[10px] px-1.5 py-0.5 rounded text-mk-gold">
            ★ {item.rating}
          </span>
        )}
        {showProgress && item.continueWatching && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-black/60">
            <div className="h-full bg-mk-gold" style={{ width: `${item.continueWatching.progress}%` }} />
          </div>
        )}
      </div>
      <p className="mt-1.5 text-xs sm:text-sm font-medium text-white/90 group-hover:text-mk-gold line-clamp-2">
        {item.title}
      </p>
      {item.totalEpisodes ? (
        <p className="text-[11px] text-white/40">{item.totalEpisodes} Ep</p>
      ) : null}
    </Link>
  );
}
