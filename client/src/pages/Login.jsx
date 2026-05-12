// client/src/pages/Login.jsx
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import toast from 'react-hot-toast';
import {
  GraduationCap, Mail, Lock, User, BookOpen,
  Calendar, Target, Loader2
} from 'lucide-react';

export default function Login() {
  const { login, register } = useAuth();
  const nav = useNavigate();
  const [mode, setMode] = useState('signin'); // 'signin' | 'signup'
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const submit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password || (mode === 'signup' && !form.name)) {
      return toast.error('Please fill in all fields');
    }
    if (form.password.length < 6) {
      return toast.error('Password must be at least 6 characters');
    }
    setLoading(true);
    try {
      if (mode === 'signin') {
        await login(form.email, form.password);
        toast.success('Welcome back!');
      } else {
        await register(form.name, form.email, form.password);
        toast.success('Account created successfully!');
      }
      nav('/');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-white flex items-center justify-center p-4 md:p-6">
      <div className="w-full max-w-5xl grid md:grid-cols-2 rounded-3xl overflow-hidden shadow-[0_25px_60px_-25px_rgba(31,56,100,0.45)] border border-gray-200 bg-white">

        {/* Left brand panel */}
        <div className="relative hidden md:flex flex-col justify-between p-10 text-white overflow-hidden bg-gradient-to-br from-navy to-steel">
          <div className="absolute -top-20 -right-20 w-72 h-72 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-24 -left-16 w-72 h-72 rounded-full bg-white/10 blur-3xl" />

          <div className="relative z-10 flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur flex items-center justify-center ring-1 ring-white/30">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-bold text-lg leading-tight">StudyPlanner</h2>
              <p className="text-xs text-white/70">Plan smart. Study better.</p>
            </div>
          </div>

          <div className="relative z-10 space-y-6">
            <h1 className="text-4xl font-bold leading-tight">
              Your personal <span className="text-white/90">study companion</span>
            </h1>
            <p className="text-white/80 text-sm leading-relaxed">
              Organize tasks, track assignments, ace your exams, and stay focused
              with the Pomodoro timer — all in one beautiful dashboard.
            </p>

            <div className="space-y-3 pt-2">
              {[
                { Icon: Target, text: 'Track tasks & set goals' },
                { Icon: Calendar, text: 'Exam reminders & countdowns' },
                { Icon: BookOpen, text: 'Notes & study analytics' },
              ].map(({ Icon, text }) => (
                <div key={text} className="flex items-center gap-3 text-sm">
                  <div className="w-8 h-8 rounded-lg bg-white/15 flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-white/90">{text}</span>
                </div>
              ))}
            </div>
          </div>

          <p className="relative z-10 text-xs text-white/60">
            © {new Date().getFullYear()} StudyPlanner. Made for students.
          </p>
        </div>

        {/* Right form panel */}
        <div className="p-8 md:p-10 flex flex-col justify-center">
          <div className="md:hidden flex items-center gap-2 mb-6">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white bg-gradient-to-br from-navy to-steel">
              <GraduationCap className="w-5 h-5" />
            </div>
            <h2 className="font-bold text-lg text-navy">StudyPlanner</h2>
          </div>

          <h2 className="text-2xl md:text-3xl font-bold text-navy">
            {mode === 'signin' ? 'Welcome back' : 'Create your account'}
          </h2>
          <p className="text-sm text-ink/60 mt-1 mb-6">
            {mode === 'signin'
              ? 'Sign in to continue your study journey'
              : 'Start planning smarter today'}
          </p>

          {/* Toggle */}
          <div className="relative bg-gray-100 rounded-full p-1 grid grid-cols-2 mb-6 text-sm font-medium">
            <span
              className="absolute top-1 bottom-1 w-[calc(50%-4px)] rounded-full shadow bg-gradient-to-r from-navy to-steel transition-all duration-300"
              style={{ left: mode === 'signin' ? '4px' : 'calc(50% + 0px)' }}
            />
            <button
              type="button"
              onClick={() => setMode('signin')}
              className={`relative z-10 py-2 rounded-full transition-colors ${
                mode === 'signin' ? 'text-white' : 'text-ink/60 hover:text-ink'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setMode('signup')}
              className={`relative z-10 py-2 rounded-full transition-colors ${
                mode === 'signup' ? 'text-white' : 'text-ink/60 hover:text-ink'
              }`}
            >
              Create Account
            </button>
          </div>

          <form onSubmit={submit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <label className="label">Full name</label>
                <div className="relative">
                  <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" />
                  <input
                    type="text"
                    className="input pl-9 h-11 w-full"
                    placeholder="Ali Khan"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </div>
              </div>
            )}

            <div>
              <label className="label">Email</label>
              <div className="relative">
                <Mail className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" />
                <input
                  type="email"
                  className="input pl-9 h-11 w-full"
                  placeholder="you@student.edu"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                />
              </div>
            </div>

            <div>
              <label className="label">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" />
                <input
                  type="password"
                  className="input pl-9 h-11 w-full"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={(e) => setForm({ ...form, password: e.target.value })}
                />
              </div>
              {mode === 'signin' && (
                <div className="text-right mt-1">
                  <button type="button" className="text-xs text-steel hover:underline font-medium">
                    Forgot password?
                  </button>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full h-11 text-white font-semibold rounded-xl bg-gradient-to-r from-navy to-steel hover:opacity-95 transition-opacity flex items-center justify-center"
            >
              {loading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : mode === 'signin' ? (
                'Sign In'
              ) : (
                'Create Account'
              )}
            </button>
          </form>

          <p className="text-center text-sm text-ink/60 mt-6">
            {mode === 'signin' ? 'New to StudyPlanner?' : 'Already have an account?'}{' '}
            <button
              type="button"
              onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}
              className="text-steel font-semibold hover:underline"
            >
              {mode === 'signin' ? 'Create account' : 'Sign in'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
