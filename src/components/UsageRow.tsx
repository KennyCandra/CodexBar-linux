interface UsageRowProps {
  label: string;
  used: number;
  limit: number;
  reset: string;
  pace?: string;
}

export function UsageRow({ label, used, limit, reset, pace }: UsageRowProps) {
  const percentage = limit === 0 ? 0 : Math.min(Math.round((used / limit) * 100), 100);
  const width = limit === 0 ? "0%" : `${Math.min((used / limit) * 100, 100)}%`;
  const color = percentage >= 100 ? "bg-bar-red" : percentage >= 80 ? "bg-bar-orange" : "bg-bar-orange";

  return (
    <div>
      <h3 className="text-[13px] font-semibold text-text-primary mb-1.5">{label}</h3>
      <div className="h-[5px] bg-bar-track rounded-full overflow-hidden mb-1.5">
        <div
          className={`h-full rounded-full transition-all duration-300 ${color}`}
          style={{ width }}
        />
      </div>
      <div className="flex items-center justify-between">
        <span className="text-[11px] text-text-secondary">{percentage}% used</span>
        <span className="text-[11px] text-text-muted">Resets in {reset}</span>
      </div>
      {pace && (
        <p className="text-[11px] text-text-muted mt-0.5">Pace: {pace}</p>
      )}
    </div>
  );
}
