export function Stat({ label, value, hint, trend }) {
  return (
    <div className="card p-5">
      <div className="eyebrow mb-3">{label}</div>
      <div className="flex items-baseline gap-2">
        <div className="font-serif text-4xl text-ink tabular-nums">{value}</div>
        {trend && (
          <span className={`text-xs ${trend > 0 ? 'text-success' : 'text-danger'}`}>
            {trend > 0 ? '↑' : '↓'} {Math.abs(trend)}%
          </span>
        )}
      </div>
      {hint && <div className="text-xs text-ink-muted mt-2">{hint}</div>}
    </div>
  );
}