import { useState } from 'react';
import useCrud from '../hooks/useCrud.js';
import Modal from '../components/Modal.jsx';

export default function Planner() {
  const { items, create, update, remove } = useCrud('/subjects');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ subjectName: '', studyTime: '', duration: 60, studyHours: 0, notes: '' });

  const submit = async (e) => {
    e.preventDefault();
    const body = { ...form, duration: Number(form.duration), studyHours: Number(form.studyHours) };
    if (editing) await update(editing, body); else await create(body);
    setOpen(false); setEditing(null);
    setForm({ subjectName: '', studyTime: '', duration: 60, studyHours: 0, notes: '' });
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold text-navy">Study Planner</h2>
        <button className="btn-primary" onClick={() => { setEditing(null); setOpen(true); }}>+ Add Subject</button>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {items.map((s) => (
          <div key={s._id} className="card">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold text-navy text-lg">{s.subjectName}</h3>
              <div className="flex gap-1">
                <button className="btn-ghost px-2 py-1" onClick={() => { setEditing(s._id); setForm(s); setOpen(true); }}>✏️</button>
                <button className="btn-ghost px-2 py-1 text-red-500" onClick={() => remove(s._id)}>🗑️</button>
              </div>
            </div>
            <div className="space-y-1 text-sm text-ink/70">
              <div>⏰ {s.studyTime || '—'}</div>
              <div>⏳ {s.duration || 0} min/day</div>
              <div>📚 Goal: {s.studyHours || 0} hrs</div>
              {s.notes && <p className="mt-2 text-xs italic">{s.notes}</p>}
            </div>
          </div>
        ))}
        {items.length === 0 && <p className="text-ink/60 col-span-full text-center py-10">No subjects yet. Add one to start planning!</p>}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit Subject' : 'Add Subject'}>
        <form onSubmit={submit} className="space-y-3">
          <div><label className="label">Subject Name</label><input className="input" required value={form.subjectName} onChange={(e) => setForm({ ...form, subjectName: e.target.value })} /></div>
          <div className="grid grid-cols-2 gap-3">
            <div><label className="label">Study Time</label><input className="input" placeholder="e.g. 7:00 PM" value={form.studyTime} onChange={(e) => setForm({ ...form, studyTime: e.target.value })} /></div>
            <div><label className="label">Duration (min)</label><input type="number" className="input" value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} /></div>
          </div>
          <div><label className="label">Daily Goal (hours)</label><input type="number" className="input" value={form.studyHours} onChange={(e) => setForm({ ...form, studyHours: e.target.value })} /></div>
          <div><label className="label">Notes</label><textarea className="input" rows="2" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} /></div>
          <button className="btn-primary w-full">{editing ? 'Update' : 'Add'}</button>
        </form>
      </Modal>
    </div>
  );
}
