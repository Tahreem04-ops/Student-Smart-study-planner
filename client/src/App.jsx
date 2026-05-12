import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/AuthContext.jsx';
import Layout from './components/Layout.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Planner from './pages/Planner.jsx';
import Tasks from './pages/Tasks.jsx';
import Assignments from './pages/Assignments.jsx';
import Exams from './pages/Exams.jsx';
import Notes from './pages/Notes.jsx';
import Pomodoro from './pages/Pomodoro.jsx';
import Profile from './pages/Profile.jsx';

function Private({ children }) {
  const { user, loading } = useAuth();
  if (loading) return <div className="h-screen grid place-items-center text-navy">Loading…</div>;
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route element={<Private><Layout /></Private>}>
        <Route index element={<Dashboard />} />
        <Route path="planner" element={<Planner />} />
        <Route path="tasks" element={<Tasks />} />
        <Route path="assignments" element={<Assignments />} />
        <Route path="exams" element={<Exams />} />
        <Route path="notes" element={<Notes />} />
        <Route path="pomodoro" element={<Pomodoro />} />
        <Route path="profile" element={<Profile />} />
      </Route>
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
