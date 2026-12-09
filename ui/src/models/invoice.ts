export type InvoiceStatus = 'ISSUED' | 'PAID' | 'VOID' | 'DISPUTED';

export interface Invoice {
  id: number;
  workOrderId: number;
  invoiceNumber: string;
  status: InvoiceStatus;
  labourTotal: number;
  partsTotal: number;
  taxTotal: number;
  grandTotal: number;
  currency: string;
  issuedOn: string;
  costCenterCode: string | null;
}
