import React, { useEffect, useState } from "react";
import { fetchSettings, updateSettings } from "../../lib/api";

// Donation is entirely admin-controlled: an on/off switch, and a QR code /
// payment link users scan if they choose to give. When disabled it's
// completely hidden from public view.
export default function Donation() {
  const [enabled, setEnabled] = useState(true);
  const [qrFile, setQrFile] = useState(null);
  const [payLink, setPayLink] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetchSettings().then((s) => {
      setEnabled(s.donationEnabled ?? true);
      setPayLink(s.donationLink ?? "");
    });
  }, []);

  async function save(e) {
    e.preventDefault();
    setStatus("Saving…");
    await updateSettings({ donationEnabled: enabled, donationLink: payLink, qrFileName: qrFile?.name ?? null });
    setStatus("Saved.");
  }

  return (
    <form onSubmit={save} className="max-w-lg space-y-4">
      <h1 className="font-display text-mk-gold text-lg">Donation</h1>

      <label className="flex items-center justify-between panel p-4">
        <span>Show donate option to visitors</span>
        <button
          type="button"
          onClick={() => setEnabled((v) => !v)}
          className={`w-10 h-5 rounded-full relative transition-colors ${enabled ? "bg-mk-gold" : "bg-mk-line"}`}
        >
          <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-mk-bg transition-transform ${enabled ? "translate-x-5" : "translate-x-0.5"}`} />
        </button>
      </label>

      <label className="block">
        <span className="block text-xs uppercase tracking-widest text-white/40 mb-1">Payment / donation link</span>
        <input value={payLink} onChange={(e) => setPayLink(e.target.value)} className="input" placeholder="https://…" />
      </label>

      <label className="block">
        <span className="block text-xs uppercase tracking-widest text-white/40 mb-1">Donation QR code</span>
        <label className="flex items-center justify-center border-2 border-dashed border-mk-line rounded-lg py-6 cursor-pointer hover:border-mk-gold text-white/50 text-sm">
          {qrFile ? qrFile.name : "Upload a QR code image"}
          <input type="file" accept="image/*" className="hidden" onChange={(e) => setQrFile(e.target.files?.[0] ?? null)} />
        </label>
      </label>

      <button className="gold-btn px-4 py-2">Save</button>
      {status && <p className="text-mk-gold text-sm">{status}</p>}
    </form>
  );
}
