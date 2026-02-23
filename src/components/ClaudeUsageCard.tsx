import { Divider } from "./Divider";
import { UsageRow } from "./UsageRow";

interface UsageBucket {
  utilization: number;
  resets_at: string;
}

interface ClaudeUsageSuccess {
  five_hour: UsageBucket | null;
  seven_day: UsageBucket | null;
  seven_day_oauth_apps: UsageBucket | null;
  seven_day_opus: UsageBucket | null;
  seven_day_sonnet: UsageBucket | null;
  seven_day_cowork: UsageBucket | null;
  iguana_necktie: unknown;
  extra_usage: {
    is_enabled: boolean;
    monthly_limit: number | null;
    used_credits: number | null;
    utilization: number | null;
  };
}

interface ClaudeUsageError {
  type: "error";
  error: {
    type: string;
    message: string;
    details?: {
      error_visibility?: string;
      error_code?: string;
    };
  };
  request_id: string;
}

export type ClaudeUsageResponse = ClaudeUsageSuccess | ClaudeUsageError;

function isError(data: ClaudeUsageResponse): data is ClaudeUsageError {
  return "type" in data && data.type === "error";
}

function timeUntil(iso: string): string {
  const diff = new Date(iso).getTime() - Date.now();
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

interface Props {
  data: ClaudeUsageResponse;
}

export function ClaudeUsageCard({ data }: Props) {
  if (isError(data)) {
    return (
      <div className="rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3">
        <div className="flex items-center gap-2 mb-1">
          <svg className="w-4 h-4 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-[13px] font-semibold text-red-500">Authentication Failed</h3>
        </div>
        <p className="text-[11px] text-text-secondary ml-6">{data.error.message}</p>
      </div>
    );
  }

  const { five_hour, seven_day, extra_usage } = data;

  return (
    <>
      {/* Header */}
      <div className="flex items-start justify-between">
        <h2 className="text-[17px] font-semibold text-text-primary leading-tight">
          Claude
        </h2>
        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full text-accent-claude bg-accent-claude/10">
          Pro
        </span>
      </div>

      <Divider />

      {/* 5-hour usage */}
      {five_hour && (
        <UsageRow
          label="5-Hour Usage"
          used={Math.round(five_hour.utilization)}
          limit={100}
          reset={timeUntil(five_hour.resets_at)}
        />
      )}

      {/* 7-day usage */}
      {seven_day && (
        <>
          <Divider />
          <UsageRow
            label="7-Day Usage"
            used={Math.round(seven_day.utilization)}
            limit={100}
            reset={timeUntil(seven_day.resets_at)}
          />
        </>
      )}

      {/* Extra usage */}
      {extra_usage.is_enabled && extra_usage.utilization !== null && (
        <>
          <Divider />
          <UsageRow
            label="Extra Usage"
            used={Math.round(extra_usage.utilization)}
            limit={100}
            reset="this month"
          />
        </>
      )}
    </>
  );
}
