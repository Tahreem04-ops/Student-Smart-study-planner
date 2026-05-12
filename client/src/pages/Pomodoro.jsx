import { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';

const WORK = 25 * 60, BREAK = 5 * 60;

export default function Pomodoro() {
  const [seconds, setSeconds] = useState(WORK);
  const [running, setRunning] = useState(false);
  const [mode, setMode] = useState('work');
  const [sessions, setSessions] = useState(0);
  const ref = useRef();

  useEffect(() => {
    if (!running) return;
    ref.current = setInterval(() => setSeconds((s) => s - 1), 1000);
    return () => clearInterval(ref.current);
  }, [running]);

  useEffect(() => {
    if (seconds <= 0) {
      setRunning(false);
      if (mode === 'work') {
        setSessions((s) => s + 1);
        toast.success('🎉 Work session complete! Take a break.');
        setMode('break'); setSeconds(BREAK);
      } else {
        toast.success('☕ Break done! Back to work.');
        setMode('work'); setSeconds(WORK);
      }
    }
  }, [seconds, mode]);

  const reset = () => { setRunning(false); setMode('work'); setSeconds(WORK); };
  const m = String(Math.floor(seconds / 60)).padStart(2, '0');
  const s = String(seconds % 60).padStart(2, '0');
  const total = mode === 'work' ? WORK : BREAK;
  const pct = ((total - seconds) / total) * 100;

  return (
    <div className="max-w-md mx-auto space-y-6">
      <h2 className="text-xl font-bold text-navy text-center">Pomodoro Timer</h2>
      <div className="card text-center">
        <div className="inline-flex bg-navy/5 rounded-full p-1 mb-6">
          <button className={`px-4 py-1.5 rounded-full text-sm font-medium ${mode === 'work' ? 'bg-navy text-white' : 'text-navy'}`} onClick={() => { setMode('work'); setSeconds(WORK); setRunning(false); }}>Work</button>
          <button className={`px-4 py-1.5 rounded-full text-sm font-medium ${mode === 'break' ? 'bg-success text-white' : 'text-navy'}`} onClick={() => { setMode('break'); setSeconds(BREAK); setRunning(false); }}>Break</button>
        </div>
        <div className="relative w-56 h-56 mx-auto">
          <svg className="w-full h-full -rotate-90">
            <circle cx="112" cy="112" r="100" stroke="#e5e7eb" strokeWidth="12" fill="none" />
            <circle cx="112" cy="112" r="100" stroke={mode === 'work' ? '#1F3864' : '#27AE60'} strokeWidth="12" fill="none"
              strokeDasharray={628} strokeDashoffset={628 - (628 * pct) / 100} strokeLinecap="round"
              style={{ transition: 'stroke-dashoffset 1s linear' }} />
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <div>
              <div className="text-5xl font-bold text-navy">{m}:{s}</div>
              <div className="text-xs text-ink/60 mt-1 uppercase tracking-widest">{mode}</div>
            </div>
          </div>
        </div>
        <div className="flex justify-center gap-3 mt-6">
          <button className="btn-primary px-8" onClick={() => setRunning(!running)}>{running ? 'Pause' : 'Start'}</button>
          <button className="btn-ghost" onClick={reset}>Reset</button>
        </div>
        <p className="text-sm text-ink/60 mt-4">Completed sessions: <span className="font-bold text-navy">{sessions}</span></p>
      </div>
    </div>
  );
}
