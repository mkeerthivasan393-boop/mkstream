import React, { useMemo, useState } from "react";
import Pagination from "./Pagination";

// Episode container: filter box, grid/list view toggle, and pagination —
// grouped in blocks of 100 for long-running shows, 10 for short ones, per
// the notes ("if 500 or 1000 episodes, 1-100, 100-200 ... if 20 or 30, show
// with thumbnail, pagination as 1-10, 11-20").
export default function EpisodeList({ episodes, activeEpNo, onSelect }) {
  const [filter, setFilter] = useState("");
  const [view, setView] = useState("list"); // "list" | "grid"
  const [blockIndex, setBlockIndex] = useState(0);

  const blockSize = episodes.length > 100 ? 100 : 10;
  const blocks = useMemo(() => {
    const out = [];
    for (let i = 0; i < episodes.length; i += blockSize) {
      out.push(episodes.slice(i, i + blockSize));
    }
    return out;
  }, [episodes, blockSize]);

  const currentBlock = blocks[blockIndex] || [];
  const filtered = currentBlock.filter(
    (ep) =>
      !filter.trim() ||
      ep.title.toLowerCase().includes(filter.toLowerCase()) ||
      String(ep.epNo).includes(filter)
  );

  return (
    <div className="panel p-3">
      <div className="flex items-center gap-2 mb-3">
        {blocks.length > 1 && (
          <select
            value={blockIndex}
            onChange={(e) => setBlockIndex(Number(e.target.value))}
            className="bg-black/60 border border-mk-line rounded-lg px-2 py-1.5 text-sm"
          >
            {blocks.map((b, i) => (
              <option key={i} value={i}>
                EPS {i * blockSize + 1} - {i * blockSize + b.length}
              </option>
            ))}
          </select>
        )}
        <input
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          placeholder="Filter episodes…"
          className="flex-1 bg-black/60 border border-mk-line rounded-lg px-3 py-1.5 text-sm outline-none focus:border-mk-gold"
        />
        <button
          aria-label="Toggle watched view"
          className="text-mk-gold border border-mk-line rounded-lg p-1.5"
          title="Show watched"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.5 12S6 5 12 5s9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z" />
            <circle cx="12" cy="12" r="3" strokeWidth={2} />
          </svg>
        </button>
        <button
          aria-label="Toggle grid view"
          onClick={() => setView(view === "list" ? "grid" : "list")}
          className="text-mk-gold border border-mk-line rounded-lg p-1.5"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4h6v6H4V4zM14 4h6v6h-6V4zM4 14h6v6H4v-6zM14 14h6v6h-6v-6z" />
          </svg>
        </button>
      </div>

      <div className={view === "grid" ? "grid grid-cols-2 sm:grid-cols-3 gap-2" : "space-y-2"}>
        {filtered.map((ep) => (
          <button
            key={ep.epNo}
            onClick={() => onSelect(ep)}
            className={`flex gap-3 text-left rounded-lg overflow-hidden border ${
              ep.epNo === activeEpNo ? "border-mk-gold bg-mk-panel2" : "border-mk-line hover:border-mk-goldDim"
            } ${view === "grid" ? "flex-col" : ""}`}
          >
            <div className="relative shrink-0">
              <img src={ep.thumbnail} alt="" className={view === "grid" ? "w-full h-20 object-cover" : "w-24 h-16 object-cover"} />
              <span className="absolute bottom-1 left-1 bg-black/70 text-[10px] px-1 rounded">EP {ep.epNo}</span>
            </div>
            <div className="p-2 min-w-0">
              <p className="text-sm font-medium truncate">{ep.title}</p>
              <p className="text-xs text-white/50 line-clamp-2">{ep.description}</p>
              <p className="text-[10px] text-white/30 mt-1">{ep.date}</p>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
