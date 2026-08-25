import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { search } from "../lib/api";

// Live search dropdown: top results with thumbnail/year/type/rating, plus a
// "View All" link, matching the notes ("show by the overlay ... show
// related content as well").
export default function SearchBar({ variant = "inline", onClose }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [open, setOpen] = useState(false);
  const boxRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    let active = true;
    if (!query.trim()) {
      setResults([]);
      return;
    }
    search(query).then((r) => active && setResults(r));
    return () => {
      active = false;
    };
  }, [query]);

  useEffect(() => {
    function onClickAway(e) {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickAway);
    return () => document.removeEventListener("mousedown", onClickAway);
  }, []);

  function goToSeries(id) {
    setOpen(false);
    setQuery("");
    navigate(`/watch/${id}`);
    onClose?.();
  }

  function viewAll() {
    setOpen(false);
    navigate(`/search?q=${encodeURIComponent(query)}`);
    onClose?.();
  }

  return (
    <div ref={boxRef} className={variant === "full" ? "w-full" : "w-full max-w-md"}>
      <div className="flex items-center bg-black/60 border border-mk-line rounded-lg px-3 py-2">
        <svg className="w-4 h-4 text-mk-gold mr-2 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z" />
        </svg>
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          onKeyDown={(e) => e.key === "Enter" && query.trim() && viewAll()}
          placeholder="Search"
          className="bg-transparent outline-none flex-1 text-sm placeholder-white/40"
        />
        {query && (
          <button aria-label="Clear search" onClick={() => setQuery("")} className="text-white/50 hover:text-mk-gold">
            ✕
          </button>
        )}
      </div>

      {open && results.length > 0 && (
        <div className="absolute z-40 mt-1 w-full max-w-md bg-mk-panel border border-mk-line rounded-lg shadow-xl overflow-hidden">
          {results.slice(0, 5).map((r) => (
            <button
              key={r.id}
              onClick={() => goToSeries(r.id)}
              className="w-full flex items-center gap-3 px-3 py-2 hover:bg-mk-panel2 text-left"
            >
              <img src={r.thumbnail} alt="" className="w-10 h-14 object-cover rounded" />
              <div className="min-w-0">
                <p className="text-sm font-medium truncate">{r.title}</p>
                <p className="text-xs text-white/50">
                  {r.startDate?.slice(0, 4)} · {r.format} · ★ {r.rating}
                </p>
              </div>
            </button>
          ))}
          <button onClick={viewAll} className="w-full text-center text-mk-gold text-sm font-semibold py-2 hover:bg-mk-panel2">
            VIEW ALL →
          </button>
        </div>
      )}
    </div>
  );
}
