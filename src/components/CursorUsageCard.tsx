import { Divider } from "./Divider";
import { UsageRow } from "./UsageRow";
import { CursorPlan, CursorPlanLabel, CursorPlanColor, CursorPlanPrice } from "../types/cursor";

interface CursorUsageSuccess {
  billingCycleStart: string;
  billingCycleEnd: string;
  membershipType: CursorPlan;
  autoModelSelectedDisplayMessage: string;
  namedModelSelectedDisplayMessage: string;
  individualUsage: {
    plan: {
      enabled: boolean;
      used: number;
      limit: number;
      remaining: number;
      breakdown: { included: number; bonus: number; total: number };
      autoPercentUsed: number;
      apiPercentUsed: number;
      totalPercentUsed: number;
    };
    onDemand: { enabled: boolean; used: number; limit: number; remaining: number };
  };
}

interface CursorUsageError {
  error: string;
  description: string;
}

export type CursorUsageResponse = CursorUsageSuccess | CursorUsageError;

function isError(data: CursorUsageResponse): data is CursorUsageError {
  return "error" in data;
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function daysUntil(iso: string) {
  const diff = new Date(iso).getTime() - Date.now();
  return Math.max(0, Math.ceil(diff / (1000 * 60 * 60 * 24)));
}

function membershipLabel(type: CursorPlan) {
  return CursorPlanLabel[type] ?? type;
}

function membershipColor(type: CursorPlan) {
  return CursorPlanColor[type] ?? "text-text-muted bg-surface-secondary";
}

function membershipPrice(type: CursorPlan) {
  return CursorPlanPrice[type] ?? "";
}

interface Props {
  data: CursorUsageResponse;
}

export function CursorUsageCard({ data }: Props) {
  if (isError(data)) {
    return (
      <div className="rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-3">
        <div className="flex items-center gap-2 mb-1">
          <svg className="w-4 h-4 text-red-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <h3 className="text-[13px] font-semibold text-red-500">Authentication Failed</h3>
        </div>
        <p className="text-[11px] text-text-secondary ml-6">{data.description}</p>
      </div>
    );
  }

  const { individualUsage, billingCycleEnd } = data;
  const plan = individualUsage.plan;
  const onDemand = individualUsage.onDemand;
  const resetDays = `${daysUntil(billingCycleEnd)}d`;

  return (
    <>
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-[17px] font-semibold text-text-primary leading-tight">
            Cursor
          </h2>
          <p className="text-[11px] text-text-muted mt-0.5">
            Cycle: {formatDate(data.billingCycleStart)} – {formatDate(billingCycleEnd)}
          </p>
        </div>
        <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${membershipColor(data.membershipType)}`}>
          {membershipLabel(data.membershipType)} · {membershipPrice(data.membershipType)}
        </span>
      </div>

      <Divider />

      {/* Usage messages */}
      <div className="flex flex-col gap-1.5">
        <p className="text-[12px] text-text-secondary">{data.autoModelSelectedDisplayMessage}</p>
        <p className="text-[12px] text-text-secondary">{data.namedModelSelectedDisplayMessage}</p>
      </div>

      <Divider />

      {/* Plan usage */}
      <UsageRow
        label="Plan Usage"
        used={plan.used}
        limit={plan.breakdown.total}
        reset={resetDays}
      />

      {/* Breakdown */}
      <div className="flex items-center gap-3 mt-1">
        <span className="text-[10px] text-text-muted">
          Included: {plan.breakdown.included.toLocaleString()}
        </span>
        <span className="text-[10px] text-text-muted">•</span>
        <span className="text-[10px] text-text-muted">
          Bonus: {plan.breakdown.bonus.toLocaleString()}
        </span>
        <span className="text-[10px] text-text-muted">•</span>
        <span className="text-[10px] text-text-muted">
          Remaining: {plan.remaining.toLocaleString()}
        </span>
      </div>

      {/* On-Demand */}
      {onDemand.enabled && (
        <>
          <Divider />
          <UsageRow
            label="On-Demand"
            used={onDemand.used}
            limit={onDemand.limit}
            reset={resetDays}
          />
        </>
      )}
    </>
  );
}
