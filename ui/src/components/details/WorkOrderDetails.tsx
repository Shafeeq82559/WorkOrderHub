import { Button } from 'primereact/button';
import { TabPanel, TabView } from 'primereact/tabview';
import { Timeline } from 'primereact/timeline';
import React, { useEffect, useState } from 'react';
import { useHistory, useParams } from 'react-router-dom';
import { fetchApprovalHistory } from '../../api/approvalsApi';
import { fetchHistory } from '../../api/workOrdersApi';
import { Approval } from '../../models/approval';
import { useAppDispatch, useAppSelector } from '../../store';
import { workOrderActions } from '../../store/slices/workOrdersSlice';
import { formatDate, formatDateTime, formatMoney, titleCase } from '../../utils/format';
import ErrorBanner from '../common/ErrorBanner';
import PageHeader from '../common/PageHeader';
import PriorityBadge from '../common/PriorityBadge';
import StatusTag from '../common/StatusTag';

type HistoryItem = { action: string; actor: string; detail: string; occurredAt: string };

const WorkOrderDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const history = useHistory();
  const { selected, loading, error } = useAppSelector((s) => s.workOrders);
  const [events, setEvents] = useState<HistoryItem[]>([]);
  const [approvals, setApprovals] = useState<Approval[]>([]);

  useEffect(() => {
    const woId = Number(id);
    dispatch(workOrderActions.loadDetail(woId));
    fetchHistory(woId).then(setEvents).catch(() => setEvents([]));
    fetchApprovalHistory(woId).then(setApprovals).catch(() => setApprovals([]));
  }, [dispatch, id]);

  if (loading || !selected) {
    return <div className="woh-loading">Loading…</div>;
  }

  const row = (label: string, value: React.ReactNode) => (
    <div className="woh-details__row">
      <span className="woh-details__label">{label}</span>
      <span className="woh-details__value">{value}</span>
    </div>
  );

  return (
    <div className="woh-screen woh-details">
      <PageHeader
        title={selected.orderNumber}
        subtitle={selected.siteName}
        actions={<Button label="Back" icon="pi pi-arrow-left" className="p-button-text" onClick={() => history.goBack()} />}
      />
      <ErrorBanner error={error} />
      <TabView>
        <TabPanel header="Summary">
          {row('Status', <StatusTag status={selected.status} />)}
          {row('Priority', <PriorityBadge priority={selected.priority} />)}
          {row('Category', titleCase(selected.category))}
          {row('Raised', formatDateTime(selected.createdAt))}
          {row('Respond by', formatDateTime(selected.dueBy))}
          {row('Requester', selected.requesterEmail)}
          {row('Asset', selected.assetTag || '—')}
          {row('Technician', selected.technicianName || 'Not assigned')}
          {row('Estimated cost', formatMoney(selected.estimatedCost, selected.currency))}
          {row('Cost center', selected.costCenterCode || '—')}
          <p className="woh-details__description">{selected.description}</p>
        </TabPanel>
        <TabPanel header={`Approvals (${approvals.length})`}>
          {approvals.map((a) => (
            <div key={a.id} className="woh-details__approval">
              <strong>Level {a.approvalLevel}</strong> – {a.approverEmail} – {titleCase(a.decision)}
              {a.decidedAt && <span> on {formatDate(a.decidedAt)}</span>}
              {a.reason && <p>{a.reason}</p>}
            </div>
          ))}
        </TabPanel>
        <TabPanel header="History">
          <Timeline
            value={events}
            className="woh-timeline"
            content={(e: HistoryItem) => (
              <div>
                <strong>{titleCase(e.action)}</strong> by {e.actor}
                <div>{formatDateTime(e.occurredAt)}</div>
                {e.detail && <small>{e.detail}</small>}
              </div>
            )}
          />
        </TabPanel>
      </TabView>
    </div>
  );
};

export default WorkOrderDetails;
