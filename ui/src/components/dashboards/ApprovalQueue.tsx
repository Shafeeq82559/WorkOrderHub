import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Dialog } from 'primereact/dialog';
import { InputTextarea } from 'primereact/inputtextarea';
import React, { useEffect, useMemo, useState } from 'react';
import { ApprovalQueueItem } from '../../models/approval';
import { useAppDispatch, useAppSelector } from '../../store';
import { approvalActions } from '../../store/slices/approvalsSlice';
import { DEFAULT_PAGE_SIZE, REJECT_REASON_MIN } from '../../utils/constants';
import { ageInDays } from '../../utils/dates';
import { formatDate, formatDateTime, formatMoney, titleCase } from '../../utils/format';
import EmptyState from '../common/EmptyState';
import ErrorBanner from '../common/ErrorBanner';
import PageHeader from '../common/PageHeader';
import PriorityBadge from '../common/PriorityBadge';
import SearchBox from '../common/SearchBox';
import { Sidebar } from 'primereact/sidebar';

// ---------------------------------------------------------------- field metadata

type FieldKind = 'text' | 'number' | 'money' | 'date';

interface FieldMeta {
  key: keyof ApprovalQueueItem;
  label: string;
  kind: FieldKind;
  group: string;
  help: string;
}

const APR_FIELDS: FieldMeta[] = [
  {
    key: 'orderNumber',
    label: 'Number',
    kind: 'text',
    group: 'Reference',
    help: 'The work order being approved.',
  },
  {
    key: 'approvalLevel',
    label: 'Level',
    kind: 'number',
    group: 'Reference',
    help: '1 is the cost center owner, 2 is finance.',
  },
  {
    key: 'decision',
    label: 'Decision',
    kind: 'text',
    group: 'Reference',
    help: 'Pending until someone decides.',
  },
  {
    key: 'priority',
    label: 'Priority',
    kind: 'text',
    group: 'Reference',
    help: 'How urgent the requester said the job is.',
  },
  {
    key: 'siteName',
    label: 'Site',
    kind: 'text',
    group: 'Location',
    help: 'The building the work is at.',
  },
  {
    key: 'estimatedCost',
    label: 'Estimated cost',
    kind: 'money',
    group: 'Money',
    help: 'The requester\'s estimate of the cost.',
  },
  {
    key: 'requestedAt',
    label: 'Requested',
    kind: 'date',
    group: 'Dates',
    help: 'When approval was asked for.',
  },
  {
    key: 'decidedAt',
    label: 'Decided',
    kind: 'date',
    group: 'Dates',
    help: 'When the decision was made.',
  },
  {
    key: 'requesterEmail',
    label: 'Requester',
    kind: 'text',
    group: 'People',
    help: 'Who raised the work order.',
  },
  {
    key: 'approverEmail',
    label: 'Approver',
    kind: 'text',
    group: 'People',
    help: 'Who is asked to decide.',
  },
  {
    key: 'reason',
    label: 'Reason',
    kind: 'text',
    group: 'People',
    help: 'Comment or rejection reason.',
  },
];

const APR_GROUPS: string[] = ['Reference', 'Location', 'Money', 'Dates', 'People'];

const APR_PRIORITY_HELP: Record<string, string> = {
  LOW: 'Routine work, planned within ten working days.',
  MEDIUM: 'Normal faults, within three working days.',
  HIGH: 'Affects the business, within one working day.',
  EMERGENCY: 'Danger to people or property, attended straight away.',
};

const APR_SHORTCUTS: { key: string; action: string }[] = [
  { key: '?', action: 'Show or hide this list of shortcuts' },
  { key: 'l', action: 'Show or hide the colour legend' },
  { key: 'd', action: 'Switch between normal and compact rows' },
  { key: 'v', action: 'Switch between table and card view' },
  { key: 'e', action: 'Expand every row on this page' },
  { key: 'c', action: 'Collapse every row' },
  { key: 'Esc', action: 'Close the open panel' },
];

const APR_DENSITY_KEY = 'woh.approvals.density';
const APR_VIEW_KEY = 'woh.approvals.view';

type Density = 'normal' | 'compact';
type ViewMode = 'table' | 'cards';

