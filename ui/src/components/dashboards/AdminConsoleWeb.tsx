import { Button } from 'primereact/button';
import { Calendar } from 'primereact/calendar';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Dropdown } from 'primereact/dropdown';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useHistory } from 'react-router-dom';
import { downloadWorkOrderReport } from '../../api/reportsApi';
import { Priority, PRIORITIES, STATUSES, WorkOrderRow, WorkOrderStatus } from '../../models/workOrder';
import { useAppDispatch, useAppSelector } from '../../store';
import { uiActions } from '../../store/slices/uiSlice';
import { workOrderActions } from '../../store/slices/workOrdersSlice';
import { DEFAULT_PAGE_SIZE, PAGE_SIZES } from '../../utils/constants';
import { addDays, isOverdue, startOfMonth, toIsoDate } from '../../utils/dates';
import { saveBlob } from '../../utils/download';
import { formatDate, formatDateTime, formatMoney, titleCase, truncate } from '../../utils/format';
import EmptyState from '../common/EmptyState';
import ErrorBanner from '../common/ErrorBanner';
import PageHeader from '../common/PageHeader';
import PriorityBadge from '../common/PriorityBadge';
import SearchBox from '../common/SearchBox';
import StatusTag from '../common/StatusTag';
import { Sidebar } from 'primereact/sidebar';
import { Dialog } from 'primereact/dialog';

const statusOptions = [{ label: 'All statuses', value: null }, ...STATUSES.map((s) => ({ label: titleCase(s), value: s }))];
const priorityOptions = [{ label: 'All priorities', value: null }, ...PRIORITIES.map((p) => ({ label: titleCase(p), value: p }))];

