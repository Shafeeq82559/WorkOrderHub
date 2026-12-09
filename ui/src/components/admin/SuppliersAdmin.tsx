import { Button } from 'primereact/button';
import { Column } from 'primereact/column';
import { DataTable } from 'primereact/datatable';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';
import React, { useCallback, useEffect, useState } from 'react';
import { getJson, postJson, putJson } from '../../api/client';
import { DEFAULT_PAGE_SIZE } from '../../utils/constants';
import ErrorBanner from '../common/ErrorBanner';
import PageHeader from '../common/PageHeader';
import SearchBox from '../common/SearchBox';

interface SupplierRow {
  id: number;
  name: string | number | null;
  accountCode: string | number | null;
  contactName: string | number | null;
  contactEmail: string | number | null;
  phone: string | number | null;
  leadTimeDays: string | number | null;
  preferred: string | number | null;
  paymentTermsDays: string | number | null;
  rating: string | number | null;
}

/** Reference data maintenance: Suppliers. */
const SuppliersAdmin: React.FC = () => {
  const [rows, setRows] = useState<SupplierRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<SupplierRow | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await getJson<SupplierRow[]>(`/api/suppliers${query ? `?q=${encodeURIComponent(query)}` : ''}`));
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setLoading(false);
    }
  }, [query]);

  useEffect(() => {
    load();
  }, [load]);

  const save = async () => {
    if (!editing) {
      return;
    }
    setSaving(true);
    try {
      if (editing.id) {
        await putJson(`/api/suppliers/${editing.id}`, editing);
      } else {
        await postJson('/api/suppliers', editing);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const blank = (): SupplierRow => ({ id: 0, name: '', accountCode: '', contactName: '', contactEmail: '', phone: '', leadTimeDays: '', preferred: '', paymentTermsDays: '', rating: '' });

  return (
    <div className="woh-screen woh-admin-ref">
      <PageHeader
        title="Suppliers"
        subtitle="Reference data"
        actions={<Button label="Add" icon="pi pi-plus" onClick={() => setEditing(blank())} />}
      />
      <ErrorBanner error={error} />
      <DataTable
        value={rows}
        loading={loading}
        paginator
        rows={DEFAULT_PAGE_SIZE}
        dataKey="id"
        header={<SearchBox value={query} onChange={setQuery} />}
        selectionMode="single"
        onRowSelect={(e) => setEditing(e.data as SupplierRow)}
        responsiveLayout="scroll"
        className="woh-table"
      >
        <Column field="name" header="Name" sortable />
        <Column field="accountCode" header="Account code" sortable />
        <Column field="contactName" header="Contact" sortable />
        <Column field="contactEmail" header="Contact e-mail" sortable />
        <Column field="phone" header="Phone" sortable />
        <Column field="leadTimeDays" header="Lead time (days)" sortable />
        <Column field="preferred" header="Preferred" sortable />
        <Column field="paymentTermsDays" header="Payment terms (days)" sortable />
        <Column field="rating" header="Rating" sortable />
      </DataTable>
      <Dialog
        header={editing && editing.id ? 'Edit' : 'Add'}
        visible={!!editing}
        onHide={() => setEditing(null)}
        style={{ width: '32rem' }}
        footer={
          <div>
            <Button label="Cancel" className="p-button-text" onClick={() => setEditing(null)} />
            <Button label="Save" onClick={save} loading={saving} />
          </div>
        }
      >
        <div className="woh-form-grid">
          <div className="woh-field">
            <label htmlFor="suppliers-name">Name</label>
            <InputText
              id="suppliers-name"
              value={editing ? String(editing.name ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, name: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="suppliers-accountCode">Account code</label>
            <InputText
              id="suppliers-accountCode"
              value={editing ? String(editing.accountCode ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, accountCode: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="suppliers-contactName">Contact</label>
            <InputText
              id="suppliers-contactName"
              value={editing ? String(editing.contactName ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, contactName: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="suppliers-contactEmail">Contact e-mail</label>
            <InputText
              id="suppliers-contactEmail"
              value={editing ? String(editing.contactEmail ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, contactEmail: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="suppliers-phone">Phone</label>
            <InputText
              id="suppliers-phone"
              value={editing ? String(editing.phone ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, phone: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="suppliers-leadTimeDays">Lead time (days)</label>
            <InputText
              id="suppliers-leadTimeDays"
              value={editing ? String(editing.leadTimeDays ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, leadTimeDays: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="suppliers-preferred">Preferred</label>
            <InputText
              id="suppliers-preferred"
              value={editing ? String(editing.preferred ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, preferred: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="suppliers-paymentTermsDays">Payment terms (days)</label>
            <InputText
              id="suppliers-paymentTermsDays"
              value={editing ? String(editing.paymentTermsDays ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, paymentTermsDays: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="suppliers-rating">Rating</label>
            <InputText
              id="suppliers-rating"
              value={editing ? String(editing.rating ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, rating: e.target.value })}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default SuppliersAdmin;