const loadAPRDensity = (): Density => {
  try {
    return window.localStorage.getItem(APR_DENSITY_KEY) === 'compact' ? 'compact' : 'normal';
  } catch (e) {
    return 'normal';
  }
};

const loadAPRView = (): ViewMode => {
  try {
    return window.localStorage.getItem(APR_VIEW_KEY) === 'cards' ? 'cards' : 'table';
  } catch (e) {
    return 'table';
  }
};

const saveSetting = (key: string, value: string): void => {
  try {
    window.localStorage.setItem(key, value);
  } catch (e) {
    // storage can be blocked by the SharePoint host; the setting then lasts for this visit only
  }
};

/** Text shown for one field in the expansion, side panel and cards. */
const formatField = (row: ApprovalQueueItem, meta: FieldMeta): string => {
  const value = row[meta.key] as unknown;
  if (value === null || value === undefined || value === '') {
    return '—';
  }
  switch (meta.kind) {
    case 'date':
      return formatDateTime(String(value));
    case 'money':
      return formatMoney(Number(value));
    case 'number':
      return String(value);
    default:
      return titleIfCode(String(value));
  }
};

const titleIfCode = (value: string): string => (/^[A-Z_]+$/.test(value) ? titleCase(value) : value);

const fieldsIn = (group: string): FieldMeta[] => APR_FIELDS.filter((f) => f.group === group);

