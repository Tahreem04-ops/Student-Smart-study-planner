import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import toast from 'react-hot-toast';

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);

  const submit = async (e) => {
    e.preventDefault();
    if (form.password.length < 6) return toast.error('Password must be at least 6 chars');
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      toast.success('Account created!');
      nav('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="hidden lg:flex flex-col justify-between p-12 bg-gradient-to-br from-navy to-steel text-white">
        <div className="font-bold text-2xl">📘 StudyPlanner</div>
        <div>
          <h2 className="text-4xl font-bold leading-tight">Start your<br/>study journey.</h2>
          <p className="mt-4 text-white/80 max-w-md">Free forever. Beautiful dashboards. Real productivity.</p>
        </div>
        <div className="text-white/60 text-sm">© {new Date().getFullYear()}</div>
      </div>
      <div className="flex items-center justify-center p-8">
        <form onSubmit={submit} className="card w-full max-w-md">
          <h1 className="text-2xl font-bold text-navy mb-1">Create account</h1>
          <p className="text-ink/60 mb-6">A few seconds to set up.</p>
          <label className="label">Full name</label>
          <input className="input mb-4" required value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <label className="label">Email</label>
          <input className="input mb-4" type="email" required value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })} />
          <label className="label">Password</label>
          <input className="input mb-6" type="password" required value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })} />
          <button className="btn-primary w-full" disabled={loading}>{loading ? 'Creating…' : 'Create account'}</button>
          <p className="text-sm text-center mt-4 text-ink/70">
            Already have an account? <Link to="/login" className="text-steel font-medium">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
