export enum CursorPlan {
  Free = "free",
  Pro = "pro",
  ProStudent = "pro_student",
  ProPlus = "pro_plus",
  Ultra = "ultra",
  Teams = "teams",
  Enterprise = "enterprise",
}

export const CursorPlanLabel: Record<CursorPlan, string> = {
  [CursorPlan.Free]: "Hobby",
  [CursorPlan.Pro]: "Pro",
  [CursorPlan.ProStudent]: "Pro (Student)",
  [CursorPlan.ProPlus]: "Pro+",
  [CursorPlan.Ultra]: "Ultra",
  [CursorPlan.Teams]: "Teams",
  [CursorPlan.Enterprise]: "Enterprise",
};

export const CursorPlanPrice: Record<CursorPlan, string> = {
  [CursorPlan.Free]: "Free",
  [CursorPlan.Pro]: "$20/mo",
  [CursorPlan.ProStudent]: "$20/mo",
  [CursorPlan.ProPlus]: "$60/mo",
  [CursorPlan.Ultra]: "$200/mo",
  [CursorPlan.Teams]: "$40/user/mo",
  [CursorPlan.Enterprise]: "Custom",
};

export const CursorPlanColor: Record<CursorPlan, string> = {
  [CursorPlan.Free]: "text-text-muted bg-surface-secondary",
  [CursorPlan.Pro]: "text-accent-cursor bg-accent-cursor/10",
  [CursorPlan.ProStudent]: "text-accent-cursor bg-accent-cursor/10",
  [CursorPlan.ProPlus]: "text-purple-500 bg-purple-500/10",
  [CursorPlan.Ultra]: "text-amber-500 bg-amber-500/10",
  [CursorPlan.Teams]: "text-blue-500 bg-blue-500/10",
  [CursorPlan.Enterprise]: "text-emerald-500 bg-emerald-500/10",
};
