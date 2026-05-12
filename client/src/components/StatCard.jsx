export default function StatCard({ label, value, icon, accent = 'navy' }) {
  const colors = {
    navy: 'from-navy to-steel',
    success: 'from-success to-emerald-400',
    warning: 'from-warning to-amber-400',
    steel: 'from-steel to-sky-400',
  };
  return (
    <div className="card flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${colors[accent]} text-white grid place-items-center text-xl shadow-soft`}>
        {icon}
      </div>
      <div>
        <div className="text-sm text-ink/60">{label}</div>
        <div className="text-2xl font-bold text-navy">{value}</div>
      </div>
    </div>
  );
}
