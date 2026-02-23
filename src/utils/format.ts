export const pct = (used: number, limit: number) =>
  limit === 0 ? 0 : Math.min(Math.round((used / limit) * 100), 100);

export const barWidth = (used: number, limit: number) =>
  `${limit === 0 ? 0 : Math.min((used / limit) * 100, 100)}%`;

export const money = (n: number) => `$ ${n.toFixed(2)}`;
