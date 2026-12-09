import { Invoice } from '../models/invoice';
import { getJson, postJson } from './client';

export const fetchInvoices = (status?: string) => getJson<Invoice[]>(`/api/invoices${status ? `?status=${status}` : ''}`);
export const fetchInvoice = (id: number) => getJson<Invoice>(`/api/invoices/${id}`);
export const issueInvoice = (workOrderId: number) => postJson<Invoice>(`/api/invoices/work-order/${workOrderId}`);
