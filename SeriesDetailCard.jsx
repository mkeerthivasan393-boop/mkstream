import React from "react";
import ContentGrid from "./ContentGrid";

export default function SeriesDetailCard({ series, recommendations, activeSeason, onSeasonChange }) {
  return (
    <div className="panel p-4 mt-4">
      <div className="flex gap-4">
        <img src={series.thumbnail} alt="" className="w-28 sm:w-36 rounded-lg object-cover shrink-0" />
        <div className="min-w-0">
          <h2 className="font-display text-lg sm:text-xl leading-tight">{series.title}</h2>
          <p className="text-sm italic text-white/50 mt-0.5">{series.nativeTitle}</p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            {series.genres.map((g) => (
              <span key={g} className="pill text-[11px] py-0.5 px-2">{g}</span>
            ))}
          </div>
          <div className="flex gap-2 mt-3">
            <button className="gold-btn px-3 py-1.5 text-sm">▶ Trailer</button>
            <button aria-label="Add to list" className="border border-mk-line rounded-lg px-3 py-1.5 text-sm hover:border-mk-gold">+</button>
          </div>
        </div>
      </div>

      <div className="flex gap-2 mt-3">
        <span className="border border-mk-line rounded-lg px-3 py-1 text-xs font-semibold text-mk-gold">AL</span>
        <span className="border border-mk-line rounded-lg px-3 py-1 text-xs font-semibold text-mk-gold">MAL</span>
      </div>

      <dl className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-sm mt-4">
        <Meta label="Official Site" value={series.officialSite || "—"} />
        <Meta label="Format" value={series.format} />
        <Meta label="Status" value={series.status} />
        <Meta label="Rating" value={`${series.rating}/100`} />
        <Meta label="Start Date" value={series.startDate} />
        <Meta label="End Date" value={series.endDate || "—"} />
        <Meta label="Episodes" value={series.totalEpisodes} />
        <Meta label="Duration" value={`${series.duration} min`} />
        <Meta label="Season" value={series.season} />
        <Meta label="Country" value={series.country} />
        <Meta label="Adult" value={series.adult ? "Yes" : "No"} />
        <Meta label="Studios" value={series.studios.join(", ")} />
      </dl>

      {series.seasons?.length > 1 && (
        <div className="mt-4">
          <h3 className="text-xs uppercase tracking-widest text-white/40 mb-2">Seasons</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {series.seasons.map((s) => (
              <button
                key={s}
                onClick={() => onSeasonChange?.(s)}
                className={`pill text-xs justify-center ${activeSeason === s ? "pill-active" : ""}`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {recommendations?.length > 0 && (
        <div className="mt-6 -mx-4">
          <h3 className="text-xs uppercase tracking-widest text-white/40 mb-2 px-4">Similar Recommended</h3>
          <ContentGrid items={recommendations} />
        </div>
      )}
    </div>
  );
}

function Meta({ label, value }) {
  return (
    <>
      <dt className="text-white/40">{label}:</dt>
      <dd className="text-white/90 font-medium">{value}</dd>
    </>
  );
}
