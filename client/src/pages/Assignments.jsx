import { useState } from 'react';
import useCrud from '../hooks/useCrud.js';
import Modal from '../components/Modal.jsx';

const STATUS = ['Pending', 'Submitted', 'Late'];

export default function Assignments() {
  const { items, create, update, remove } = useCrud('/assignments');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ subject: '', title: '', submissionDate: '', status: 'Pending', notes: '' });

  const submit = async (e) => {
    e.preventDefault();
    if (editing) await update(editing, form); else await create(form);
    setOpen(false); setEditing(null);
    setForm({ subject: '', title: '', submissionDate: '', status: 'Pending', notes: '' });
  };

  const colors = { Pending: 'bg-warning/15 text-warning', Submitted: 'bg-success/15 text-success', Late: 'bg-red-100 text-red-700' };

  return (
    <div className="space-y-4">
      <div className="flex justify-between"><h2 className="text-xl font-bold text-navy">Assignments</h2>
        <button className="btn-primary" onClick={() => { setEditing(null); setOpen(true); }}>+ Add</button>
      </div>
      <div className="card overflow-x-auto">
        <table className="w-full text-sm">
          <thead><tr className="text-left text-ink/60 border-b">
            <th className="py-2">Subject</th><th>Title</th><th>Due</th><th>Status</th><th></th>
          </tr></thead>
          <tbody>
            {items.map((a) => (
              <tr key={a._id} className="border-b last:border-0 hover:bg-navy/5">
                <td className="py-3 font-medium">{a.subject}</td>
                <td>{a.title}</td>
                <td>{a.submissionDate ? new Date(a.submissionDate).toLocaleDateString() : '—'}</td>
                <td><span className={`badge ${colors[a.status]}`}>{a.status}</span></td>
                <td className="text-right">
                  <button className="btn-ghost px-2" onClick={() => { setEditing(a._id); setForm({ ...a, submissionDate: a.submissionDate?.slice(0,10) || '' }); setOpen(true); }}>✏️</button>
                  <button className="btn-ghost px-2 text-red-500" onClick={() => remove(a._id)}>🗑️</button>
                </td>
              </tr>
            ))}
            {items.length === 0 && <tr><td colSpan="5" className="py-10 text-center text-ink/60">No assignments yet.</td></tr>}
          </tbody>
        </table>
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit Assignment' : 'New Assignment'}>
        <form onSubmit={submit} className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Subject</label><input className="input" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} /></div>
            <div><label className="label">Title</label><input className="input" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Submission Date</label><input type="date" className="input" value={form.submissionDate} onChange={(e) => setForm({ ...form, submissionDate: e.target.value })} /></div>
            <div><label className="label">Status</label><select className="input" value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })}>{STATUS.map((s) => <option key={s}>{s}</option>)}</select></div>
          </div>
          <div><label className="label">Notes</label><textarea className="input" rows="2" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></div>
          <button className="btn-primary w-full">{editing ? 'Update' : 'Create'}</button>
        </form>
      </Modal>
    </div>
  );
}
