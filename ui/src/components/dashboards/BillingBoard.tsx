import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Dropdown } from 'primereact/dropdown';
import React, { useEffect, useMemo, useState } from 'react';
import { useHistory } from 'react-router-dom';
import { Invoice, InvoiceStatus } from '../../models/invoice';
import { useAppDispatch, useAppSelector } from '../../store';
import { invoiceActions } from '../../store/slices/invoicesSlice';
import { DEFAULT_PAGE_SIZE, PAGE_SIZES } from '../../utils/constants';
import { formatDate, formatDateTime, formatMoney, titleCase } from '../../utils/format';
import EmptyState from '../common/EmptyState';
import ErrorBanner from '../common/ErrorBanner';
import PageHeader from '../common/PageHeader';
import SearchBox from '../common/SearchBox';
import StatusTag from '../common/StatusTag';
import { Sidebar } from 'primereact/sidebar';
import { Dialog } from 'primereact/dialog';

const STATUSES: InvoiceStatus[] = ['ISSUED', 'PAID', 'DISPUTED', 'VOID'];
const statusOptions = STATUSES.map((s) => ({ label: titleCase(s), value: s }));

// ---------------------------------------------------------------- field metadata

type FieldKind = 'text' | 'number' | 'money' | 'date';

interface FieldMeta {
  key: keyof Invoice;
  label: string;
  kind: FieldKind;
  group: string;
  help: string;
}

const INV_FIELDS: FieldMeta[] = [
  {
    key: 'invoiceNumber',
    label: 'Invoice',
    kind: 'text',
    group: 'Reference',
    help: 'The invoice number.',
  },
  {
    key: 'status',
    label: 'Status',
    kind: 'text',
    group: 'Reference',
    help: 'Issued, paid, disputed or void.',
  },
  {
    key: 'workOrderId',
    label: 'Work order id',
    kind: 'number',
    group: 'Reference',
    help: 'The work order this invoice is for.',
  },
  {
    key: 'labourTotal',
    label: 'Labour',
    kind: 'money',
    group: 'Money',
    help: 'Hours times the technician\'s rate.',
  },
  {
    key: 'partsTotal',
    label: 'Parts',
    kind: 'money',
    group: 'Money',
    help: 'Parts fitted on the job.',
  },
  {
    key: 'taxTotal',
    label: 'VAT',
    kind: 'money',
    group: 'Money',
    help: 'VAT at 20%.',
  },
  {
    key: 'grandTotal',
    label: 'Total',
    kind: 'money',
    group: 'Money',
    help: 'Everything including VAT.',
  },
  {
    key: 'currency',
    label: 'Currency',
    kind: 'text',
    group: 'Money',
    help: 'Invoice currency.',
  },
  {
    key: 'issuedOn',
    label: 'Issued',
    kind: 'date',
    group: 'Dates',
    help: 'When the invoice was issued.',
  },
  {
    key: 'costCenterCode',
    label: 'Cost center',
    kind: 'text',
    group: 'People',
    help: 'The budget charged.',
  },
];

const INV_GROUPS: string[] = ['Reference', 'Money', 'Dates', 'People'];

const INV_STATUS_HELP: Record<string, string> = {
  ISSUED: 'Sent and waiting for payment.',
  PAID: 'Payment recorded.',
  DISPUTED: 'The customer has queried it.',
  VOID: 'Cancelled; not payable.',
};

const INV_SHORTCUTS: { key: string; action: string }[] = [
  { key: '?', action: 'Show or hide this list of shortcuts' },
  { key: 'l', action: 'Show or hide the colour legend' },
  { key: 'd', action: 'Switch between normal and compact rows' },
  { key: 'v', action: 'Switch between table and card view' },
  { key: 'e', action: 'Expand every row on this page' },
  { key: 'c', action: 'Collapse every row' },
  { key: 'Esc', action: 'Close the open panel' },
];

const INV_DENSITY_KEY = 'woh.billing.density';
const INV_VIEW_KEY = 'woh.billing.view';

type Density = 'normal' | 'compact';
type ViewMode = 'table' | 'cards';

const loadINVDensity = (): Density => {
  try {
    return window.localStorage.getItem(INV_DENSITY_KEY) === 'compact' ? 'compact' : 'normal';
  } catch (e) {
    return 'normal';
  }
};

