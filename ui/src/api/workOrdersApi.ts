import { WorkOrderRequest, WorkOrderRow } from '../models/workOrder';
import { getJson, postJson } from './client';

export const fetchMyWorkOrders = (limit = 500) => getJson<WorkOrderRow[]>(`/api/work-orders/query/mine?limit=${limit}`);

export const fetchAllWorkOrders = (from: string, to: string, status?: string) =>
  getJson<WorkOrderRow[]>(
    `/api/work-orders/query/all?from=${from}&to=${to}${status ? `&status=${encodeURIComponent(status)}` : ''}`,
  );

export const fetchWorkOrderDetail = (id: number) => getJson<WorkOrderRow>(`/api/work-orders/query/${id}`);

export const fetchMyCounts = () => getJson<Record<string, number>>('/api/work-orders/query/mine/counts');

export const createWorkOrder = (body: WorkOrderRequest) => postJson<{ id: number; orderNumber: string }>('/api/work-orders', body);

export const cancelWorkOrder = (id: number, reason: string) => postJson(`/api/work-orders/${id}/cancel`, { reason });

export const assignTechnician = (id: number, technicianId: number) =>
  postJson(`/api/work-orders/${id}/assign`, { technicianId });

export const completeWorkOrder = (id: number) => postJson(`/api/work-orders/${id}/complete`);

export const fetchHistory = (id: number) =>
  getJson<{ action: string; actor: string; detail: string; occurredAt: string }[]>(`/api/work-orders/${id}/history`);
