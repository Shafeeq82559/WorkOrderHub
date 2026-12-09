export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'EMERGENCY';
export type WorkOrderStatus =
  | 'DRAFT'
  | 'SUBMITTED'
  | 'APPROVED'
  | 'REJECTED'
  | 'IN_PROGRESS'
  | 'COMPLETED'
  | 'INVOICED'
  | 'CANCELLED';
export type Category = 'HVAC' | 'ELECTRICAL' | 'PLUMBING' | 'LIFT' | 'FIRE_SAFETY' | 'ROOFING' | 'GENERAL';

/** One row of a work order table, as returned by /api/work-orders/query/*. */
export interface WorkOrderRow {
  id: number;
  orderNumber: string;
  status: WorkOrderStatus;
  priority: Priority;
  category: Category;
  description: string;
  estimatedCost: number | null;
  currency: string;
  createdAt: string;
  dueBy: string | null;
  requesterEmail: string;
  costCenterCode: string | null;
  siteName: string;
  siteCity: string | null;
  assetTag: string | null;
  assetCategory: string | null;
  technicianName: string | null;
}

/** Body for POST /api/work-orders. */
export interface WorkOrderRequest {
  siteId: number | null;
  assetId: number | null;
  category: Category | null;
  priority: Priority | null;
  description: string;
  estimatedCost: number | null;
  currency: string;
  costCenterCode: string | null;
}

export const PRIORITIES: Priority[] = ['LOW', 'MEDIUM', 'HIGH', 'EMERGENCY'];
export const STATUSES: WorkOrderStatus[] = [
  'DRAFT',
  'SUBMITTED',
  'APPROVED',
  'REJECTED',
  'IN_PROGRESS',
  'COMPLETED',
  'INVOICED',
  'CANCELLED',
];
export const CATEGORIES: Category[] = ['HVAC', 'ELECTRICAL', 'PLUMBING', 'LIFT', 'FIRE_SAFETY', 'ROOFING', 'GENERAL'];
