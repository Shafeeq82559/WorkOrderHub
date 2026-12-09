import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Dropdown } from 'primereact/dropdown';
import { InputTextarea } from 'primereact/inputtextarea';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useHistory } from 'react-router-dom';
import { STATUSES, WorkOrderRow, WorkOrderStatus } from '../../models/workOrder';
import { useAppDispatch, useAppSelector } from '../../store';
import { workOrderActions } from '../../store/slices/workOrdersSlice';
import { DEFAULT_PAGE_SIZE, PAGE_SIZES } from '../../utils/constants';
import { formatDate, formatDateTime, titleCase, truncate } from '../../utils/format';
import ConfirmDialog from '../common/ConfirmDialog';
import EmptyState from '../common/EmptyState';
import ErrorBanner from '../common/ErrorBanner';
import PageHeader from '../common/PageHeader';
import PriorityBadge from '../common/PriorityBadge';
import SearchBox from '../common/SearchBox';
import StatusTag from '../common/StatusTag';
import { Sidebar } from 'primereact/sidebar';
import { Dialog } from 'primereact/dialog';
import { isOverdue } from '../../utils/dates';

const CANCELLABLE: WorkOrderStatus[] = ['DRAFT', 'SUBMITTED', 'APPROVED'];

const statusOptions = [
  { label: 'All statuses', value: null },
  ...STATUSES.map((s) => ({ label: titleCase(s), value: s })),
];

/** Free-text match used by the search box. */
export const matchesSearch = (row: WorkOrderRow, text: string): boolean => {
  const needle = text.trim().toLowerCase();
  if (!needle) {
    return true;
  }
  return (
    row.orderNumber.toLowerCase().includes(needle) ||
    row.description.toLowerCase().includes(needle) ||
    row.siteName.toLowerCase().includes(needle) ||
    (row.siteCity || '').toLowerCase().includes(needle) ||
    row.category.toLowerCase().includes(needle)
  );
};

// ---------------------------------------------------------------- field metadata

type FieldKind = 'text' | 'number' | 'money' | 'date';

interface FieldMeta {
  key: keyof WorkOrderRow;
  label: string;
  kind: FieldKind;
  group: string;
  help: string;
}

const REQ_FIELDS: FieldMeta[] = [
  {
    key: 'orderNumber',
    label: 'Number',
    kind: 'text',
    group: 'Reference',
    help: 'The work order number given when it was raised.',
  },
  {
    key: 'status',
    label: 'Status',
    kind: 'text',
    group: 'Reference',
    help: 'Where the work order is in its life cycle.',
  },
  {
    key: 'priority',
    label: 'Priority',
    kind: 'text',
    group: 'Reference',
    help: 'How urgent the requester said the job is.',
  },
  {
    key: 'category',
    label: 'Category',
    kind: 'text',
    group: 'Work',
    help: 'The kind of trade needed.',
  },
  {
    key: 'description',
    label: 'Description',
    kind: 'text',
    group: 'Work',
    help: 'What the requester said is wrong.',
  },
  {
    key: 'assetTag',
    label: 'Asset',
    kind: 'text',
    group: 'Work',
    help: 'The tag on the equipment, if one was chosen.',
  },
  {
    key: 'assetCategory',
    label: 'Asset type',
    kind: 'text',
    group: 'Work',
    help: 'The type of equipment.',
  },
  {
    key: 'siteName',
    label: 'Site',
    kind: 'text',
    group: 'Location',
    help: 'The building the work is at.',
  },
  {
    key: 'siteCity',
    label: 'City',
    kind: 'text',
    group: 'Location',
    help: 'The town or city of the site.',
  },
  {
    key: 'estimatedCost',
    label: 'Estimated cost',
    kind: 'money',
    group: 'Money',
    help: 'The requester\'s estimate of the cost.',
  },
  {
    key: 'currency',
    label: 'Currency',
    kind: 'text',
    group: 'Money',
    help: 'Currency of the estimate.',
  },
  {
    key: 'costCenterCode',
    label: 'Cost center',
    kind: 'text',
    group: 'Money',
    help: 'The budget the work is charged to.',
  },
  {
    key: 'createdAt',
    label: 'Raised',
    kind: 'date',
    group: 'Dates',
    help: 'When the work order was raised.',
  },
  {
    key: 'dueBy',
    label: 'Respond by',
    kind: 'date',
    group: 'Dates',
    help: 'The response deadline for this priority.',
  },
  {
    key: 'requesterEmail',
    label: 'Requester',
    kind: 'text',
    group: 'People',
    help: 'Who raised the work order.',
  },
  {
    key: 'technicianName',
    label: 'Technician',
    kind: 'text',
    group: 'People',
    help: 'Who is doing the work, once assigned.',
  },
];