/** Number: The work order being approved. */
const renderOrderNumberValue = (row: ApprovalQueueItem): React.ReactNode => {
  const meta = APR_FIELDS.find((f) => f.key === 'orderNumber');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--text" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Level: 1 is the cost center owner, 2 is finance. */
const renderApprovalLevelValue = (row: ApprovalQueueItem): React.ReactNode => {
  const meta = APR_FIELDS.find((f) => f.key === 'approvalLevel');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--number" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Decision: Pending until someone decides. */
const renderDecisionValue = (row: ApprovalQueueItem): React.ReactNode => {
  const meta = APR_FIELDS.find((f) => f.key === 'decision');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--text" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Priority: How urgent the requester said the job is. */
const renderPriorityValue = (row: ApprovalQueueItem): React.ReactNode => {
  const meta = APR_FIELDS.find((f) => f.key === 'priority');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--text" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Site: The building the work is at. */
const renderSiteNameValue = (row: ApprovalQueueItem): React.ReactNode => {
  const meta = APR_FIELDS.find((f) => f.key === 'siteName');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--text" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Estimated cost: The requester's estimate of the cost. */
const renderEstimatedCostValue = (row: ApprovalQueueItem): React.ReactNode => {
  const meta = APR_FIELDS.find((f) => f.key === 'estimatedCost');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--money" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Requested: When approval was asked for. */
const renderRequestedAtValue = (row: ApprovalQueueItem): React.ReactNode => {
  const meta = APR_FIELDS.find((f) => f.key === 'requestedAt');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--date" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Decided: When the decision was made. */
const renderDecidedAtValue = (row: ApprovalQueueItem): React.ReactNode => {
  const meta = APR_FIELDS.find((f) => f.key === 'decidedAt');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--date" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Requester: Who raised the work order. */
const renderRequesterEmailValue = (row: ApprovalQueueItem): React.ReactNode => {
  const meta = APR_FIELDS.find((f) => f.key === 'requesterEmail');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--text" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Approver: Who is asked to decide. */
const renderApproverEmailValue = (row: ApprovalQueueItem): React.ReactNode => {
  const meta = APR_FIELDS.find((f) => f.key === 'approverEmail');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--text" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Reason: Comment or rejection reason. */
const renderReasonValue = (row: ApprovalQueueItem): React.ReactNode => {
  const meta = APR_FIELDS.find((f) => f.key === 'reason');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--text" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};


/**
 * Approvals waiting for the signed-in approver, oldest first.
 */
const ApprovalQueue: React.FC = () => {
  const dispatch = useAppDispatch();
  const { pending, loading, deciding, error } = useAppSelector((s) => s.approvals);
  const [searchText, setSearchText] = useState('');
  const [rejecting, setRejecting] = useState<ApprovalQueueItem | null>(null);
  const [reason, setReason] = useState('');
  const [approving, setApproving] = useState<ApprovalQueueItem | null>(null);
  const [comment, setComment] = useState('');

  useEffect(() => {
    dispatch(approvalActions.loadPending());
  }, [dispatch]);

  const visible = useMemo(() => {
    const needle = searchText.trim().toLowerCase();
    return pending.filter(
      (a) =>
        !needle ||
        a.orderNumber.toLowerCase().includes(needle) ||
        a.siteName.toLowerCase().includes(needle) ||
        a.requesterEmail.toLowerCase().includes(needle),
    );
  }, [pending, searchText]);

  const reasonTooShort = reason.trim().length < REJECT_REASON_MIN;

  const submitReject = () => {
    if (!rejecting || reasonTooShort) {
      return;
    }
    dispatch(approvalActions.reject({ id: rejecting.id, reason: reason.trim() }));
    setRejecting(null);
    setReason('');
  };

  const submitApprove = () => {
    if (!approving) {
      return;
    }
    dispatch(approvalActions.approve({ id: approving.id, comment: comment.trim() || undefined }));
    setApproving(null);
    setComment('');
  };

  const ageBody = (a: ApprovalQueueItem) => {
    const days = ageInDays(a.requestedAt);
    return <span className={days > 3 ? 'woh-age woh-age--late' : 'woh-age'}>{days} d</span>;
  };

  const actionsBody = (a: ApprovalQueueItem) => (
    <div className="woh-row-actions">
      <Button
        label="Approve"
        icon="pi pi-check"
        className="p-button-sm p-button-success"
        loading={deciding === a.id}
        onClick={() => setApproving(a)}
      />
      <Button label="Reject" icon="pi pi-times" className="p-button-sm p-button-danger p-button-outlined" onClick={() => setRejecting(a)} />
    </div>
  );

  // ---- view settings: density, card view, row expansion, side panel, legend, shortcuts
  const [density, setDensity] = useState<Density>(loadAPRDensity);
  const [viewMode, setViewMode] = useState<ViewMode>(loadAPRView);
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});
  const [sidebarRow, setSidebarRow] = useState<ApprovalQueueItem | null>(null);
  const [legendOpen, setLegendOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  useEffect(() => {
    saveSetting(APR_DENSITY_KEY, density);
  }, [density]);

  useEffect(() => {
    saveSetting(APR_VIEW_KEY, viewMode);
  }, [viewMode]);

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    visible.forEach((row) => {
      next[String(row.id)] = true;
    });
    setExpandedRows(next);
  };

  const collapseAll = () => setExpandedRows({});

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName)) {
        return;
      }
      switch (event.key) {
        case '?':
          setShortcutsOpen((open) => !open);
          break;
        case 'l':
          setLegendOpen((open) => !open);
          break;
        case 'd':
          setDensity((d) => (d === 'normal' ? 'compact' : 'normal'));
          break;
        case 'v':
          setViewMode((v) => (v === 'table' ? 'cards' : 'table'));
          break;
        case 'Escape':
          setSidebarRow(null);
          setLegendOpen(false);
          setShortcutsOpen(false);
          break;
        default:
          break;
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const rowClassName = (row: ApprovalQueueItem) => ({
    'woh-row--selected': sidebarRow !== null && sidebarRow.id === row.id,
  });


  const header = (
    <div className="woh-table-header">
      <div className="woh-table-header__filters">
        <SearchBox value={searchText} placeholder="Search approvals" onChange={setSearchText} />
      </div>
      <div className="woh-table-header__summary">
        <span>{visible.length} waiting</span>
      </div>
    </div>
  );

  // ---- view templates
  const renderFieldGroup = (row: ApprovalQueueItem, group: string) => (
    <div className="woh-expansion__group" key={group}>
      <h4 className="woh-expansion__title">{group}</h4>
      <dl className="woh-expansion__list">
        {fieldsIn(group).map((meta) => (
          <React.Fragment key={String(meta.key)}>
            <dt title={meta.help}>{meta.label}</dt>
            <dd>{formatField(row, meta)}</dd>
          </React.Fragment>
        ))}
      </dl>
    </div>
  );

  const renderExpansion = (row: ApprovalQueueItem) => (
    <div className="woh-expansion">
      {APR_GROUPS.map((group) => renderFieldGroup(row, group))}
      <div className="woh-expansion__actions">
        <Button label="Open side panel" icon="pi pi-window-maximize" className="p-button-text p-button-sm" onClick={() => setSidebarRow(row)} />
      </div>
    </div>
  );

  const renderSidebar = () => (
    <Sidebar visible={!!sidebarRow} position="right" onHide={() => setSidebarRow(null)} className="woh-sidebar" style={{ width: '32rem' }}>
      {sidebarRow && (
        <div className="woh-sidebar__body">
          <h3 className="woh-sidebar__title">{sidebarRow.orderNumber}</h3>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Number</span>
            {renderOrderNumberValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Level</span>
            {renderApprovalLevelValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Decision</span>
            {renderDecisionValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Priority</span>
            {renderPriorityValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Site</span>
            {renderSiteNameValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Estimated cost</span>
            {renderEstimatedCostValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Requested</span>
            {renderRequestedAtValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Decided</span>
            {renderDecidedAtValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Requester</span>
            {renderRequesterEmailValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Approver</span>
            {renderApproverEmailValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Reason</span>
            {renderReasonValue(sidebarRow)}
          </div>
        </div>
      )}
    </Sidebar>
  );

  const renderCard = (row: ApprovalQueueItem) => (
    <div key={row.id} className={`woh-card woh-card--${density}`}>
      <div className="woh-card__top">
        <strong>{row.orderNumber}</strong>
        <Button icon="pi pi-angle-right" className="p-button-rounded p-button-text p-button-sm" onClick={() => setSidebarRow(row)} />
      </div>
      <div className="woh-card__row">
        <span className="woh-card__label">Level</span>
        {renderApprovalLevelValue(row)}
      </div>
      <div className="woh-card__row">
        <span className="woh-card__label">Decision</span>
        {renderDecisionValue(row)}
      </div>
      <div className="woh-card__row">
        <span className="woh-card__label">Priority</span>
        {renderPriorityValue(row)}
      </div>
      <div className="woh-card__row">
        <span className="woh-card__label">Site</span>
        {renderSiteNameValue(row)}
      </div>
      <div className="woh-card__row">
        <span className="woh-card__label">Estimated cost</span>
        {renderEstimatedCostValue(row)}
      </div>
      <div className="woh-card__row">
        <span className="woh-card__label">Requested</span>
        {renderRequestedAtValue(row)}
      </div>
    </div>
  );

  const renderCards = () => <div className="woh-card-list">{visible.map(renderCard)}</div>;

  const renderLegend = () => (
    <Dialog header="What the colours mean" visible={legendOpen} onHide={() => setLegendOpen(false)} style={{ width: '34rem' }}>
      <table className="woh-legend">
        <tbody>
          {Object.keys(APR_PRIORITY_HELP).map((code) => (
            <tr key={code}>
              <td>
                <PriorityBadge priority={code} />
              </td>
              <td>{APR_PRIORITY_HELP[code]}</td>
            </tr>
          ))}
          <tr>
            <td>
              <span className="woh-legend__swatch woh-legend__swatch--overdue" />
            </td>
            <td>Past its response deadline and not finished.</td>
          </tr>
        </tbody>
      </table>
    </Dialog>
  );

  const renderShortcuts = () => (
    <Dialog header="Keyboard shortcuts" visible={shortcutsOpen} onHide={() => setShortcutsOpen(false)} style={{ width: '28rem' }}>
      <ul className="woh-shortcuts">
        {APR_SHORTCUTS.map((s) => (
          <li key={s.key}>
            <kbd>{s.key}</kbd> {s.action}
          </li>
        ))}
      </ul>
    </Dialog>
  );

  const renderViewToolbar = () => (
    <div className="woh-view-toolbar">
      <Button
        icon={viewMode === 'table' ? 'pi pi-th-large' : 'pi pi-list'}
        className="p-button-text p-button-sm"
        tooltip={viewMode === 'table' ? 'Card view' : 'Table view'}
        onClick={() => setViewMode(viewMode === 'table' ? 'cards' : 'table')}
      />
      <Button
        icon="pi pi-sort-alt"
        className="p-button-text p-button-sm"
        tooltip={density === 'normal' ? 'Compact rows' : 'Normal rows'}
        onClick={() => setDensity(density === 'normal' ? 'compact' : 'normal')}
      />
      <Button icon="pi pi-plus" className="p-button-text p-button-sm" tooltip="Expand all" onClick={expandAll} />
      <Button icon="pi pi-minus" className="p-button-text p-button-sm" tooltip="Collapse all" onClick={collapseAll} />
      <Button icon="pi pi-palette" className="p-button-text p-button-sm" tooltip="Legend" onClick={() => setLegendOpen(true)} />
      <Button icon="pi pi-question-circle" className="p-button-text p-button-sm" tooltip="Shortcuts" onClick={() => setShortcutsOpen(true)} />
    </div>
  );

  return (
    <div className="woh-screen woh-approval-queue">
      <PageHeader title="Pending approvals" subtitle="Work orders waiting for your decision" />
      <ErrorBanner error={error} />
      {renderViewToolbar()}
      {viewMode === 'cards' && renderCards()}
      {viewMode === 'table' && (
      <DataTable
        value={visible}
        header={header}
        loading={loading}
        paginator
        rows={DEFAULT_PAGE_SIZE}
        dataKey="id"
        sortField="requestedAt"
        sortOrder={1}
        responsiveLayout="scroll"
        emptyMessage={<EmptyState icon="pi pi-check-circle" message="Nothing waiting for you" />}
        className={`woh-table woh-table--${density}`}
        expandedRows={expandedRows}
        onRowToggle={(e) => setExpandedRows(e.data as Record<string, boolean>)}
        rowExpansionTemplate={renderExpansion}
        rowClassName={rowClassName}
        onRowDoubleClick={(e) => setSidebarRow(e.data as ApprovalQueueItem)}
      >
        <Column expander style={{ width: '3rem' }} />
        <Column field="orderNumber" header="Number" />
        <Column field="requestedAt" header="Requested" body={(a: ApprovalQueueItem) => formatDate(a.requestedAt)} />
        <Column header="Age" body={ageBody} />
        <Column field="approvalLevel" header="Level" />
        <Column field="requesterEmail" header="Requester" />
        <Column field="siteName" header="Site" />
        <Column field="priority" header="Priority" body={(a: ApprovalQueueItem) => <PriorityBadge priority={a.priority} />} />
        <Column field="estimatedCost" header="Estimated" body={(a: ApprovalQueueItem) => formatMoney(a.estimatedCost)} />
        <Column header="" body={actionsBody} style={{ width: '14rem' }} />
      </DataTable>
      )}

      <Dialog
        header={`Approve ${approving?.orderNumber || ''}`}
        visible={!!approving}
        onHide={() => setApproving(null)}
        style={{ width: '28rem' }}
        footer={
          <div>
            <Button label="Back" className="p-button-text" onClick={() => setApproving(null)} />
            <Button label="Approve" className="p-button-success" onClick={submitApprove} />
          </div>
        }
      >
        <label htmlFor="approve-comment">Comment (optional)</label>
        <InputTextarea id="approve-comment" value={comment} rows={3} onChange={(e) => setComment(e.target.value)} />
      </Dialog>

      <Dialog
        header={`Reject ${rejecting?.orderNumber || ''}`}
        visible={!!rejecting}
        onHide={() => setRejecting(null)}
        style={{ width: '28rem' }}
        footer={
          <div>
            <Button label="Back" className="p-button-text" onClick={() => setRejecting(null)} />
            <Button label="Reject" className="p-button-danger" disabled={reasonTooShort} onClick={submitReject} />
          </div>
        }
      >
        <label htmlFor="reject-reason">Reason (at least {REJECT_REASON_MIN} characters)</label>
        <InputTextarea id="reject-reason" value={reason} rows={4} onChange={(e) => setReason(e.target.value)} />
        {reason.length > 0 && reasonTooShort && <small className="p-error">Please give a fuller reason.</small>}
      </Dialog>
      {renderSidebar()}
      {renderLegend()}
      {renderShortcuts()}
    </div>
  );
};

export default ApprovalQueue;