const adminMatches = (row: WorkOrderRow, text: string): boolean => {
  const needle = text.trim().toLowerCase();
  if (!needle) {
    return true;
  }
  return [row.orderNumber, row.description, row.siteName, row.requesterEmail, row.assetTag || '', row.technicianName || '']
    .some((v) => v.toLowerCase().includes(needle));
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

const ADM_FIELDS: FieldMeta[] = [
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

const ADM_GROUPS: string[] = ['Reference', 'Work', 'Location', 'Money', 'Dates', 'People'];

const ADM_STATUS_HELP: Record<string, string> = {
  DRAFT: 'Saved but not sent for approval yet.',
  SUBMITTED: 'Waiting for the cost center owner to decide.',
  APPROVED: 'Approved and waiting to be scheduled.',
  REJECTED: 'Turned down. The reason is in the history tab.',
  IN_PROGRESS: 'A technician has been assigned.',
  COMPLETED: 'The work is finished and waiting to be invoiced.',
  INVOICED: 'An invoice has been issued.',
  CANCELLED: 'Withdrawn before the work was done.',
};

const ADM_PRIORITY_HELP: Record<string, string> = {
  LOW: 'Routine work, planned within ten working days.',
  MEDIUM: 'Normal faults, within three working days.',
  HIGH: 'Affects the business, within one working day.',
  EMERGENCY: 'Danger to people or property, attended straight away.',
};

const ADM_SHORTCUTS: { key: string; action: string }[] = [
  { key: '?', action: 'Show or hide this list of shortcuts' },
  { key: 'l', action: 'Show or hide the colour legend' },
  { key: 'd', action: 'Switch between normal and compact rows' },
  { key: 'v', action: 'Switch between table and card view' },
  { key: 'e', action: 'Expand every row on this page' },
  { key: 'c', action: 'Collapse every row' },
  { key: 'Esc', action: 'Close the open panel' },
];

const ADM_DENSITY_KEY = 'woh.admin.density';
const ADM_VIEW_KEY = 'woh.admin.view';

type Density = 'normal' | 'compact';
type ViewMode = 'table' | 'cards';

const loadADMDensity = (): Density => {
  try {
    return window.localStorage.getItem(ADM_DENSITY_KEY) === 'compact' ? 'compact' : 'normal';
  } catch (e) {
    return 'normal';
  }
};

const loadADMView = (): ViewMode => {
  try {
    return window.localStorage.getItem(ADM_VIEW_KEY) === 'cards' ? 'cards' : 'table';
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
      return formatMoney(Number(value));
    case 'number':
      return String(value);
    default:
      return titleIfCode(String(value));
  }
};

const titleIfCode = (value: string): string => (/^[A-Z_]+$/.test(value) ? titleCase(value) : value);

const fieldsIn = (group: string): FieldMeta[] => ADM_FIELDS.filter((f) => f.group === group);

/** Number: The work order number given when it was raised. */
const renderOrderNumberValue = (row: WorkOrderRow): React.ReactNode => {
  const meta = ADM_FIELDS.find((f) => f.key === 'orderNumber');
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
  const meta = ADM_FIELDS.find((f) => f.key === 'status');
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
  const meta = ADM_FIELDS.find((f) => f.key === 'priority');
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
  const meta = ADM_FIELDS.find((f) => f.key === 'category');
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
  const meta = ADM_FIELDS.find((f) => f.key === 'description');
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
  const meta = ADM_FIELDS.find((f) => f.key === 'assetTag');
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
  const meta = ADM_FIELDS.find((f) => f.key === 'assetCategory');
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
  const meta = ADM_FIELDS.find((f) => f.key === 'siteName');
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
  const meta = ADM_FIELDS.find((f) => f.key === 'siteCity');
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
  const meta = ADM_FIELDS.find((f) => f.key === 'estimatedCost');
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
  const meta = ADM_FIELDS.find((f) => f.key === 'currency');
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
  const meta = ADM_FIELDS.find((f) => f.key === 'costCenterCode');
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
  const meta = ADM_FIELDS.find((f) => f.key === 'createdAt');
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
  const meta = ADM_FIELDS.find((f) => f.key === 'dueBy');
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
  const meta = ADM_FIELDS.find((f) => f.key === 'requesterEmail');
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
  const meta = ADM_FIELDS.find((f) => f.key === 'technicianName');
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
 * Back-office view of every work order raised in a date range, across all requesters.
 * "Download report" asks the server for the finance export of the whole date range.
 */
const AdminConsoleWeb: React.FC = () => {
  const dispatch = useAppDispatch();
  const history = useHistory();
  const { all, loading, error } = useAppSelector((s) => s.workOrders);

  const [from, setFrom] = useState<Date>(startOfMonth());
  const [to, setTo] = useState<Date>(new Date());
  const [status, setStatus] = useState<WorkOrderStatus | null>(null);
  const [priority, setPriority] = useState<Priority | null>(null);
  const [searchText, setSearchText] = useState('');
  const [overdueOnly, setOverdueOnly] = useState(false);
  const [downloading, setDownloading] = useState(false);

  const reload = useCallback(() => {
    dispatch(workOrderActions.loadAll({ from: toIsoDate(from), to: toIsoDate(to) }));
  }, [dispatch, from, to]);

  useEffect(() => {
    reload();
  }, [reload]);

  const visible = useMemo(
    () =>
      all.filter(
        (r) =>
          (!status || r.status === status) &&
          (!priority || r.priority === priority) &&
          (!overdueOnly || isOverdue(r.dueBy)) &&
          adminMatches(r, searchText),
      ),
    [all, status, priority, overdueOnly, searchText],
  );

  const totalEstimated = useMemo(() => visible.reduce((sum, r) => sum + (r.estimatedCost || 0), 0), [visible]);

  const clearFilters = () => {
    setStatus(null);
    setPriority(null);
    setOverdueOnly(false);
    setSearchText('');
  };

  const handleDownloadReport = async () => {
    setDownloading(true);
    try {
      const blob = await downloadWorkOrderReport(toIsoDate(from), toIsoDate(to));
      saveBlob(blob, `work_orders_${toIsoDate(from)}_to_${toIsoDate(to)}.csv`);
    } catch (e) {
      dispatch(uiActions.toast({ severity: 'error', summary: 'Report failed', detail: (e as Error).message }));
    } finally {
      setDownloading(false);
    }
  };

  // ---- view settings: density, card view, row expansion, side panel, legend, shortcuts
  const [density, setDensity] = useState<Density>(loadADMDensity);
  const [viewMode, setViewMode] = useState<ViewMode>(loadADMView);
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});
  const [sidebarRow, setSidebarRow] = useState<WorkOrderRow | null>(null);
  const [legendOpen, setLegendOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  useEffect(() => {
    saveSetting(ADM_DENSITY_KEY, density);
  }, [density]);

  useEffect(() => {
    saveSetting(ADM_VIEW_KEY, viewMode);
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

  const rowClassName = (row: WorkOrderRow) => ({
    'woh-row--overdue': isOverdue(row.dueBy) && !['COMPLETED', 'INVOICED', 'CANCELLED'].includes(row.status),
    'woh-row--emergency': row.priority === 'EMERGENCY',
  });


  const header = (
    <div className="woh-table-header">
      <div className="woh-table-header__filters">
        <Calendar value={from} onChange={(e) => e.value && setFrom(e.value as Date)} dateFormat="dd/mm/yy" showIcon />
        <Calendar
          value={to}
          onChange={(e) => e.value && setTo(e.value as Date)}
          dateFormat="dd/mm/yy"
          showIcon
          maxDate={addDays(new Date(), 1)}
        />
        <SearchBox value={searchText} placeholder="Search number, site, asset, requester" onChange={setSearchText} />
        <Dropdown value={status} options={statusOptions} onChange={(e) => setStatus(e.value)} placeholder="Status" />
        <Dropdown value={priority} options={priorityOptions} onChange={(e) => setPriority(e.value)} placeholder="Priority" />
        <Button
          label={overdueOnly ? 'Showing overdue' : 'Overdue only'}
          className={overdueOnly ? 'p-button-warning' : 'p-button-outlined'}
          onClick={() => setOverdueOnly(!overdueOnly)}
        />
        <Button label="Clear" icon="pi pi-filter-slash" className="p-button-text" onClick={clearFilters} />
      </div>
      <div className="woh-table-header__summary">
        <span>{visible.length} work orders</span>
        <span className="woh-total">Total estimated: {formatMoney(totalEstimated)}</span>
        <Button label="Download report" icon="pi pi-download" onClick={handleDownloadReport} loading={downloading} />
      </div>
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
      {ADM_GROUPS.map((group) => renderFieldGroup(row, group))}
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

  const renderCards = () => <div className="woh-card-list">{visible.map(renderCard)}</div>;

  const renderLegend = () => (
    <Dialog header="What the colours mean" visible={legendOpen} onHide={() => setLegendOpen(false)} style={{ width: '34rem' }}>
      <table className="woh-legend">
        <tbody>
          {Object.keys(ADM_STATUS_HELP).map((code) => (
            <tr key={code}>
              <td>
                <StatusTag status={code} />
              </td>
              <td>{ADM_STATUS_HELP[code]}</td>
            </tr>
          ))}
          {Object.keys(ADM_PRIORITY_HELP).map((code) => (
            <tr key={code}>
              <td>
                <PriorityBadge priority={code} />
              </td>
              <td>{ADM_PRIORITY_HELP[code]}</td>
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
        {ADM_SHORTCUTS.map((s) => (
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

  const statusBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    visible.forEach((row) => {
      counts[row.status] = (counts[row.status] || 0) + 1;
    });
    return counts;
  }, [visible]);

  const renderStatusBreakdown = () => (
    <div className="woh-breakdown woh-breakdown--status">
      <h4 className="woh-breakdown__title">By status</h4>
      <div className="woh-breakdown__row">
        <span className="woh-breakdown__label">Draft</span>
        <span className="woh-breakdown__value">{statusBreakdown.DRAFT || 0}</span>
      </div>
      <div className="woh-breakdown__row">
        <span className="woh-breakdown__label">Submitted</span>
        <span className="woh-breakdown__value">{statusBreakdown.SUBMITTED || 0}</span>
      </div>
      <div className="woh-breakdown__row">
        <span className="woh-breakdown__label">Approved</span>
        <span className="woh-breakdown__value">{statusBreakdown.APPROVED || 0}</span>
      </div>
      <div className="woh-breakdown__row">
        <span className="woh-breakdown__label">Rejected</span>
        <span className="woh-breakdown__value">{statusBreakdown.REJECTED || 0}</span>
      </div>
      <div className="woh-breakdown__row">
        <span className="woh-breakdown__label">In Progress</span>
        <span className="woh-breakdown__value">{statusBreakdown.IN_PROGRESS || 0}</span>
      </div>
      <div className="woh-breakdown__row">
        <span className="woh-breakdown__label">Completed</span>
        <span className="woh-breakdown__value">{statusBreakdown.COMPLETED || 0}</span>
      </div>
      <div className="woh-breakdown__row">
        <span className="woh-breakdown__label">Invoiced</span>
        <span className="woh-breakdown__value">{statusBreakdown.INVOICED || 0}</span>
      </div>
      <div className="woh-breakdown__row">
        <span className="woh-breakdown__label">Cancelled</span>
        <span className="woh-breakdown__value">{statusBreakdown.CANCELLED || 0}</span>
      </div>
    </div>
  );

  const priorityBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    visible.forEach((row) => {
      counts[row.priority] = (counts[row.priority] || 0) + 1;
    });
    return counts;
  }, [visible]);

  const renderPriorityBreakdown = () => (
    <div className="woh-breakdown woh-breakdown--priority">
      <h4 className="woh-breakdown__title">By priority</h4>
      <div className="woh-breakdown__row">
        <span className="woh-breakdown__label">Low</span>
        <span className="woh-breakdown__value">{priorityBreakdown.LOW || 0}</span>
      </div>
      <div className="woh-breakdown__row">
        <span className="woh-breakdown__label">Medium</span>
        <span className="woh-breakdown__value">{priorityBreakdown.MEDIUM || 0}</span>
      </div>
      <div className="woh-breakdown__row">
        <span className="woh-breakdown__label">High</span>
        <span className="woh-breakdown__value">{priorityBreakdown.HIGH || 0}</span>
      </div>
      <div className="woh-breakdown__row">
        <span className="woh-breakdown__label">Emergency</span>
        <span className="woh-breakdown__value">{priorityBreakdown.EMERGENCY || 0}</span>
      </div>
    </div>
  );

  const categoryBreakdown = useMemo(() => {
    const counts: Record<string, number> = {};
    visible.forEach((row) => {
      counts[row.category] = (counts[row.category] || 0) + 1;
    });
    return counts;
  }, [visible]);

  const renderCategoryBreakdown = () => (
    <div className="woh-breakdown woh-breakdown--category">
      <h4 className="woh-breakdown__title">By category</h4>
      <div className="woh-breakdown__row">
        <span className="woh-breakdown__label">Hvac</span>
        <span className="woh-breakdown__value">{categoryBreakdown.HVAC || 0}</span>
      </div>
      <div className="woh-breakdown__row">
        <span className="woh-breakdown__label">Electrical</span>
        <span className="woh-breakdown__value">{categoryBreakdown.ELECTRICAL || 0}</span>
      </div>
      <div className="woh-breakdown__row">
        <span className="woh-breakdown__label">Plumbing</span>
        <span className="woh-breakdown__value">{categoryBreakdown.PLUMBING || 0}</span>
      </div>
      <div className="woh-breakdown__row">
        <span className="woh-breakdown__label">Lift</span>
        <span className="woh-breakdown__value">{categoryBreakdown.LIFT || 0}</span>
      </div>
      <div className="woh-breakdown__row">
        <span className="woh-breakdown__label">Fire Safety</span>
        <span className="woh-breakdown__value">{categoryBreakdown.FIRE_SAFETY || 0}</span>
      </div>
      <div className="woh-breakdown__row">
        <span className="woh-breakdown__label">Roofing</span>
        <span className="woh-breakdown__value">{categoryBreakdown.ROOFING || 0}</span>
      </div>
      <div className="woh-breakdown__row">
        <span className="woh-breakdown__label">General</span>
        <span className="woh-breakdown__value">{categoryBreakdown.GENERAL || 0}</span>
      </div>
    </div>
  );

  const renderBreakdowns = () => (
    <div className="woh-breakdowns">
      {renderStatusBreakdown()}
      {renderPriorityBreakdown()}
      {renderCategoryBreakdown()}
    </div>
  );

  // ---- workload panels
  const [workloadTab, setWorkloadTab] = useState<string>('siteName');

  const bySiteName = useMemo(() => {
    const counts = new Map<string, { open: number; late: number; emergency: number; done: number }>();
    visible.forEach((row) => {
      const k = row.siteName ? String(row.siteName) : 'Not set';
      const entry = counts.get(k) || { open: 0, late: 0, emergency: 0, done: 0 };
      if (['COMPLETED', 'INVOICED', 'CANCELLED'].includes(row.status)) {
        entry.done += 1;
      } else {
        entry.open += 1;
        if (isOverdue(row.dueBy)) {
          entry.late += 1;
        }
      }
      if (row.priority === 'EMERGENCY') {
        entry.emergency += 1;
      }
      counts.set(k, entry);
    });
    return Array.from(counts.entries())
      .map(([name, c]) => ({ name, ...c }))
      .sort((a, b) => b.open - a.open || a.name.localeCompare(b.name));
  }, [visible]);

  const renderSiteNameWorkload = () => (
    <table className="woh-workload woh-workload--siteName">
      <thead>
        <tr>
          <th>Site</th>
          <th>Open</th>
          <th>Late</th>
          <th>Emergency</th>
          <th>Finished</th>
        </tr>
      </thead>
      <tbody>
        {bySiteName.slice(0, 25).map((r) => (
          <tr key={r.name} className={r.late > 0 ? 'woh-workload__row--late' : undefined}>
            <td>{r.name}</td>
            <td>{r.open}</td>
            <td>{r.late}</td>
            <td>{r.emergency}</td>
            <td>{r.done}</td>
          </tr>
        ))}
        {bySiteName.length === 0 && (
          <tr>
            <td colSpan={5}>Nothing to show.</td>
          </tr>
        )}
      </tbody>
    </table>
  );

  const bySiteCity = useMemo(() => {
    const counts = new Map<string, { open: number; late: number; emergency: number; done: number }>();
    visible.forEach((row) => {
      const k = row.siteCity ? String(row.siteCity) : 'Not set';
      const entry = counts.get(k) || { open: 0, late: 0, emergency: 0, done: 0 };
      if (['COMPLETED', 'INVOICED', 'CANCELLED'].includes(row.status)) {
        entry.done += 1;
      } else {
        entry.open += 1;
        if (isOverdue(row.dueBy)) {
          entry.late += 1;
        }
      }
      if (row.priority === 'EMERGENCY') {
        entry.emergency += 1;
      }
      counts.set(k, entry);
    });
    return Array.from(counts.entries())
      .map(([name, c]) => ({ name, ...c }))
      .sort((a, b) => b.open - a.open || a.name.localeCompare(b.name));
  }, [visible]);

  const renderSiteCityWorkload = () => (
    <table className="woh-workload woh-workload--siteCity">
      <thead>
        <tr>
          <th>City</th>
          <th>Open</th>
          <th>Late</th>
          <th>Emergency</th>
          <th>Finished</th>
        </tr>
      </thead>
      <tbody>
        {bySiteCity.slice(0, 25).map((r) => (
          <tr key={r.name} className={r.late > 0 ? 'woh-workload__row--late' : undefined}>
            <td>{r.name}</td>
            <td>{r.open}</td>
            <td>{r.late}</td>
            <td>{r.emergency}</td>
            <td>{r.done}</td>
          </tr>
        ))}
        {bySiteCity.length === 0 && (
          <tr>
            <td colSpan={5}>Nothing to show.</td>
          </tr>
        )}
      </tbody>
    </table>
  );

  const byCostCenterCode = useMemo(() => {
    const counts = new Map<string, { open: number; late: number; emergency: number; done: number }>();
    visible.forEach((row) => {
      const k = row.costCenterCode ? String(row.costCenterCode) : 'Not set';
      const entry = counts.get(k) || { open: 0, late: 0, emergency: 0, done: 0 };
      if (['COMPLETED', 'INVOICED', 'CANCELLED'].includes(row.status)) {
        entry.done += 1;
      } else {
        entry.open += 1;
        if (isOverdue(row.dueBy)) {
          entry.late += 1;
        }
      }
      if (row.priority === 'EMERGENCY') {
        entry.emergency += 1;
      }
      counts.set(k, entry);
    });
    return Array.from(counts.entries())
      .map(([name, c]) => ({ name, ...c }))
      .sort((a, b) => b.open - a.open || a.name.localeCompare(b.name));
  }, [visible]);

  const renderCostCenterCodeWorkload = () => (
    <table className="woh-workload woh-workload--costCenterCode">
      <thead>
        <tr>
          <th>Cost center</th>
          <th>Open</th>
          <th>Late</th>
          <th>Emergency</th>
          <th>Finished</th>
        </tr>
      </thead>
      <tbody>
        {byCostCenterCode.slice(0, 25).map((r) => (
          <tr key={r.name} className={r.late > 0 ? 'woh-workload__row--late' : undefined}>
            <td>{r.name}</td>
            <td>{r.open}</td>
            <td>{r.late}</td>
            <td>{r.emergency}</td>
            <td>{r.done}</td>
          </tr>
        ))}
        {byCostCenterCode.length === 0 && (
          <tr>
            <td colSpan={5}>Nothing to show.</td>
          </tr>
        )}
      </tbody>
    </table>
  );

  const byTechnicianName = useMemo(() => {
    const counts = new Map<string, { open: number; late: number; emergency: number; done: number }>();
    visible.forEach((row) => {
      const k = row.technicianName ? String(row.technicianName) : 'Not set';
      const entry = counts.get(k) || { open: 0, late: 0, emergency: 0, done: 0 };
      if (['COMPLETED', 'INVOICED', 'CANCELLED'].includes(row.status)) {
        entry.done += 1;
      } else {
        entry.open += 1;
        if (isOverdue(row.dueBy)) {
          entry.late += 1;
        }
      }
      if (row.priority === 'EMERGENCY') {
        entry.emergency += 1;
      }
      counts.set(k, entry);
    });
    return Array.from(counts.entries())
      .map(([name, c]) => ({ name, ...c }))
      .sort((a, b) => b.open - a.open || a.name.localeCompare(b.name));
  }, [visible]);

  const renderTechnicianNameWorkload = () => (
    <table className="woh-workload woh-workload--technicianName">
      <thead>
        <tr>
          <th>Technician</th>
          <th>Open</th>
          <th>Late</th>
          <th>Emergency</th>
          <th>Finished</th>
        </tr>
      </thead>
      <tbody>
        {byTechnicianName.slice(0, 25).map((r) => (
          <tr key={r.name} className={r.late > 0 ? 'woh-workload__row--late' : undefined}>
            <td>{r.name}</td>
            <td>{r.open}</td>
            <td>{r.late}</td>
            <td>{r.emergency}</td>
            <td>{r.done}</td>
          </tr>
        ))}
        {byTechnicianName.length === 0 && (
          <tr>
            <td colSpan={5}>Nothing to show.</td>
          </tr>
        )}
      </tbody>
    </table>
  );

  const byRequesterEmail = useMemo(() => {
    const counts = new Map<string, { open: number; late: number; emergency: number; done: number }>();
    visible.forEach((row) => {
      const k = row.requesterEmail ? String(row.requesterEmail) : 'Not set';
      const entry = counts.get(k) || { open: 0, late: 0, emergency: 0, done: 0 };
      if (['COMPLETED', 'INVOICED', 'CANCELLED'].includes(row.status)) {
        entry.done += 1;
      } else {
        entry.open += 1;
        if (isOverdue(row.dueBy)) {
          entry.late += 1;
        }
      }
      if (row.priority === 'EMERGENCY') {
        entry.emergency += 1;
      }
      counts.set(k, entry);
    });
    return Array.from(counts.entries())
      .map(([name, c]) => ({ name, ...c }))
      .sort((a, b) => b.open - a.open || a.name.localeCompare(b.name));
  }, [visible]);

  const renderRequesterEmailWorkload = () => (
    <table className="woh-workload woh-workload--requesterEmail">
      <thead>
        <tr>
          <th>Requester</th>
          <th>Open</th>
          <th>Late</th>
          <th>Emergency</th>
          <th>Finished</th>
        </tr>
      </thead>
      <tbody>
        {byRequesterEmail.slice(0, 25).map((r) => (
          <tr key={r.name} className={r.late > 0 ? 'woh-workload__row--late' : undefined}>
            <td>{r.name}</td>
            <td>{r.open}</td>
            <td>{r.late}</td>
            <td>{r.emergency}</td>
            <td>{r.done}</td>
          </tr>
        ))}
        {byRequesterEmail.length === 0 && (
          <tr>
            <td colSpan={5}>Nothing to show.</td>
          </tr>
        )}
      </tbody>
    </table>
  );

  const byAssetCategory = useMemo(() => {
    const counts = new Map<string, { open: number; late: number; emergency: number; done: number }>();
    visible.forEach((row) => {
      const k = row.assetCategory ? String(row.assetCategory) : 'Not set';
      const entry = counts.get(k) || { open: 0, late: 0, emergency: 0, done: 0 };
      if (['COMPLETED', 'INVOICED', 'CANCELLED'].includes(row.status)) {
        entry.done += 1;
      } else {
        entry.open += 1;
        if (isOverdue(row.dueBy)) {
          entry.late += 1;
        }
      }
      if (row.priority === 'EMERGENCY') {
        entry.emergency += 1;
      }
      counts.set(k, entry);
    });
    return Array.from(counts.entries())
      .map(([name, c]) => ({ name, ...c }))
      .sort((a, b) => b.open - a.open || a.name.localeCompare(b.name));
  }, [visible]);

  const renderAssetCategoryWorkload = () => (
    <table className="woh-workload woh-workload--assetCategory">
      <thead>
        <tr>
          <th>Asset type</th>
          <th>Open</th>
          <th>Late</th>
          <th>Emergency</th>
          <th>Finished</th>
        </tr>
      </thead>
      <tbody>
        {byAssetCategory.slice(0, 25).map((r) => (
          <tr key={r.name} className={r.late > 0 ? 'woh-workload__row--late' : undefined}>
            <td>{r.name}</td>
            <td>{r.open}</td>
            <td>{r.late}</td>
            <td>{r.emergency}</td>
            <td>{r.done}</td>
          </tr>
        ))}
        {byAssetCategory.length === 0 && (
          <tr>
            <td colSpan={5}>Nothing to show.</td>
          </tr>
        )}
      </tbody>
    </table>
  );

  const ageBuckets = useMemo(() => {
    const buckets = [
      { label: 'Under a day', max: 1, count: 0 },
      { label: '1 to 3 days', max: 3, count: 0 },
      { label: '3 to 7 days', max: 7, count: 0 },
      { label: '1 to 2 weeks', max: 14, count: 0 },
      { label: '2 to 4 weeks', max: 28, count: 0 },
      { label: 'Over 4 weeks', max: Number.MAX_SAFE_INTEGER, count: 0 },
    ];
    const now = Date.now();
    visible.forEach((row) => {
      if (['COMPLETED', 'INVOICED', 'CANCELLED'].includes(row.status)) {
        return;
      }
      const days = (now - new Date(row.createdAt).getTime()) / 86400000;
      const bucket = buckets.find((b) => days < b.max);
      if (bucket) {
        bucket.count += 1;
      }
    });
    return buckets;
  }, [visible]);

  const renderAgeBuckets = () => (
    <div className="woh-age-buckets">
      {ageBuckets.map((b) => (
        <div key={b.label} className="woh-age-buckets__item">
          <span className="woh-age-buckets__label">{b.label}</span>
          <span className="woh-age-buckets__value">{b.count}</span>
        </div>
      ))}
    </div>
  );

  const WORKLOAD_TABS: { key: string; label: string; render: () => React.ReactNode }[] = [
    { key: 'siteName', label: 'Site', render: renderSiteNameWorkload },
    { key: 'siteCity', label: 'City', render: renderSiteCityWorkload },
    { key: 'costCenterCode', label: 'Cost center', render: renderCostCenterCodeWorkload },
    { key: 'technicianName', label: 'Technician', render: renderTechnicianNameWorkload },
    { key: 'requesterEmail', label: 'Requester', render: renderRequesterEmailWorkload },
    { key: 'assetCategory', label: 'Asset type', render: renderAssetCategoryWorkload },
  ];

  const renderWorkload = () => {
    const active = WORKLOAD_TABS.find((t) => t.key === workloadTab) || WORKLOAD_TABS[0];
    return (
      <div className="woh-workload-panel">
        <div className="woh-workload-panel__tabs">
          {WORKLOAD_TABS.map((t) => (
            <Button
              key={t.key}
              label={t.label}
              className={`p-button-sm ${t.key === active.key ? '' : 'p-button-outlined'}`}
              onClick={() => setWorkloadTab(t.key)}
            />
          ))}
        </div>
        {renderAgeBuckets()}
        {active.render()}
      </div>
    );
  };

  return (
    <div className="woh-screen woh-admin-console">
      <PageHeader title="All work orders" subtitle="Admin console" actions={<Button icon="pi pi-refresh" onClick={reload} />} />
      <ErrorBanner error={error} />
      {renderViewToolbar()}
      {renderBreakdowns()}
      {renderWorkload()}
      {viewMode === 'cards' && renderCards()}
      {viewMode === 'table' && (
      <DataTable
        value={visible}
        header={header}
        loading={loading}
        paginator
        rows={DEFAULT_PAGE_SIZE}
        rowsPerPageOptions={PAGE_SIZES}
        dataKey="id"
        sortField="createdAt"
        sortOrder={-1}
        responsiveLayout="scroll"
        emptyMessage={<EmptyState message="No work orders in this range" />}
        className={`woh-table woh-table--${density}`}
        expandedRows={expandedRows}
        onRowToggle={(e) => setExpandedRows(e.data as Record<string, boolean>)}
        rowExpansionTemplate={renderExpansion}
        rowClassName={rowClassName}
        onRowDoubleClick={(e) => setSidebarRow(e.data as WorkOrderRow)}
      >
        <Column expander style={{ width: '3rem' }} />
        <Column
          field="orderNumber"
          header="Number"
          sortable
          body={(r: WorkOrderRow) => (
            <button type="button" className="woh-link" onClick={() => history.push(`/work-orders/${r.id}`)}>
              {r.orderNumber}
            </button>
          )}
        />
        <Column field="createdAt" header="Raised" sortable body={(r: WorkOrderRow) => formatDate(r.createdAt)} />
        <Column field="requesterEmail" header="Requester" sortable />
        <Column field="siteName" header="Site" sortable />
        <Column field="assetTag" header="Asset" body={(r: WorkOrderRow) => r.assetTag || '—'} />
        <Column field="priority" header="Priority" sortable body={(r: WorkOrderRow) => <PriorityBadge priority={r.priority} />} />
        <Column field="description" header="Description" body={(r: WorkOrderRow) => truncate(r.description, 50)} />
        <Column field="technicianName" header="Technician" body={(r: WorkOrderRow) => r.technicianName || 'Unassigned'} />
        <Column
          field="estimatedCost"
          header="Estimated"
          sortable
          body={(r: WorkOrderRow) => formatMoney(r.estimatedCost, r.currency)}
        />
        <Column field="dueBy" header="Due" body={(r: WorkOrderRow) => formatDate(r.dueBy)} />
        <Column field="status" header="Status" sortable body={(r: WorkOrderRow) => <StatusTag status={r.status} />} />
      </DataTable>
      )}
      {renderSidebar()}
      {renderLegend()}
      {renderShortcuts()}
    </div>
  );
};

export default AdminConsoleWeb;