const REQ_GROUPS: string[] = ['Reference', 'Work', 'Location', 'Money', 'Dates', 'People'];

const REQ_STATUS_HELP: Record<string, string> = {
  DRAFT: 'Saved but not sent for approval yet.',
  SUBMITTED: 'Waiting for the cost center owner to decide.',
  APPROVED: 'Approved and waiting to be scheduled.',
  REJECTED: 'Turned down. The reason is in the history tab.',
  IN_PROGRESS: 'A technician has been assigned.',
  COMPLETED: 'The work is finished and waiting to be invoiced.',
  INVOICED: 'An invoice has been issued.',
  CANCELLED: 'Withdrawn before the work was done.',
};

const REQ_PRIORITY_HELP: Record<string, string> = {
  LOW: 'Routine work, planned within ten working days.',
  MEDIUM: 'Normal faults, within three working days.',
  HIGH: 'Affects the business, within one working day.',
  EMERGENCY: 'Danger to people or property, attended straight away.',
};

const REQ_SHORTCUTS: { key: string; action: string }[] = [
  { key: '?', action: 'Show or hide this list of shortcuts' },
  { key: 'l', action: 'Show or hide the colour legend' },
  { key: 'd', action: 'Switch between normal and compact rows' },
  { key: 'v', action: 'Switch between table and card view' },
  { key: 'e', action: 'Expand every row on this page' },
  { key: 'c', action: 'Collapse every row' },
  { key: 'Esc', action: 'Close the open panel' },
];

const REQ_DENSITY_KEY = 'woh.requests.density';
const REQ_VIEW_KEY = 'woh.requests.view';

type Density = 'normal' | 'compact';
type ViewMode = 'table' | 'cards';

const loadREQDensity = (): Density => {
  try {
    return window.localStorage.getItem(REQ_DENSITY_KEY) === 'compact' ? 'compact' : 'normal';
  } catch (e) {
    return 'normal';
  }
};

