import { getBlob, getJson } from './client';

/** Server-built finance export of every work order between two dates. */
export const downloadWorkOrderReport = (from: string, to: string) => getBlob(`/api/reports/work-orders.csv?from=${from}&to=${to}`);
export const fetchCostCenterMonthly = (month: string) => getJson<Record<string, unknown>[]>(`/api/reports/cost-centers?month=${month}`);
export const fetchOpenByRegion = () => getJson<Record<string, unknown>[]>('/api/reports/open-by-region');
export const fetchBudgetBurn = () => getJson<Record<string, unknown>[]>('/api/reports/budget-burn');
