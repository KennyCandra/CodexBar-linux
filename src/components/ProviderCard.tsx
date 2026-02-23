import type { ProviderData } from "../types/provider";
import { pct, money } from "../utils/format";
import { Divider } from "./Divider";
import { UsageRow } from "./UsageRow";

interface ProviderCardProps {
  provider: ProviderData;
}

export function ProviderCard({ provider }: ProviderCardProps) {
  return (
    <>
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-[17px] font-semibold text-text-primary leading-tight">
            {provider.name}
          </h2>
          <p className="text-[11px] text-text-muted mt-0.5">Updated {provider.updated}</p>
        </div>
        {provider.plan && (
          <span className="text-[11px] text-text-muted">{provider.plan}</span>
        )}
      </div>

      <Divider />

      <UsageRow
        label="Session"
        used={provider.session.used}
        limit={provider.session.limit}
        reset={provider.session.reset}
      />

      <Divider />

      <UsageRow
        label="Weekly"
        used={provider.weekly.used}
        limit={provider.weekly.limit}
        reset={provider.weekly.reset}
        pace={provider.weekly.pace}
      />

      {provider.sonnet && (
        <>
          <Divider />
          <div>
            <h3 className="text-[13px] font-semibold text-text-primary mb-1">Sonnet</h3>
            <p className="text-[11px] text-text-secondary">
              {pct(provider.sonnet.used, provider.sonnet.limit)}% used
            </p>
          </div>
        </>
      )}

      {provider.extraUsage && (
        <>
          <Divider />
          <div>
            <h3 className="text-[13px] font-semibold text-text-primary mb-1">Extra usage</h3>
            <div className="flex items-center justify-between">
              <span className="text-[11px] text-text-secondary">
                This month: {money(provider.extraUsage.thisMonth)} / {money(provider.extraUsage.limit)}
              </span>
              <span className="text-[11px] text-text-muted">
                {pct(provider.extraUsage.thisMonth, provider.extraUsage.limit)}% used
              </span>
            </div>
          </div>
        </>
      )}

      {provider.cost && (
        <>
          <Divider />
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <h3 className="text-[13px] font-semibold text-text-primary">Cost</h3>
              <svg className="w-3 h-3 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </div>
            <p className="text-[11px] text-text-secondary leading-relaxed">
              Today: {money(provider.cost.today)} · {provider.cost.todayTokens} tokens
            </p>
            <p className="text-[11px] text-text-secondary leading-relaxed">
              Last 30 days: {money(provider.cost.last30Days)} · {provider.cost.last30DaysTokens} tokens
            </p>
          </div>
        </>
      )}
    </>
  );
}