const loadINVView = (): ViewMode => {
  try {
    return window.localStorage.getItem(INV_VIEW_KEY) === 'cards' ? 'cards' : 'table';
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
const formatField = (row: Invoice, meta: FieldMeta): string => {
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

const fieldsIn = (group: string): FieldMeta[] => INV_FIELDS.filter((f) => f.group === group);

/** Invoice: The invoice number. */
const renderInvoiceNumberValue = (row: Invoice): React.ReactNode => {
  const meta = INV_FIELDS.find((f) => f.key === 'invoiceNumber');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--text" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Status: Issued, paid, disputed or void. */
const renderStatusValue = (row: Invoice): React.ReactNode => {
  const meta = INV_FIELDS.find((f) => f.key === 'status');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--text" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Work order id: The work order this invoice is for. */
const renderWorkOrderIdValue = (row: Invoice): React.ReactNode => {
  const meta = INV_FIELDS.find((f) => f.key === 'workOrderId');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--number" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Labour: Hours times the technician's rate. */
const renderLabourTotalValue = (row: Invoice): React.ReactNode => {
  const meta = INV_FIELDS.find((f) => f.key === 'labourTotal');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--money" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Parts: Parts fitted on the job. */
const renderPartsTotalValue = (row: Invoice): React.ReactNode => {
  const meta = INV_FIELDS.find((f) => f.key === 'partsTotal');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--money" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** VAT: VAT at 20%. */
const renderTaxTotalValue = (row: Invoice): React.ReactNode => {
  const meta = INV_FIELDS.find((f) => f.key === 'taxTotal');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--money" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Total: Everything including VAT. */
const renderGrandTotalValue = (row: Invoice): React.ReactNode => {
  const meta = INV_FIELDS.find((f) => f.key === 'grandTotal');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--money" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Currency: Invoice currency. */
const renderCurrencyValue = (row: Invoice): React.ReactNode => {
  const meta = INV_FIELDS.find((f) => f.key === 'currency');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--text" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Issued: When the invoice was issued. */
const renderIssuedOnValue = (row: Invoice): React.ReactNode => {
  const meta = INV_FIELDS.find((f) => f.key === 'issuedOn');
  if (!meta) {
    return null;
  }
  return (
    <span className="woh-field-value woh-field-value--date" title={meta.help}>
      {formatField(row, meta)}
    </span>
  );
};

/** Cost center: The budget charged. */
const renderCostCenterCodeValue = (row: Invoice): React.ReactNode => {
  const meta = INV_FIELDS.find((f) => f.key === 'costCenterCode');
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
 * Invoices for finance. Totals are formatted as money; selecting a row opens settlement.
 */
const BillingBoard: React.FC = () => {
  const dispatch = useAppDispatch();
  const history = useHistory();
  const { items, loading, error } = useAppSelector((s) => s.invoices);
  const [status, setStatus] = useState<InvoiceStatus>('ISSUED');
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    dispatch(invoiceActions.load(status));
  }, [dispatch, status]);

  const visible = useMemo(() => {
    const needle = searchText.trim().toLowerCase();
    return items.filter(
      (i) => !needle || i.invoiceNumber.toLowerCase().includes(needle) || (i.costCenterCode || '').toLowerCase().includes(needle),
    );
  }, [items, searchText]);

  const outstanding = useMemo(
    () => visible.filter((i) => i.status === 'ISSUED').reduce((sum, i) => sum + i.grandTotal, 0),
    [visible],
  );

  // ---- view settings: density, card view, row expansion, side panel, legend, shortcuts
  const [density, setDensity] = useState<Density>(loadINVDensity);
  const [viewMode, setViewMode] = useState<ViewMode>(loadINVView);
  const [expandedRows, setExpandedRows] = useState<Record<string, boolean>>({});
  const [sidebarRow, setSidebarRow] = useState<Invoice | null>(null);
  const [legendOpen, setLegendOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  useEffect(() => {
    saveSetting(INV_DENSITY_KEY, density);
  }, [density]);

  useEffect(() => {
    saveSetting(INV_VIEW_KEY, viewMode);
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

  const rowClassName = (row: Invoice) => ({
    'woh-row--selected': sidebarRow !== null && sidebarRow.id === row.id,
  });


  const header = (
    <div className="woh-table-header">
      <div className="woh-table-header__filters">
        <SearchBox value={searchText} placeholder="Search invoice or cost center" onChange={setSearchText} />
        <Dropdown value={status} options={statusOptions} onChange={(e) => setStatus(e.value)} />
      </div>
      <div className="woh-table-header__summary">
        <span>{visible.length} invoices</span>
        {status === 'ISSUED' && <span className="woh-total">Outstanding: {formatMoney(outstanding)}</span>}
      </div>
    </div>
  );

  const actionsBody = (i: Invoice) => (
    <div className="woh-row-actions">
      <Button
        icon="pi pi-wallet"
        className="p-button-rounded p-button-text"
        tooltip="Settle"
        onClick={() => {
          dispatch(invoiceActions.select(i));
          history.push(`/billing/${i.id}/settle`);
        }}
      />
    </div>
  );

  // ---- view templates
  const renderFieldGroup = (row: Invoice, group: string) => (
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

  const renderExpansion = (row: Invoice) => (
    <div className="woh-expansion">
      {INV_GROUPS.map((group) => renderFieldGroup(row, group))}
      <div className="woh-expansion__actions">
        <Button label="Open side panel" icon="pi pi-window-maximize" className="p-button-text p-button-sm" onClick={() => setSidebarRow(row)} />
      </div>
    </div>
  );

  const renderSidebar = () => (
    <Sidebar visible={!!sidebarRow} position="right" onHide={() => setSidebarRow(null)} className="woh-sidebar" style={{ width: '32rem' }}>
      {sidebarRow && (
        <div className="woh-sidebar__body">
          <h3 className="woh-sidebar__title">{sidebarRow.invoiceNumber}</h3>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Invoice</span>
            {renderInvoiceNumberValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Status</span>
            {renderStatusValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Work order id</span>
            {renderWorkOrderIdValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Labour</span>
            {renderLabourTotalValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Parts</span>
            {renderPartsTotalValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">VAT</span>
            {renderTaxTotalValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Total</span>
            {renderGrandTotalValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Currency</span>
            {renderCurrencyValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Issued</span>
            {renderIssuedOnValue(sidebarRow)}
          </div>
          <div className="woh-sidebar__row">
            <span className="woh-sidebar__label">Cost center</span>
            {renderCostCenterCodeValue(sidebarRow)}
          </div>
        </div>
      )}
    </Sidebar>
  );

  const renderCard = (row: Invoice) => (
    <div key={row.id} className={`woh-card woh-card--${density}`}>
      <div className="woh-card__top">
        <strong>{row.invoiceNumber}</strong>
        <Button icon="pi pi-angle-right" className="p-button-rounded p-button-text p-button-sm" onClick={() => setSidebarRow(row)} />
      </div>
      <div className="woh-card__row">
        <span className="woh-card__label">Status</span>
        {renderStatusValue(row)}
      </div>
      <div className="woh-card__row">
        <span className="woh-card__label">Work order id</span>
        {renderWorkOrderIdValue(row)}
      </div>
      <div className="woh-card__row">
        <span className="woh-card__label">Labour</span>
        {renderLabourTotalValue(row)}
      </div>
      <div className="woh-card__row">
        <span className="woh-card__label">Parts</span>
        {renderPartsTotalValue(row)}
      </div>
      <div className="woh-card__row">
        <span className="woh-card__label">VAT</span>
        {renderTaxTotalValue(row)}
      </div>
      <div className="woh-card__row">
        <span className="woh-card__label">Total</span>
        {renderGrandTotalValue(row)}
      </div>
    </div>
  );

  const renderCards = () => <div className="woh-card-list">{visible.map(renderCard)}</div>;

  const renderLegend = () => (
    <Dialog header="What the colours mean" visible={legendOpen} onHide={() => setLegendOpen(false)} style={{ width: '34rem' }}>
      <table className="woh-legend">
        <tbody>
          {Object.keys(INV_STATUS_HELP).map((code) => (
            <tr key={code}>
              <td>
                <StatusTag status={code} />
              </td>
              <td>{INV_STATUS_HELP[code]}</td>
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
        {INV_SHORTCUTS.map((s) => (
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
    <div className="woh-screen woh-billing-board">
      <PageHeader title="Invoices" subtitle="Billing" />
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
        rowsPerPageOptions={PAGE_SIZES}
        dataKey="id"
        responsiveLayout="scroll"
        emptyMessage={<EmptyState message="No invoices" />}
        className={`woh-table woh-table--${density}`}
        expandedRows={expandedRows}
        onRowToggle={(e) => setExpandedRows(e.data as Record<string, boolean>)}
        rowExpansionTemplate={renderExpansion}
        rowClassName={rowClassName}
        onRowDoubleClick={(e) => setSidebarRow(e.data as Invoice)}
      >
        <Column expander style={{ width: '3rem' }} />
        <Column field="invoiceNumber" header="Invoice" sortable />
        <Column field="issuedOn" header="Issued" sortable body={(i: Invoice) => formatDate(i.issuedOn)} />
        <Column field="costCenterCode" header="Cost center" sortable />
        <Column field="labourTotal" header="Labour" body={(i: Invoice) => formatMoney(i.labourTotal, i.currency)} />
        <Column field="partsTotal" header="Parts" body={(i: Invoice) => formatMoney(i.partsTotal, i.currency)} />
        <Column field="taxTotal" header="VAT" body={(i: Invoice) => formatMoney(i.taxTotal, i.currency)} />
        <Column field="grandTotal" header="Total" sortable body={(i: Invoice) => formatMoney(i.grandTotal, i.currency)} />
        <Column field="status" header="Status" body={(i: Invoice) => <StatusTag status={i.status} />} />
        <Column header="" body={actionsBody} style={{ width: '6rem' }} />
      </DataTable>
      )}
      {renderSidebar()}
      {renderLegend()}
      {renderShortcuts()}
    </div>
  );
};

export default BillingBoard;
