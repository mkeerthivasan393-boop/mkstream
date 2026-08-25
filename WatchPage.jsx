import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { fetchRecommendations, fetchSeries, recordWatchProgress } from "../lib/api";
import { useAuth } from "../context/AuthContext";
import VideoPlayer from "../components/VideoPlayer";
import EpisodeList from "../components/EpisodeList";
import SeriesDetailCard from "../components/SeriesDetailCard";
import DownloadModal from "../components/DownloadModal";
import BannerAd from "../components/BannerAd";

// Sample video source so the player is testable without a real CDN yet.
const SAMPLE_SRC = "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4";

export default function WatchPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [series, setSeries] = useState(null);
  const [recs, setRecs] = useState([]);
  const [activeEp, setActiveEp] = useState(null);
  const [downloadMode, setDownloadMode] = useState(null); // "video" | "subtitle" | null

  const [autoplay, setAutoplay] = useState(true);
  const [autoSkip, setAutoSkip] = useState(true);
  const [autoNext, setAutoNext] = useState(true);
  const [langIndex, setLangIndex] = useState(0);
  const [serverIndex, setServerIndex] = useState(0);

  useEffect(() => {
    fetchSeries(id).then((s) => {
      setSeries(s);
      setActiveEp(s?.episodes?.[s.episodes.length - 1] ?? s?.episodes?.[0] ?? null);
    });
    fetchRecommendations(id).then(setRecs);
  }, [id]);

  if (!series || !activeEp) {
    return <div className="p-8 text-center text-white/40">Loading…</div>;
  }

  const epIndex = series.episodes.findIndex((e) => e.epNo === activeEp.epNo);
  const prevEp = series.episodes[epIndex - 1];
  const nextEp = series.episodes[epIndex + 1];

  function selectEpisode(ep) {
    setActiveEp(ep);
    if (user) recordWatchProgress(user.id ?? user.email, series.id, ep.epNo, 0);
  }

  function handleEnded() {
    if (autoNext && nextEp) selectEpisode(nextEp);
  }

  function goToSeries(newId) {
    navigate(`/watch/${newId}`);
  }

  return (
    <div className="px-4 pb-10 pt-3">
      <VideoPlayer
        key={activeEp.epNo}
        src={SAMPLE_SRC}
        poster={series.thumbnail}
        onEnded={handleEnded}
        qualities={activeEp.downloads.map((d) => d.quality)}
      />

      {/* Player toolbar: autoplay / auto-skip / prev / next / auto-next */}
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs mt-2 text-white/70">
        <Toggle label="Autoplay" value={autoplay} onChange={setAutoplay} />
        <Toggle label="Auto Skip" value={autoSkip} onChange={setAutoSkip} />
        <button
          disabled={!prevEp}
          onClick={() => prevEp && selectEpisode(prevEp)}
          className="flex items-center gap-1 disabled:opacity-30"
        >
          ⏮ Prev
        </button>
        <button
          disabled={!nextEp}
          onClick={() => nextEp && selectEpisode(nextEp)}
          className="flex items-center gap-1 disabled:opacity-30"
        >
          Next ⏭
        </button>
        <Toggle label="Auto Next" value={autoNext} onChange={setAutoNext} />
      </div>

      {/* Episode title, language / server selectors */}
      <div className="panel p-4 mt-3">
        <h1 className="font-display text-lg">
          {activeEp.epNo}. {activeEp.title}
        </h1>
        <div className="flex flex-wrap items-center gap-3 mt-2">
          <select
            value={langIndex}
            onChange={(e) => setLangIndex(Number(e.target.value))}
            className="bg-black/60 border border-mk-line rounded-lg px-3 py-1.5 text-sm"
          >
            {activeEp.languages.map((l, i) => (
              <option key={l} value={i}>
                {l}
              </option>
            ))}
          </select>
          <select
            value={serverIndex}
            onChange={(e) => setServerIndex(Number(e.target.value))}
            className="bg-black/60 border border-mk-line rounded-lg px-3 py-1.5 text-sm"
          >
            {activeEp.servers.map((s, i) => (
              <option key={s.label} value={i}>
                {s.label} ({s.quality})
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap gap-2 mt-3">
          <ActionButton label="Report" />
          <ActionButton label="Subtitle Download" onClick={() => setDownloadMode("subtitle")} />
          <ActionButton label="Download" onClick={() => setDownloadMode("video")} />
          <ActionButton
            label="Share"
            onClick={() => {
              if (navigator.share) navigator.share({ title: series.title, url: window.location.href });
              else navigator.clipboard?.writeText(window.location.href);
            }}
          />
        </div>

        <p className="text-sm text-white/60 mt-3">{activeEp.description}</p>
      </div>

      <div className="mt-4">
        <EpisodeList episodes={series.episodes} activeEpNo={activeEp.epNo} onSelect={selectEpisode} />
      </div>

      <BannerAd slot="watch-mid" />

      <SeriesDetailCard series={series} recommendations={recs.map((r) => ({ ...r, onClick: () => goToSeries(r.id) }))} />

      <DownloadModal mode={downloadMode} episode={activeEp} onClose={() => setDownloadMode(null)} />
    </div>
  );
}

function Toggle({ label, value, onChange }) {
  return (
    <button onClick={() => onChange(!value)} className="flex items-center gap-1">
      <span className={value ? "text-mk-gold" : "text-white/30"}>✓</span> {label}
    </button>
  );
}

function ActionButton({ label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="border border-mk-line rounded-lg px-3 py-1.5 text-xs hover:border-mk-gold hover:text-mk-gold"
    >
      {label}
    </button>
  );
}
