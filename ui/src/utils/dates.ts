export const DAY_MS = 24 * 60 * 60 * 1000;

export const ageInDays = (iso: string, now: Date = new Date()): number => {
  const then = new Date(iso);
  const a = Date.UTC(then.getFullYear(), then.getMonth(), then.getDate());
  const b = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.floor((b - a) / DAY_MS);
};

export const toIsoDate = (d: Date): string => {
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export const startOfMonth = (d: Date = new Date()): Date => new Date(d.getFullYear(), d.getMonth(), 1);

export const addDays = (d: Date, days: number): Date => new Date(d.getTime() + days * DAY_MS);

export const isOverdue = (dueBy: string | null, now: Date = new Date()): boolean => !!dueBy && new Date(dueBy) < now;
