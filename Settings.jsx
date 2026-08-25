import React, { useEffect, useState } from "react";
import { fetchSettings, updateSettings } from "../../lib/api";

// Covers ad management (banner placement is fixed by design; this toggles
// whether ads render at all) and general site preferences.
export default function Settings() {
  const [settings, setSettings] = useState(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetchSettings().then(setSettings);
  }, []);

  if (!settings) return <p className="text-white/40">Loading…</p>;

  async function save(patch) {
    const next = { ...settings, ...patch };
    setSettings(next);
    setStatus("Saving…");
    await updateSettings(patch);
    setStatus("Saved.");
    setTimeout(() => setStatus(""), 1200);
  }

  return (
    <div className="max-w-xl space-y-6">
      <h1 className="font-display text-mk-gold text-lg">Settings</h1>

      <section className="panel p-4 space-y-3">
        <h2 className="text-sm uppercase tracking-widest text-white/40">Ad Management</h2>
        <ToggleRow
          label="Show banner ads sitewide"
          value={settings.adsEnabled ?? true}
          onChange={(v) => save({ adsEnabled: v })}
        />
        <p className="text-xs text-white/40">
          Banner slots appear below the header, above the popular list, at the page bottom,
          and between the episode list and description on the watch page.
        </p>
      </section>

      <section className="panel p-4 space-y-3">
        <h2 className="text-sm uppercase tracking-widest text-white/40">Player Defaults</h2>
        <ToggleRow label="Autoplay next episode" value={settings.autoplayDefault ?? true} onChange={(v) => save({ autoplayDefault: v })} />
        <ToggleRow label="Auto-skip intro/outro" value={settings.autoSkipDefault ?? true} onChange={(v) => save({ autoSkipDefault: v })} />
      </section>

      <section className="panel p-4 space-y-3">
        <h2 className="text-sm uppercase tracking-widest text-white/40">Web Functions</h2>
        <ToggleRow label="Auto SEO metadata updates" value={settings.autoSeo ?? true} onChange={(v) => save({ autoSeo: v })} />
        <ToggleRow label="Lazy-load images and grids" value={settings.lazyLoading ?? true} onChange={(v) => save({ lazyLoading: v })} />
      </section>

      {status && <p className="text-mk-gold text-sm">{status}</p>}
    </div>
  );
}

function ToggleRow({ label, value, onChange }) {
  return (
    <label className="flex items-center justify-between text-sm">
      <span>{label}</span>
      <button
        type="button"
        onClick={() => onChange(!value)}
        className={`w-10 h-5 rounded-full transition-colors relative ${value ? "bg-mk-gold" : "bg-mk-line"}`}
      >
        <span
          className={`absolute top-0.5 w-4 h-4 rounded-full bg-mk-bg transition-transform ${
            value ? "translate-x-5" : "translate-x-0.5"
          }`}
        />
      </button>
    </label>
  );
}

export { ToggleRow };