const loadREQView = (): ViewMode => {
  try {
    return window.localStorage.getItem(REQ_VIEW_KEY) === 'cards' ? 'cards' : 'table';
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
const formatField = (row: WorkOrderRow, meta: FieldMeta): string => {
  const value = row[meta.key] as unknown;
  if (value === null || value === undefined || value === '') {
    return '—';
  }
  switch (meta.kind) {
    case 'date':
      return formatDateTime(String(value));
    case 'money':
      return String(value);
    case 'number':
      return String(value);
    default:
      return titleIfCode(String(value));
  }
};

const titleIfCode = (value: string): string => (/^[A-Z_]+$/.test(value) ? titleCase(value) : value);

const fieldsIn = (group: string): FieldMeta[] => REQ_FIELDS.filter((f) => f.group === group);

/** Number: The work order number given when it was raised. */
const renderOrderNumberValue = (row: WorkOrderRow): React.ReactNode => {
  const meta = REQ_FIELDS.find((f) => f.key === 'orderNumber');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--text" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Status: Where the work order is in its life cycle. */
const renderStatusValue = (row: WorkOrderRow): React.ReactNode => {
  const meta = REQ_FIELDS.find((f) => f.key === 'status');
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
const renderPriorityValue = (row: WorkOrderRow): React.ReactNode => {
  const meta = REQ_FIELDS.find((f) => f.key === 'priority');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--text" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Category: The kind of trade needed. */
const renderCategoryValue = (row: WorkOrderRow): React.ReactNode => {
  const meta = REQ_FIELDS.find((f) => f.key === 'category');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--text" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Description: What the requester said is wrong. */
const renderDescriptionValue = (row: WorkOrderRow): React.ReactNode => {
  const meta = REQ_FIELDS.find((f) => f.key === 'description');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--text" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Asset: The tag on the equipment, if one was chosen. */
const renderAssetTagValue = (row: WorkOrderRow): React.ReactNode => {
  const meta = REQ_FIELDS.find((f) => f.key === 'assetTag');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--text" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Asset type: The type of equipment. */
const renderAssetCategoryValue = (row: WorkOrderRow): React.ReactNode => {
  const meta = REQ_FIELDS.find((f) => f.key === 'assetCategory');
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
const renderSiteNameValue = (row: WorkOrderRow): React.ReactNode => {
  const meta = REQ_FIELDS.find((f) => f.key === 'siteName');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--text" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** City: The town or city of the site. */
const renderSiteCityValue = (row: WorkOrderRow): React.ReactNode => {
  const meta = REQ_FIELDS.find((f) => f.key === 'siteCity');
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
const renderEstimatedCostValue = (row: WorkOrderRow): React.ReactNode => {
  const meta = REQ_FIELDS.find((f) => f.key === 'estimatedCost');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--money" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Currency: Currency of the estimate. */
const renderCurrencyValue = (row: WorkOrderRow): React.ReactNode => {
  const meta = REQ_FIELDS.find((f) => f.key === 'currency');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--text" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Cost center: The budget the work is charged to. */
const renderCostCenterCodeValue = (row: WorkOrderRow): React.ReactNode => {
  const meta = REQ_FIELDS.find((f) => f.key === 'costCenterCode');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--text" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Raised: When the work order was raised. */
const renderCreatedAtValue = (row: WorkOrderRow): React.ReactNode => {
  const meta = REQ_FIELDS.find((f) => f.key === 'createdAt');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--date" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Respond by: The response deadline for this priority. */
const renderDueByValue = (row: WorkOrderRow): React.ReactNode => {
  const meta = REQ_FIELDS.find((f) => f.key === 'dueBy');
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
const renderRequesterEmailValue = (row: WorkOrderRow): React.ReactNode => {
  const meta = REQ_FIELDS.find((f) => f.key === 'requesterEmail');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--text" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Technician: Who is doing the work, once assigned. */
const renderTechnicianNameValue = (row: WorkOrderRow): React.ReactNode => {
  const meta = REQ_FIELDS.find((f) => f.key === 'technicianName');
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
 * The requester's own work orders. Rows arrive newest first from the server; all filtering happens here
 * in the browser so the table reacts instantly.
 */
const ServiceRequestsBoard: React.FC = () => {
  const dispatch = useAppDispatch();
  const history = useHistory();
  const { mine, loading, saving, error, counts } = useAppSelector((s) => s.workOrders);

  const [statusFilter, setStatusFilter] = useState<WorkOrderStatus | null>(null);
  const [searchText, setSearchText] = useState('');
  const [first, setFirst] = useState(0);
  const [rows, setRows] = useState(DEFAULT_PAGE_SIZE);
  const [cancelTarget, setCancelTarget] = useState<WorkOrderRow | null>(null);
  const [cancelReason, setCancelReason] = useState('');

  useEffect(() => {
    dispatch(workOrderActions.loadMine());
  }, [dispatch]);

  const visibleRows = useMemo(
    () => mine.filter((row) => (!statusFilter || row.status === statusFilter) && matchesSearch(row, searchText)),
    [mine, statusFilter, searchText],
  );

  useEffect(() => {
    setFirst(0);
  }, [statusFilter, searchText]);

  const clearFilters = useCallback(() => {
    setStatusFilter(null);
    setFirst(0);
  }, []);

  const confirmCancel = () => {
    if (cancelTarget) {
      dispatch(workOrderActions.cancel({ id: cancelTarget.id, reason: cancelReason.trim() }));
    }
    setCancelTarget(null);
    setCancelReason('');
  };

  const openCount = (counts.SUBMITTED || 0) + (counts.APPROVED || 0) + (counts.IN_PROGRESS || 0);

  // ---- view settings: density, card view, row expansion, side panel, legend, shortcuts
  const [density, setDensity] = useState<Density>(loadREQDensity);
  const [viewMode, setViewMode] = useState<ViewMode>(loadREQView);
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});
  const [sidebarRow, setSidebarRow] = useState<WorkOrderRow | null>(null);
  const [legendOpen, setLegendOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  useEffect(() => {
    saveSetting(REQ_DENSITY_KEY, density);
  }, [density]);

  useEffect(() => {
    saveSetting(REQ_VIEW_KEY, viewMode);
  }, [viewMode]);

  const expandAll = () => {
    const next: Record<string, boolean> = {};
    visibleRows.forEach((row) => {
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

  const rowClassName = (row: WorkOrderRow) => ({
    'woh-row--overdue': isOverdue(row.dueBy) && !['COMPLETED', 'INVOICED', 'CANCELLED'].includes(row.status),
    'woh-row--emergency': row.priority === 'EMERGENCY',
  });


  const renderHeader = () => (
    <div className="woh-table-header">
      <div className="woh-table-header__filters">
        <SearchBox value={searchText} placeholder="Search work orders" onChange={setSearchText} />
        <Dropdown
          value={statusFilter}
          options={statusOptions}
          onChange={(e) => setStatusFilter(e.value)}
          placeholder="Status"
          className="woh-filter-dropdown"
        />
        <Button label="Clear filters" icon="pi pi-filter-slash" className="p-button-text" onClick={clearFilters} />
      </div>
      <div className="woh-table-header__summary">
        <span>
          {visibleRows.length} of {mine.length} work orders
        </span>
      </div>
    </div>
  );

  const numberBody = (row: WorkOrderRow) => (
    <button type="button" className="woh-link" onClick={() => history.push(`/work-orders/${row.id}`)}>
      {row.orderNumber}
    </button>
  );

  const siteBody = (row: WorkOrderRow) => (
    <div className="woh-site-cell">
      <span>{row.siteName}</span>
      {row.siteCity && <small>{row.siteCity}</small>}
    </div>
  );

  const costBody = (row: WorkOrderRow) => <span className="woh-cost">{row.estimatedCost}</span>;

  const actionsBody = (row: WorkOrderRow) => (
    <div className="woh-row-actions">
      <Button
        icon="pi pi-eye"
        className="p-button-rounded p-button-text"
        tooltip="View"
        onClick={() => history.push(`/work-orders/${row.id}`)}
      />
      {CANCELLABLE.includes(row.status) && (
        <Button
          icon="pi pi-times"
          className="p-button-rounded p-button-text p-button-danger"
          tooltip="Cancel"
          onClick={() => setCancelTarget(row)}
        />
      )}
    </div>
  );

  // ---- view templates
  const renderFieldGroup = (row: WorkOrderRow, group: string) => (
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

  const renderExpansion = (row: WorkOrderRow) => (
    <div className="woh-expansion">
      {REQ_GROUPS.map((group) => renderFieldGroup(row, group))}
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
            <span className="woh-sidebar__label">Status</span>
            {renderStatusValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Priority</span>
            {renderPriorityValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Category</span>
            {renderCategoryValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Description</span>
            {renderDescriptionValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Asset</span>
            {renderAssetTagValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Asset type</span>
            {renderAssetCategoryValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Site</span>
            {renderSiteNameValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">City</span>
            {renderSiteCityValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Estimated cost</span>
            {renderEstimatedCostValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Currency</span>
            {renderCurrencyValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Cost center</span>
            {renderCostCenterCodeValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Raised</span>
            {renderCreatedAtValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Respond by</span>
            {renderDueByValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Requester</span>
            {renderRequesterEmailValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Technician</span>
            {renderTechnicianNameValue(sidebarRow)}
          </div>
        </div>
      )}
    </Sidebar>
  );

  const renderCard = (row: WorkOrderRow) => (
    <div key={row.id} className={`woh-card woh-card--${density}`}>
      <div className="woh-card__top">
        <strong>{row.orderNumber}</strong>
        <Button icon="pi pi-angle-right" className="p-button-rounded p-button-text p-button-sm" onClick={() => setSidebarRow(row)} />
      </div>
      <div className="woh-card__row">
        <span className="woh-card__label">Status</span>
        {renderStatusValue(row)}
      </div>
      <div className="woh-card__row">
        <span className="woh-card__label">Priority</span>
        {renderPriorityValue(row)}
      </div>
      <div className="woh-card__row">
        <span className="woh-card__label">Category</span>
        {renderCategoryValue(row)}
      </div>
      <div className="woh-card__row">
        <span className="woh-card__label">Description</span>
        {renderDescriptionValue(row)}
      </div>
      <div className="woh-card__row">
        <span className="woh-card__label">Asset</span>
        {renderAssetTagValue(row)}
      </div>
      <div className="woh-card__row">
        <span className="woh-card__label">Asset type</span>
        {renderAssetCategoryValue(row)}
      </div>
    </div>
  );

  const renderCards = () => <div className="woh-card-list">{visibleRows.map(renderCard)}</div>;

  const renderLegend = () => (
    <Dialog header="What the colours mean" visible={legendOpen} onHide={() => setLegendOpen(false)} style={{ width: '34rem' }}>
      <table className="woh-legend">
        <tbody>
          {Object.keys(REQ_STATUS_HELP).map((code) => (
            <tr key={code}>
              <td>
                <StatusTag status={code} />
              </td>
              <td>{REQ_STATUS_HELP[code]}</td>
            </tr>
          ))}
          {Object.keys(REQ_PRIORITY_HELP).map((code) => (
            <tr key={code}>
              <td>
                <PriorityBadge priority={code} />
              </td>
              <td>{REQ_PRIORITY_HELP[code]}</td>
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
        {REQ_SHORTCUTS.map((s) => (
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
    <div className="woh-screen woh-requests-board">
      <PageHeader
        title="My work orders"
        subtitle={`${openCount} open`}
        actions={<Button label="Raise a work order" icon="pi pi-plus" onClick={() => history.push('/new')} />}
      />
      <ErrorBanner error={error} />
      {renderViewToolbar()}
      {viewMode === 'cards' && renderCards()}
      {viewMode === 'table' && (
      <DataTable
        value={visibleRows}
        header={renderHeader()}
        loading={loading}
        paginator
        first={first}
        rows={rows}
        rowsPerPageOptions={PAGE_SIZES}
        onPage={(e) => {
          setFirst(e.first);
          setRows(e.rows);
        }}
        dataKey="id"
        responsiveLayout="scroll"
        emptyMessage={<EmptyState message="No work orders match your filters" />}
        className={`woh-table woh-table--${density}`}
        expandedRows={expandedRows}
        onRowToggle={(e) => setExpandedRows(e.data as Record<string, boolean>)}
        rowExpansionTemplate={renderExpansion}
        rowClassName={rowClassName}
        onRowDoubleClick={(e) => setSidebarRow(e.data as WorkOrderRow)}
      >
        <Column expander style={{ width: '3rem' }} />
        <Column field="orderNumber" header="Number" body={numberBody} />
        <Column field="createdAt" header="Raised" body={(r: WorkOrderRow) => formatDate(r.createdAt)} />
        <Column field="siteName" header="Site" body={siteBody} />
        <Column field="assetTag" header="Asset" body={(r: WorkOrderRow) => r.assetTag || '—'} />
        <Column field="category" header="Category" body={(r: WorkOrderRow) => titleCase(r.category)} />
        <Column field="priority" header="Priority" body={(r: WorkOrderRow) => <PriorityBadge priority={r.priority} />} />
        <Column field="description" header="Description" body={(r: WorkOrderRow) => truncate(r.description, 60)} />
        <Column field="estimatedCost" header="Estimated cost" body={costBody} />
        <Column field="status" header="Status" body={(r: WorkOrderRow) => <StatusTag status={r.status} />} />
        <Column header="" body={actionsBody} style={{ width: '7rem' }} />
      </DataTable>
      )}

      <ConfirmDialog
        visible={!!cancelTarget}
        title="Cancel work order"
        danger
        busy={saving}
        confirmLabel="Cancel work order"
        onConfirm={confirmCancel}
        onCancel={() => setCancelTarget(null)}
        message={
          <div className="woh-cancel-dialog">
            <p>Cancel {cancelTarget?.orderNumber}? This cannot be undone.</p>
            <label htmlFor="cancel-reason">Reason (optional)</label>
            <InputTextarea id="cancel-reason" value={cancelReason} rows={3} onChange={(e) => setCancelReason(e.target.value)} />
          </div>
        }
      />
      {renderSidebar()}
      {renderLegend()}
      {renderShortcuts()}
    </div>
  );
};

export default ServiceRequestsBoard;
