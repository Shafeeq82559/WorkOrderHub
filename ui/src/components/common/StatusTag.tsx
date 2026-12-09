import { Tag } from 'primereact/tag';
import React from 'react';
import { titleCase } from '../../utils/format';

const SEVERITY: Record<string, 'success' | 'info' | 'warning' | 'danger' | undefined> = {
  DRAFT: undefined,
  SUBMITTED: 'info',
  APPROVED: 'success',
  REJECTED: 'danger',
  IN_PROGRESS: 'warning',
  COMPLETED: 'success',
  INVOICED: 'info',
  CANCELLED: 'danger',
  ISSUED: 'info',
  PAID: 'success',
  VOID: 'danger',
  DISPUTED: 'warning',
};

const StatusTag: React.FC<{ status: string }> = ({ status }) => (
  <Tag className="woh-status-tag" value={titleCase(status)} severity={SEVERITY[status]} />
);

export default StatusTag;
