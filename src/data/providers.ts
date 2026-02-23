import type { ProviderData } from "../types/provider";

export const providers: ProviderData[] = [
  {
    id: "claude",
    name: "Claude",
    updated: "just now",
    plan: "Max",
    session: { used: 1, limit: 50, reset: "3h 53m" },
    weekly: { used: 6, limit: 200, reset: "3d 20h", pace: "Behind (-42%) · Lasts to reset" },
    sonnet: { used: 0, limit: 100 },
    extraUsage: { thisMonth: 0, limit: 2000 },
    cost: {
      today: 0.04,
      todayTokens: "15K",
      last30Days: 254.24,
      last30DaysTokens: "218M",
    },
  },
  {
    id: "cursor",
    name: "Cursor",
    updated: "1m ago",
    plan: "Pro",
    session: { used: 120, limit: 500, reset: "45m" },
    weekly: { used: 800, limit: 2500, reset: "1d 5h", pace: "On track (+12%) · Lasts to reset" },
    cost: {
      today: 1.20,
      todayTokens: "42K",
      last30Days: 38.50,
      last30DaysTokens: "1.2M",
    },
  },
  {
    id: "codex",
    name: "Codex",
    updated: "—",
    session: { used: 0, limit: 0, reset: "—" },
    weekly: { used: 0, limit: 0, reset: "—" },
  },
];
