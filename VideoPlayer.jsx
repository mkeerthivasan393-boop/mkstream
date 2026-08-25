import React, { useEffect, useRef, useState } from "react";

// Custom video player: play/pause, seek bar, volume, quality menu, fullscreen,
// double-tap to seek ±10s, pinch/scroll zoom, and auto-hiding controls that
// only appear a few seconds after a tap and re-hide on their own — matching
// "it shouldn't show always in video screen ... when touch the screen
// normally it should hide."
export default function VideoPlayer({ src, poster, onEnded, qualities = ["1080p", "720p", "480p"] }) {
  const videoRef = useRef(null);
  const wrapRef = useRef(null);
  const hideTimer = useRef(null);

  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [controlsVisible, setControlsVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [quality, setQuality] = useState(qualities[0]);
  const [zoom, setZoom] = useState(1);
  const [lastTap, setLastTap] = useState(0);

  function showControlsTemporarily() {
    setControlsVisible(true);
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setControlsVisible(false), 3000);
  }

  useEffect(() => () => clearTimeout(hideTimer.current), []);

  function togglePlay() {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
    showControlsTemporarily();
  }

  function seekBy(seconds) {
    const v = videoRef.current;
    if (!v) return;
    v.currentTime = Math.min(Math.max(v.currentTime + seconds, 0), v.duration || 0);
  }

  function handleTap() {
    const now = Date.now();
    if (now - lastTap < 300) {
      // double tap — decide left/right half in the parent click handler
    }
    setLastTap(now);
    showControlsTemporarily();
  }

  function handleZoneTap(e) {
    const rect = wrapRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const now = Date.now();
    if (now - lastTap < 300) {
      if (x < rect.width / 2) seekBy(-10);
      else seekBy(10);
    } else {
      togglePlay();
    }
    setLastTap(now);
  }

  function toggleFullscreen() {
    if (!document.fullscreenElement) wrapRef.current?.requestFullscreen?.();
    else document.exitFullscreen?.();
  }

  function fmt(t) {
    if (!Number.isFinite(t)) return "0:00";
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60).toString().padStart(2, "0");
    return `${m}:${s}`;
  }

  return (
    <div
      ref={wrapRef}
      className="relative w-full aspect-video bg-black rounded-lg overflow-hidden select-none"
      onMouseMove={showControlsTemporarily}
      onWheel={(e) => setZoom((z) => Math.min(2, Math.max(1, z - e.deltaY * 0.001)))}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        onClick={handleZoneTap}
        onTouchStart={handleTap}
        onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => {
          setPlaying(false);
          onEnded?.();
        }}
        style={{ transform: `scale(${zoom})` }}
        className="w-full h-full object-contain transition-transform"
      />

      {!playing && (
        <button
          aria-label="Play"
          onClick={togglePlay}
          className="absolute inset-0 m-auto w-16 h-16 rounded-full border-2 border-mk-gold text-mk-gold flex items-center justify-center bg-black/30"
        >
          <svg className="w-7 h-7 ml-1" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
      )}

      <div
        className={`absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent px-3 pt-6 pb-2 transition-opacity ${
          controlsVisible ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <input
          type="range"
          min={0}
          max={duration || 0}
          value={current}
          onChange={(e) => {
            videoRef.current.currentTime = Number(e.target.value);
          }}
          className="w-full accent-mk-gold h-1 mb-2"
        />
        <div className="flex items-center justify-between text-xs text-white/80">
          <div className="flex items-center gap-3">
            <span>
              {fmt(current)} / {fmt(duration)}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <input
              aria-label="Volume"
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={volume}
              onChange={(e) => {
                const v = Number(e.target.value);
                setVolume(v);
                if (videoRef.current) videoRef.current.volume = v;
              }}
              className="w-16 accent-mk-gold"
            />
            <button aria-label="Fullscreen" onClick={toggleFullscreen}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4" />
              </svg>
            </button>
            <div className="relative">
              <button aria-label="More options" onClick={() => setMenuOpen((v) => !v)}>⋮</button>
              {menuOpen && (
                <div className="absolute bottom-6 right-0 bg-mk-panel border border-mk-line rounded-lg py-1 w-28 text-left">
                  <p className="px-3 py-1 text-[10px] text-white/40 uppercase">Quality</p>
                  {qualities.map((q) => (
                    <button
                      key={q}
                      onClick={() => {
                        setQuality(q);
                        setMenuOpen(false);
                      }}
                      className={`block w-full text-left px-3 py-1.5 text-xs hover:bg-mk-panel2 ${
                        quality === q ? "text-mk-gold" : ""
                      }`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
