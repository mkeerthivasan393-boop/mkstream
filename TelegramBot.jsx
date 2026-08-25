import React, { useState } from "react";
import { fetchSettings, updateSettings } from "../../lib/api";
import { useEffect } from "react";

// Keeps the Telegram registration link current — either auto-generated from
// the bot's own function or manually pasted, per "to maintain the telegram
// link auto-registration link from telegram bot link or own function."
export default function TelegramBot() {
  const [botLink, setBotLink] = useState("");
  const [autoRegister, setAutoRegister] = useState(true);
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetchSettings().then((s) => {
      setBotLink(s.telegramBotLink ?? "");
      setAutoRegister(s.telegramAutoRegister ?? true);
    });
  }, []);

  async function save(e) {
    e.preventDefault();
    setStatus("Saving…");
    await updateSettings({ telegramBotLink: botLink, telegramAutoRegister: autoRegister });
    setStatus("Saved.");
  }

  return (
    <form onSubmit={save} className="max-w-lg space-y-4">
      <h1 className="font-display text-mk-gold text-lg">Telegram Bot</h1>
      <label className="block">
        <span className="block text-xs uppercase tracking-widest text-white/40 mb-1">Bot Link</span>
        <input value={botLink} onChange={(e) => setBotLink(e.target.value)} className="input" placeholder="https://t.me/your_bot" />
      </label>
      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" checked={autoRegister} onChange={(e) => setAutoRegister(e.target.checked)} />
        Auto-register new subscribers who join via this link
      </label>
      <button className="gold-btn px-4 py-2">Save</button>
      {status && <p className="text-mk-gold text-sm">{status}</p>}
    </form>
  );
}
