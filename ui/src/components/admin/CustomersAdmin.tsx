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

interface CustomerRow {
  id: number;
  name: string | number | null;
  accountCode: string | number | null;
  region: string | number | null;
  billingEmail: string | number | null;
  phone: string | number | null;
  vatNumber: string | number | null;
  paymentTermsDays: string | number | null;
  creditLimit: string | number | null;
  accountManager: string | number | null;
  status: string | number | null;
}

/** Reference data maintenance: Customers. */
const CustomersAdmin: React.FC = () => {
  const [rows, setRows] = useState<CustomerRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<CustomerRow | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await getJson<CustomerRow[]>(`/api/customers${query ? `?q=${encodeURIComponent(query)}` : ''}`));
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
        await putJson(`/api/customers/${editing.id}`, editing);
      } else {
        await postJson('/api/customers', editing);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const blank = (): CustomerRow => ({ id: 0, name: '', accountCode: '', region: '', billingEmail: '', phone: '', vatNumber: '', paymentTermsDays: '', creditLimit: '', accountManager: '', status: '' });

  return (
    <div className="woh-screen woh-admin-ref">
      <PageHeader
        title="Customers"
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
        onRowSelect={(e) => setEditing(e.data as CustomerRow)}
        responsiveLayout="scroll"
        className="woh-table"
      >
        <Column field="name" header="Name" sortable />
        <Column field="accountCode" header="Account code" sortable />
        <Column field="region" header="Region" sortable />
        <Column field="billingEmail" header="Billing e-mail" sortable />
        <Column field="phone" header="Phone" sortable />
        <Column field="vatNumber" header="VAT number" sortable />
        <Column field="paymentTermsDays" header="Payment terms (days)" sortable />
        <Column field="creditLimit" header="Credit limit" sortable />
        <Column field="accountManager" header="Account manager" sortable />
        <Column field="status" header="Status" sortable />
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
            <label htmlFor="customers-name">Name</label>
            <InputText
              id="customers-name"
              value={editing ? String(editing.name ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, name: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="customers-accountCode">Account code</label>
            <InputText
              id="customers-accountCode"
              value={editing ? String(editing.accountCode ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, accountCode: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="customers-region">Region</label>
            <InputText
              id="customers-region"
              value={editing ? String(editing.region ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, region: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="customers-billingEmail">Billing e-mail</label>
            <InputText
              id="customers-billingEmail"
              value={editing ? String(editing.billingEmail ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, billingEmail: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="customers-phone">Phone</label>
            <InputText
              id="customers-phone"
              value={editing ? String(editing.phone ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, phone: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="customers-vatNumber">VAT number</label>
            <InputText
              id="customers-vatNumber"
              value={editing ? String(editing.vatNumber ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, vatNumber: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="customers-paymentTermsDays">Payment terms (days)</label>
            <InputText
              id="customers-paymentTermsDays"
              value={editing ? String(editing.paymentTermsDays ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, paymentTermsDays: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="customers-creditLimit">Credit limit</label>
            <InputText
              id="customers-creditLimit"
              value={editing ? String(editing.creditLimit ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, creditLimit: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="customers-accountManager">Account manager</label>
            <InputText
              id="customers-accountManager"
              value={editing ? String(editing.accountManager ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, accountManager: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="customers-status">Status</label>
            <InputText
              id="customers-status"
              value={editing ? String(editing.status ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, status: e.target.value })}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default CustomersAdmin;
