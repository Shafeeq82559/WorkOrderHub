export type Decision = 'PENDING' | 'APPROVED' | 'REJECTED';

export interface Approval {
  id: number;
  workOrderId: number;
  approvalLevel: number;
  approverEmail: string;
  decision: Decision;
  reason: string | null;
  requestedAt: string;
  decidedAt: string | null;
}

/** Approval joined with its work order for the queue screen. */
export interface ApprovalQueueItem extends Approval {
  orderNumber: string;
  siteName: string;
  requesterEmail: string;
  estimatedCost: number | null;
  priority: string;
}
