import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// Auto-rotating "Popular" banner. Shows a short queue of series (continue-
// watching entries first, falling back to trending) with dot pagination and
// swipe/arrow navigation, matching the notes: "single series slideshow ...
// can show 3 series which has leaved from the last viewed series, swipe
// right to left."
export default function PopularSlideshow({ items }) {
  const [index, setIndex] = useState(0);
  const navigate = useNavigate();
  const slides = items.slice(0, 3);

  useEffect(() => {
    if (slides.length < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), 6000);
    return () => clearInterval(t);
  }, [slides.length]);

  if (!slides.length) return null;
  const current = slides[index];

  function swipe(dir) {
    setIndex((i) => (i + dir + slides.length) % slides.length);
  }

  return (
    <div className="relative mx-4 mt-3 rounded-xl overflow-hidden border border-mk-line group">
      <div
        className="relative h-48 sm:h-64 lg:h-80 cursor-pointer"
        onClick={() => navigate(`/watch/${current.id}`)}
      >
        <img src={current.thumbnail} alt={current.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-mk-gold text-xs uppercase tracking-widest mb-1">Popular</p>
          <h3 className="font-display text-lg sm:text-2xl font-semibold line-clamp-1">{current.title}</h3>
        </div>
      </div>

      {slides.length > 1 && (
        <>
          <button
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              swipe(-1);
            }}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            ‹
          </button>
          <button
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              swipe(1);
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 rounded-full p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            ›
          </button>
          <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1.5">
            {slides.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to slide ${i + 1}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setIndex(i);
                }}
                className={`w-1.5 h-1.5 rounded-full ${i === index ? "bg-mk-gold w-4" : "bg-white/40"} transition-all`}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
