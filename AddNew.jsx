import React, { useState } from "react";
import { categories, subcategories } from "../../lib/mockData";
import { upsertSeries } from "../../lib/api";

const SERVER_TYPES = ["Server A (VidHide)", "Server B (DoodStream)", "Server C (StreamTape)", "Custom"];
const LANGUAGE_TYPES = ["Original", "Dubbed"];

function emptyServer() {
  return { id: crypto.randomUUID(), type: SERVER_TYPES[0], value: "", status: "active" };
}

export default function AddNew() {
  const [category, setCategory] = useState("anime");
  const [subcategory, setSubcategory] = useState("");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [totalEpisodes, setTotalEpisodes] = useState(12);
  const [seasons, setSeasons] = useState(["Season 1"]);
  const [thumbnail, setThumbnail] = useState(null);
  const [scheduledAt, setScheduledAt] = useState("");

  // Per-episode upload block
  const [epNo, setEpNo] = useState(1);
  const [epTitle, setEpTitle] = useState("");
  const [epDescription, setEpDescription] = useState("");
  const [languageType, setLanguageType] = useState(LANGUAGE_TYPES[0]);
  const [servers, setServers] = useState([emptyServer(), emptyServer()]);
  const [subtitleLink, setSubtitleLink] = useState("");
  const [skipStart, setSkipStart] = useState("00:00:00");
  const [skipEnd, setSkipEnd] = useState("00:00:00");

  const [status, setStatus] = useState("");

  function updateServer(id, patch) {
    setServers((list) => list.map((s) => (s.id === id ? { ...s, ...patch } : s)));
  }
  function addServer() {
    setServers((list) => [...list, emptyServer()]);
  }
  function removeServer(id) {
    setServers((list) => list.filter((s) => s.id !== id));
  }

  async function submit(e) {
    e.preventDefault();
    setStatus("Uploading…");
    try {
      await upsertSeries({
        title,
        description,
        category,
        subcategory,
        total_episodes: totalEpisodes,
        seasons,
        thumbnail_name: thumbnail?.name ?? null,
        scheduled_at: scheduledAt || null,
        episode: {
          ep_no: epNo,
          title: epTitle,
          description: epDescription,
          language_type: languageType,
          servers,
          subtitle_link: subtitleLink,
          auto_skip: { start: skipStart, end: skipEnd }
        }
      });
      setStatus("Uploaded! Content is live (or queued if scheduled).");
    } catch (err) {
      setStatus(`Failed: ${err.message}`);
    }
  }

  return (
    <form onSubmit={submit} className="max-w-2xl space-y-5">
      <h1 className="font-display text-mk-gold text-lg">Add New Content</h1>

      <div className="grid sm:grid-cols-2 gap-3">
        <Field label="Select Category">
          <select value={category} onChange={(e) => { setCategory(e.target.value); setSubcategory(""); }} className="input">
            {categories.filter((c) => c.slug !== "all").map((c) => (
              <option key={c.slug} value={c.slug}>{c.label}</option>
            ))}
          </select>
        </Field>
        <Field label="Select Sub-Category">
          <select value={subcategory} onChange={(e) => setSubcategory(e.target.value)} className="input">
            <option value="">N/A</option>
            {(subcategories[category] ?? []).map((s) => (
              <option key={s.slug} value={s.slug}>{s.label}</option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Series Title">
        <input value={title} onChange={(e) => setTitle(e.target.value)} required className="input" placeholder="e.g. One-Punch Man Season 3" />
      </Field>

      <Field label="Description">
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} className="input" placeholder="Synopsis…" />
      </Field>

      <div className="grid sm:grid-cols-2 gap-3">
        <Field label="Total Episodes">
          <input type="number" min={1} value={totalEpisodes} onChange={(e) => setTotalEpisodes(Number(e.target.value))} className="input" />
        </Field>
        <Field label="Content Scheduling">
          <input type="datetime-local" value={scheduledAt} onChange={(e) => setScheduledAt(e.target.value)} className="input" />
        </Field>
      </div>

      <Field label="Seasons List">
        <div className="flex flex-wrap gap-2">
          {seasons.map((s, i) => (
            <span key={i} className="pill text-xs flex items-center gap-1">
              {s}
              <button type="button" onClick={() => setSeasons(seasons.filter((_, j) => j !== i))}>✕</button>
            </span>
          ))}
          <button
            type="button"
            onClick={() => setSeasons([...seasons, `Season ${seasons.length + 1}`])}
            className="pill text-xs"
          >
            + Add Season
          </button>
        </div>
      </Field>

      <Field label="Automated Thumbnail Upload">
        <label className="flex items-center justify-center border-2 border-dashed border-mk-line rounded-lg py-8 cursor-pointer hover:border-mk-gold text-white/50 text-sm">
          {thumbnail ? thumbnail.name : "Drag and drop, or click to choose a file"}
          <input type="file" accept="image/*" className="hidden" onChange={(e) => setThumbnail(e.target.files?.[0] ?? null)} />
        </label>
      </Field>

      <hr className="border-mk-line" />
      <h2 className="font-display text-mk-gold text-base">Episode Upload</h2>

      <div className="grid sm:grid-cols-2 gap-3">
        <Field label="Episode No.">
          <input type="number" min={1} value={epNo} onChange={(e) => setEpNo(Number(e.target.value))} className="input" />
        </Field>
        <Field label="Language Category">
          <select value={languageType} onChange={(e) => setLanguageType(e.target.value)} className="input">
            {LANGUAGE_TYPES.map((l) => <option key={l} value={l}>{l}</option>)}
          </select>
        </Field>
      </div>

      <Field label="Episode Title">
        <input value={epTitle} onChange={(e) => setEpTitle(e.target.value)} className="input" placeholder="e.g. The Escape" />
      </Field>
      <Field label="Episode Description">
        <textarea value={epDescription} onChange={(e) => setEpDescription(e.target.value)} rows={2} className="input" />
      </Field>

      <Field label="Server Management">
        <div className="space-y-2">
          {servers.map((s) => (
            <div key={s.id} className="grid sm:grid-cols-[160px_1fr_auto_auto] gap-2 items-start">
              <select value={s.type} onChange={(e) => updateServer(s.id, { type: e.target.value })} className="input">
                {SERVER_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
              <textarea
                value={s.value}
                onChange={(e) => updateServer(s.id, { value: e.target.value })}
                placeholder="Embed Code / Source URL"
                rows={2}
                className="input"
              />
              <div className="flex flex-col gap-1 text-xs">
                <label className="flex items-center gap-1">
                  <input type="radio" name={`status-${s.id}`} checked={s.status === "active"} onChange={() => updateServer(s.id, { status: "active" })} />
                  Active
                </label>
                <label className="flex items-center gap-1">
                  <input type="radio" name={`status-${s.id}`} checked={s.status === "broken"} onChange={() => updateServer(s.id, { status: "broken" })} />
                  Broken
                </label>
              </div>
              <button type="button" onClick={() => removeServer(s.id)} className="border border-mk-line rounded-lg px-2 py-1 text-xs h-fit hover:border-red-400 hover:text-red-400">
                Remove
              </button>
            </div>
          ))}
          <button type="button" onClick={addServer} className="pill text-xs">+ Add Server</button>
        </div>
      </Field>

      <Field label="Subtitle (text upload or link)">
        <input value={subtitleLink} onChange={(e) => setSubtitleLink(e.target.value)} className="input" placeholder="https://…/subtitle.srt" />
      </Field>

      <Field label="Auto-Skip Time Selector (intro/outro)">
        <div className="flex items-center gap-2">
          <input type="text" value={skipStart} onChange={(e) => setSkipStart(e.target.value)} className="input" placeholder="Start hh:mm:ss" />
          <span className="text-white/40">→</span>
          <input type="text" value={skipEnd} onChange={(e) => setSkipEnd(e.target.value)} className="input" placeholder="End hh:mm:ss" />
        </div>
      </Field>

      <button className="gold-btn w-full py-2.5 font-semibold tracking-wide">CONFIRM &amp; UPLOAD CONTENT</button>
      {status && <p className="text-sm text-mk-gold">{status}</p>}
    </form>
  );
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="block text-xs uppercase tracking-widest text-white/40 mb-1">{label}</span>
      {children}
    </label>
  );
}
