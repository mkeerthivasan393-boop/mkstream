import React from "react";

// Two modes: "video" lists quality options with file size (MB); "subtitle"
// lists available subtitle languages and downloads a .txt/.srt file.
export default function DownloadModal({ mode, episode, onClose }) {
  if (!mode || !episode) return null;
  const isVideo = mode === "video";
  const options = isVideo ? episode.downloads : episode.subtitles;

  function handleDownload(opt) {
    // Wire this to your real file/CDN URL once servers are connected —
    // this demo triggers a placeholder text file so the flow is testable end-to-end.
    const label = isVideo ? `${opt.quality} (${opt.sizeMb} MB)` : `${opt.language} subtitle (.${opt.format})`;
    const blob = new Blob([`Placeholder download: ${episode.title} — ${label}`], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = isVideo ? `${episode.title}-${opt.quality}.mp4.txt` : `${episode.title}-${opt.language}.${opt.format}`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <div className="relative panel w-full sm:max-w-sm p-4 sm:rounded-xl rounded-t-xl">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display text-mk-gold">
            {isVideo ? "Download Video" : "Download Subtitle"}
          </h3>
          <button onClick={onClose} className="text-white/60 hover:text-mk-gold">✕</button>
        </div>
        <div className="space-y-2">
          {options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleDownload(opt)}
              className="w-full flex items-center justify-between px-3 py-2 rounded-lg border border-mk-line hover:border-mk-gold"
            >
              <span>{isVideo ? opt.quality : opt.language}</span>
              <span className="text-xs text-white/50">{isVideo ? `${opt.sizeMb} MB` : opt.format.toUpperCase()}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
