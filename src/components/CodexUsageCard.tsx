import { Divider } from "./Divider";
import { UsageRow } from "./UsageRow";

interface RateLimitWindow {
  resetsAt: number;
  usedPercent: number;
  windowDurationMins: number;
}

interface CodexRateLimits {
  credits: number | null;
  limitId: string;
  limitName: string | null;
  planType: string;
  primary: RateLimitWindow | null;
  secondary: RateLimitWindow | null;
}

interface CodexUsageSuccess {
  rateLimits: CodexRateLimits;
  rateLimitsByLimitId?: Record<string, CodexRateLimits>;
}

interface CodexUsageError {
  error: string;
  description: string;
}

export type CodexUsageResponse = CodexUsageSuccess | CodexUsageError;

function isError(data: CodexUsageResponse): data is CodexUsageError {
  return "error" in data;
}

function timeUntilUnix(epochSeconds: number): string {
  const diff = epochSeconds * 1000 - Date.now();
  if (diff <= 0) return "now";

  const totalMinutes = Math.floor(diff / (1000 * 60));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  if (hours > 24) {
    const days = Math.floor(hours / 24);
    const remainingHours = hours % 24;
    return `${days}d ${remainingHours}h`;
  }
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
}

function windowLabel(durationMins: number): string {
  if (durationMins >= 1440) {
    const days = Math.round(durationMins / 1440);
    return `${days}-Day Usage`;
  }
  if (durationMins >= 60) {
    const hours = Math.round(durationMins / 60);
    return `${hours}-Hour Usage`;
  }
  return `${durationMins}-Min Usage`;
}

interface Props {
  data: CodexUsageResponse;
}

export function CodexUsageCard({ data }: Props) {
  if (isError(data)) {
    return (
      <div className="rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3">
        <div className="flex items-center gap-2 mb-1">
          <svg className="w-4 h-4 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-[13px] font-semibold text-red-500">Error</h3>
        </div>
        <p className="text-[11px] text-text-secondary ml-6">{data.description}</p>
      </div>
    );
  }

  const { rateLimits } = data;
  const planLabel = rateLimits.planType.charAt(0).toUpperCase() + rateLimits.planType.slice(1);

  return (
    <>
      {/* Header */}
      <div className="flex items-start justify-between">
        <h2 className="text-[17px] font-semibold text-text-primary leading-tight">
          Codex
        </h2>
        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full text-emerald-500 bg-emerald-500/10">
          {planLabel}
        </span>
      </div>

      <Divider />

      {/* Primary usage */}
      {rateLimits.primary && (
        <UsageRow
          label={windowLabel(rateLimits.primary.windowDurationMins)}
          used={rateLimits.primary.usedPercent}
          limit={100}
          reset={timeUntilUnix(rateLimits.primary.resetsAt)}
        />
      )}

      {/* Secondary usage */}
      {rateLimits.secondary && (
        <>
          <Divider />
          <UsageRow
            label={windowLabel(rateLimits.secondary.windowDurationMins)}
            used={rateLimits.secondary.usedPercent}
            limit={100}
            reset={timeUntilUnix(rateLimits.secondary.resetsAt)}
          />
        </>
      )}
    </>
  );
}
