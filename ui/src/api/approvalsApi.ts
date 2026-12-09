import { Approval, ApprovalQueueItem } from '../models/approval';
import { getJson, postJson } from './client';

export const fetchPendingApprovals = () => getJson<ApprovalQueueItem[]>('/api/approvals/pending');
export const fetchApprovalHistory = (workOrderId: number) => getJson<Approval[]>(`/api/approvals/work-order/${workOrderId}`);
export const approve = (id: number, comment?: string) => postJson<Approval>(`/api/approvals/${id}/approve`, { comment });
export const reject = (id: number, reason: string) => postJson<Approval>(`/api/approvals/${id}/reject`, { reason });
