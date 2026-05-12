import { useState, useMemo } from 'react';
import useCrud from '../hooks/useCrud.js';
import Modal from '../components/Modal.jsx';

const PRIORITY = ['High', 'Medium', 'Low'];
const STATUS = ['Pending', 'In Progress', 'Completed'];

export default function Tasks() {
  const { items, create, update, remove } = useCrud('/tasks');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [filterPriority, setFilterPriority] = useState('All');
  const [form, setForm] = useState(empty());

  function empty() {
    return { title: '', description: '', deadline: '', priority: 'Medium', status: 'Pending' };
  }

  const filtered = useMemo(() => items.filter((t) =>
    t.title.toLowerCase().includes(search.toLowerCase()) &&
    (filterStatus === 'All' || t.status === filterStatus) &&
    (filterPriority === 'All' || t.priority === filterPriority)
  ), [items, search, filterStatus, filterPriority]);

  const submit = async (e) => {
    e.preventDefault();
    if (editing) await update(editing, form); else await create(form);
    setOpen(false); setEditing(null); setForm(empty());
  };

  const startEdit = (t) => {
    setEditing(t._id);
    setForm({ ...t, deadline: t.deadline ? t.deadline.slice(0, 10) : '' });
    setOpen(true);
  };

  const priorityColor = { High: 'bg-red-100 text-red-700', Medium: 'bg-warning/15 text-warning', Low: 'bg-success/15 text-success' };
  const statusColor = { Pending: 'bg-gray-100 text-gray-700', 'In Progress': 'bg-steel/15 text-steel', Completed: 'bg-success/15 text-success' };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-3 items-center justify-between">
        <h2 className="text-xl font-bold text-navy">Task Manager</h2>
        <button className="btn-primary" onClick={() => { setEditing(null); setForm(empty()); setOpen(true); }}>+ New Task</button>
      </div>

      <div className="card flex flex-wrap gap-3">
        <input className="input flex-1 min-w-[200px]" placeholder="Search tasks…" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select className="input w-40" value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)}>
          <option>All</option>{STATUS.map((s) => <option key={s}>{s}</option>)}
        </select>
        <select className="input w-40" value={filterPriority} onChange={(e) => setFilterPriority(e.target.value)}>
          <option>All</option>{PRIORITY.map((s) => <option key={s}>{s}</option>)}
        </select>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((t) => (
          <div key={t._id} className="card">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-navy">{t.title}</h3>
              <div className="flex gap-1">
                <button className="btn-ghost px-2 py-1" onClick={() => startEdit(t)}>✏️</button>
                <button className="btn-ghost px-2 py-1 text-red-500" onClick={() => remove(t._id)}>🗑️</button>
              </div>
            </div>
            <p className="text-sm text-ink/70 mb-3 min-h-[40px]">{t.description}</p>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className={`badge ${priorityColor[t.priority]}`}>{t.priority}</span>
              <span className={`badge ${statusColor[t.status]}`}>{t.status}</span>
              {t.deadline && <span className="badge bg-navy/10 text-navy">📅 {new Date(t.deadline).toLocaleDateString()}</span>}
            </div>
          </div>
        ))}
        {filtered.length === 0 && <p className="text-ink/60 col-span-full text-center py-10">No tasks found.</p>}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit Task' : 'New Task'}>
        <form onSubmit={submit} className="space-y-3">
          <div><label className="label">Title</label><input className="input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
          <div><label className="label">Description</label><textarea className="input" rows="3" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
          <div className="grid grid-cols-3 gap-3">
            <div><label className="label">Deadline</label><input type="date" className="input" value={form.deadline} onChange={(e) => setForm({ ...form, deadline: e.target.value })} /></div>
            <div><label className="label">Priority</label><select className="input" value={form.priority} onChange={(e) => setForm({ ...form, priority: e.target.value })}>{PRIORITY.map((p) => <option key={p}>{p}</option>)}</select></div>
            <div><label className="label">Status</label><select className="input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>{STATUS.map((p) => <option key={p}>{p}</option>)}</select></div>
          </div>
          <button className="btn-primary w-full">{editing ? 'Update' : 'Create'}</button>
        </form>
      </Modal>
    </div>
  );
}
