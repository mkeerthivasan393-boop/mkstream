import React, { useEffect, useState } from "react";
import { deleteSeries, fetchByCategory } from "../../lib/api";
import Pagination from "../../components/Pagination";

const PER_PAGE = 10;

// Create/Upload happens on the "Add New" page; this page covers the other
// two admin operations — Edit (alters fields, doesn't remove content) and
// Delete (removes the selected item only).
export default function ManageContent() {
  const [page, setPage] = useState(1);
  const [result, setResult] = useState({ items: [], total: 0 });
  const [editing, setEditing] = useState(null);

  async function load() {
    const r = await fetchByCategory("all", null, page, PER_PAGE);
    setResult(r);
  }
  useEffect(() => {
    load();
  }, [page]);

  async function handleDelete(item) {
    if (!confirm(`Delete "${item.title}"? This cannot be undone.`)) return;
    await deleteSeries(item.id);
    load();
  }

  const totalPages = Math.max(1, Math.ceil(result.total / PER_PAGE));

  return (
    <div>
      <h1 className="font-display text-mk-gold text-lg mb-4">Manage Content</h1>
      <div className="panel overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-mk-panel2 text-white/50 text-xs uppercase">
            <tr>
              <th className="text-left px-3 py-2">Title</th>
              <th className="text-left px-3 py-2 hidden sm:table-cell">Category</th>
              <th className="text-left px-3 py-2 hidden sm:table-cell">Episodes</th>
              <th className="text-right px-3 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {result.items.map((item) => (
              <tr key={item.id} className="border-t border-mk-line">
                <td className="px-3 py-2 flex items-center gap-2">
                  <img src={item.thumbnail} alt="" className="w-8 h-11 object-cover rounded" />
                  <span className="line-clamp-1">{item.title}</span>
                </td>
                <td className="px-3 py-2 hidden sm:table-cell capitalize">{item.category}</td>
                <td className="px-3 py-2 hidden sm:table-cell">{item.totalEpisodes}</td>
                <td className="px-3 py-2 text-right space-x-2">
                  <button onClick={() => setEditing(item)} className="text-mk-gold hover:underline">Edit</button>
                  <button onClick={() => handleDelete(item)} className="text-red-400 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Pagination page={page} totalPages={totalPages} onChange={setPage} />

      {editing && <EditModal item={editing} onClose={() => setEditing(null)} onSaved={load} />}
    </div>
  );
}

function EditModal({ item, onClose, onSaved }) {
  const [title, setTitle] = useState(item.title);
  const [description, setDescription] = useState(item.description ?? "");
  const [status, setStatus] = useState("");

  async function save(e) {
    e.preventDefault();
    setStatus("Saving…");
    const { upsertSeries } = await import("../../lib/api");
    await upsertSeries({ ...item, title, description });
    setStatus("Saved.");
    onSaved();
    setTimeout(onClose, 500);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/70" onClick={onClose} />
      <form onSubmit={save} className="relative panel w-full max-w-md p-5 space-y-3">
        <div className="flex justify-between items-center">
          <h2 className="font-display text-mk-gold">Edit Content</h2>
          <button type="button" onClick={onClose}>✕</button>
        </div>
        <input value={title} onChange={(e) => setTitle(e.target.value)} className="input" />
        <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} className="input" />
        <button className="gold-btn w-full py-2">Save Changes</button>
        {status && <p className="text-mk-gold text-sm">{status}</p>}
      </form>
    </div>
  );
}
