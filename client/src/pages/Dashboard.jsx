import { useEffect, useState } from 'react';
import api from '../services/api';
import StatCard from '../components/StatCard.jsx';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Tooltip, PieChart, Pie, Cell, Legend } from 'recharts';

const COLORS = ['#27AE60', '#F39C12', '#2E75B6'];

export default function Dashboard() {
  const [data, setData] = useState({ tasks: [], exams: [], assignments: [], subjects: [] });

  useEffect(() => {
    Promise.all([
      api.get('/tasks'), api.get('/exams'),
      api.get('/assignments'), api.get('/subjects'),
    ]).then(([t, e, a, s]) =>
      setData({ tasks: t.data, exams: e.data, assignments: a.data, subjects: s.data }));
  }, []);

  const today = new Date().toDateString();
  const todayTasks = data.tasks.filter((t) => t.deadline && new Date(t.deadline).toDateString() === today);
  const upcomingExams = data.exams.filter((e) => new Date(e.examDate) >= new Date()).slice(0, 5);
  const pendingAssignments = data.assignments.filter((a) => a.status !== 'Submitted');

  const statusData = [
    { name: 'Completed', value: data.tasks.filter((t) => t.status === 'Completed').length },
    { name: 'In Progress', value: data.tasks.filter((t) => t.status === 'In Progress').length },
    { name: 'Pending', value: data.tasks.filter((t) => t.status === 'Pending').length },
  ];

  const subjectHours = data.subjects.map((s) => ({ name: s.subjectName, hours: s.studyHours || 0 }));

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Today's Tasks" value={todayTasks.length} icon="📌" accent="navy" />
        <StatCard label="Pending Assignments" value={pendingAssignments.length} icon="📝" accent="warning" />
        <StatCard label="Upcoming Exams" value={upcomingExams.length} icon="🎓" accent="steel" />
        <StatCard label="Completed Tasks" value={statusData[0].value} icon="✅" accent="success" />
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="card lg:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-navy">Study Hours by Subject</h3>
          </div>
          <div className="h-72">
            <ResponsiveContainer>
              <BarChart data={subjectHours.length ? subjectHours : [{ name: 'No data', hours: 0 }]}>
                <XAxis dataKey="name" stroke="#333" />
                <YAxis stroke="#333" />
                <Tooltip />
                <Bar dataKey="hours" fill="#2E75B6" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card">
          <h3 className="font-semibold text-navy mb-4">Task Status</h3>
          <div className="h-72">
            <ResponsiveContainer>
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" outerRadius={90}>
                  {statusData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip /><Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="card">
          <h3 className="font-semibold text-navy mb-4">Today's Study Tasks</h3>
          {todayTasks.length === 0 ? (
            <p className="text-ink/60 text-sm">No tasks for today. Enjoy! 🎉</p>
          ) : todayTasks.map((t) => (
            <div key={t._id} className="flex items-center justify-between py-2 border-b last:border-0">
              <div>
                <div className="font-medium">{t.title}</div>
                <div className="text-xs text-ink/60">{t.priority} priority</div>
              </div>
              <span className="badge bg-steel/10 text-steel">{t.status}</span>
            </div>
          ))}
        </div>
        <div className="card">
          <h3 className="font-semibold text-navy mb-4">Upcoming Exams</h3>
          {upcomingExams.length === 0 ? (
            <p className="text-ink/60 text-sm">No exams scheduled.</p>
          ) : upcomingExams.map((e) => {
            const days = Math.ceil((new Date(e.examDate) - new Date()) / 86400000);
            return (
              <div key={e._id} className="flex items-center justify-between py-2 border-b last:border-0">
                <div>
                  <div className="font-medium">{e.subject}</div>
                  <div className="text-xs text-ink/60">{new Date(e.examDate).toDateString()}</div>
                </div>
                <span className={`badge ${days <= 3 ? 'bg-warning/15 text-warning' : 'bg-success/15 text-success'}`}>
                  {days} day{days !== 1 ? 's' : ''}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
