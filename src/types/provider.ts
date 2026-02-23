export interface ProviderData {
  id: string;
  name: string;
  updated: string;
  plan?: string;
  session: { used: number; limit: number; reset: string };
  weekly: { used: number; limit: number; reset: string; pace?: string };
  sonnet?: { used: number; limit: number };
  extraUsage?: { thisMonth: number; limit: number };
  cost?: {
    today: number;
    todayTokens: string;
    last30Days: number;
    last30DaysTokens: string;
  };
}
