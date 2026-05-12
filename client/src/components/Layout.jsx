import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

const links = [
  { to: '/', label: 'Dashboard', icon: '🏠', end: true },
  { to: '/planner', label: 'Planner', icon: '📅' },
  { to: '/tasks', label: 'Tasks', icon: '✅' },
  { to: '/assignments', label: 'Assignments', icon: '📝' },
  { to: '/exams', label: 'Exams', icon: '🎓' },
  { to: '/notes', label: 'Notes', icon: '🗒️' },
  { to: '/pomodoro', label: 'Pomodoro', icon: '⏱️' },
  { to: '/profile', label: 'Profile', icon: '👤' },
];

export default function Layout() {
  const { user, logout } = useAuth();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside className={`fixed lg:static z-40 inset-y-0 left-0 w-64 bg-navy text-white p-5 transform transition-transform
        ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}>
        <div className="flex items-center gap-3 mb-8">
          <div className="w-10 h-10 rounded-xl bg-steel grid place-items-center font-bold">SP</div>
          <div>
            <div className="font-bold text-lg leading-tight">StudyPlanner</div>
            <div className="text-xs text-white/60">Plan • Focus • Achieve</div>
          </div>
        </div>
        <nav className="space-y-1">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end}
              onClick={() => setOpen(false)}
              className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}>
              <span className="text-lg">{l.icon}</span>{l.label}
            </NavLink>
          ))}
        </nav>
        <div className="absolute bottom-5 left-5 right-5">
          <button onClick={() => { logout(); nav('/login'); }}
            className="w-full btn bg-white/10 text-white hover:bg-white/20">Logout</button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 lg:ml-0 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 bg-white/80 backdrop-blur border-b border-gray-100 px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button className="lg:hidden btn-ghost" onClick={() => setOpen(!open)}>☰</button>
            <h1 className="font-semibold text-navy text-lg">Welcome back, {user?.name?.split(' ')[0] || 'Student'} 👋</h1>
          </div>
          <div className="flex items-center gap-3">
            <div className="hidden sm:block text-right">
              <div className="text-sm font-medium">{user?.name}</div>
              <div className="text-xs text-ink/60">{user?.email}</div>
            </div>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-navy to-steel grid place-items-center text-white font-semibold">
              {user?.name?.[0]?.toUpperCase() || 'U'}
            </div>
          </div>
        </header>
        <main className="p-6 flex-1">
          <Outlet />
        </main>
      </div>

      {open && <div className="fixed inset-0 bg-black/40 z-30 lg:hidden" onClick={() => setOpen(false)} />}
    </div>
  );
}
