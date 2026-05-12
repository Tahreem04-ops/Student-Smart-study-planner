import { useState } from 'react';
import useCrud from '../hooks/useCrud.js';
import Modal from '../components/Modal.jsx';

export default function Exams() {
  const { items, create, update, remove } = useCrud('/exams');
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ subject: '', examDate: '', notes: '' });

  const submit = async (e) => {
    e.preventDefault();
    if (editing) await update(editing, form); else await create(form);
    setOpen(false); setEditing(null);
    setForm({ subject: '', examDate: '', notes: '' });
  };

  const sorted = [...items].sort((a, b) => new Date(a.examDate) - new Date(b.examDate));

  return (
    <div className="space-y-4">
      <div className="flex justify-between"><h2 className="text-xl font-bold text-navy">Exam Reminders</h2>
        <button className="btn-primary" onClick={() => { setEditing(null); setOpen(true); }}>+ Add Exam</button>
      </div>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {sorted.map((e) => {
          const days = Math.ceil((new Date(e.examDate) - new Date()) / 86400000);
          const passed = days < 0;
          return (
            <div key={e._id} className={`card border-l-4 ${passed ? 'border-gray-300 opacity-60' : days <= 3 ? 'border-warning' : 'border-steel'}`}>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold text-navy text-lg">{e.subject}</h3>
                  <p className="text-sm text-ink/70">{new Date(e.examDate).toDateString()}</p>
                </div>
                <div className="flex gap-1">
                  <button className="btn-ghost px-2 py-1" onClick={() => { setEditing(e._id); setForm({ ...e, examDate: e.examDate.slice(0, 10) }); setOpen(true); }}>✏️</button>
                  <button className="btn-ghost px-2 py-1 text-red-500" onClick={() => remove(e._id)}>🗑️</button>
                </div>
              </div>
              <div className="mt-3 text-3xl font-bold text-navy">
                {passed ? 'Done' : days === 0 ? 'Today!' : `${days} days`}
              </div>
              {e.notes && <p className="text-xs text-ink/60 mt-2 italic">{e.notes}</p>}
            </div>
          );
        })}
        {items.length === 0 && <p className="text-ink/60 col-span-full text-center py-10">No exams scheduled.</p>}
      </div>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit Exam' : 'New Exam'}>
        <form onSubmit={submit} className="space-y-3">
          <div><label className="label">Subject</label><input className="input" required value={form.subject} onChange={(ev) => setForm({ ...form, subject: ev.target.value })} /></div>
          <div><label className="label">Exam Date</label><input type="date" className="input" required value={form.examDate} onChange={(ev) => setForm({ ...form, examDate: ev.target.value })} /></div>
          <div><label className="label">Notes</label><textarea className="input" rows="2" value={form.notes} onChange={(ev) => setForm({ ...form, notes: ev.target.value })} /></div>
          <button className="btn-primary w-full">{editing ? 'Update' : 'Create'}</button>
        </form>
      </Modal>
    </div>
  );
}
