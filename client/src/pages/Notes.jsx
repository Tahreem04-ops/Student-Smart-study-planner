import { useState, useMemo } from 'react';
import useCrud from '../hooks/useCrud.js';
import Modal from '../components/Modal.jsx';

export default function Notes() {
  const { items, create, update, remove } = useCrud('/notes');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ title: '', content: '' });
  const [search, setSearch] = useState('');

  const filtered = useMemo(() =>
    items.filter((n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      (n.content || '').toLowerCase().includes(search.toLowerCase())
    ), [items, search]);

  const submit = async (e) => {
    e.preventDefault();
    if (editing) await update(editing, form); else await create(form);
    setOpen(false); setEditing(null); setForm({ title: '', content: '' });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between"><h2 className="text-xl font-bold text-navy">Notes</h2>
        <button className="btn-primary" onClick={() => { setEditing(null); setOpen(true); }}>+ New Note</button>
      </div>
      <input className="input" placeholder="🔍 Search notes…" value={search} onChange={(e) => setSearch(e.target.value)} />
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((n) => (
          <div key={n._id} className="card">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-navy">{n.title}</h3>
              <div className="flex gap-1">
                <button className="btn-ghost px-2 py-1" onClick={() => { setEditing(n._id); setForm(n); setOpen(true); }}>✏️</button>
                <button className="btn-ghost px-2 py-1 text-red-500" onClick={() => remove(n._id)}>🗑️</button>
              </div>
            </div>
            <p className="text-sm text-ink/70 whitespace-pre-wrap">{n.content}</p>
          </div>
        ))}
        {filtered.length === 0 && <p className="text-ink/60 col-span-full text-center py-10">No notes found.</p>}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit Note' : 'New Note'}>
        <form onSubmit={submit} className="space-y-3">
          <div><label className="label">Title</label><input className="input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
          <div><label className="label">Content</label><textarea className="input" rows="6" value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} /></div>
          <button className="btn-primary w-full">{editing ? 'Update' : 'Create'}</button>
        </form>
      </Modal>
    </div>
  );
}
