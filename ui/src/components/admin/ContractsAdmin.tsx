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

interface ContractRow {
  id: number;
  reference: string | number | null;
  customerAccount: string | number | null;
  startDate: string | number | null;
  endDate: string | number | null;
  annualValue: string | number | null;
  noticeDays: string | number | null;
  autoRenew: string | number | null;
  slaPolicy: string | number | null;
  accountManager: string | number | null;
}

/** Reference data maintenance: Contracts. */
const ContractsAdmin: React.FC = () => {
  const [rows, setRows] = useState<ContractRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<ContractRow | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await getJson<ContractRow[]>(`/api/contracts${query ? `?q=${encodeURIComponent(query)}` : ''}`));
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
        await putJson(`/api/contracts/${editing.id}`, editing);
      } else {
        await postJson('/api/contracts', editing);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const blank = (): ContractRow => ({ id: 0, reference: '', customerAccount: '', startDate: '', endDate: '', annualValue: '', noticeDays: '', autoRenew: '', slaPolicy: '', accountManager: '' });

  return (
    <div className="woh-screen woh-admin-ref">
      <PageHeader
        title="Contracts"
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
        onRowSelect={(e) => setEditing(e.data as ContractRow)}
        responsiveLayout="scroll"
        className="woh-table"
      >
        <Column field="reference" header="Reference" sortable />
        <Column field="customerAccount" header="Customer account" sortable />
        <Column field="startDate" header="Start" sortable />
        <Column field="endDate" header="End" sortable />
        <Column field="annualValue" header="Annual value" sortable />
        <Column field="noticeDays" header="Notice (days)" sortable />
        <Column field="autoRenew" header="Auto renew" sortable />
        <Column field="slaPolicy" header="SLA policy" sortable />
        <Column field="accountManager" header="Account manager" sortable />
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
            <label htmlFor="contracts-reference">Reference</label>
            <InputText
              id="contracts-reference"
              value={editing ? String(editing.reference ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, reference: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="contracts-customerAccount">Customer account</label>
            <InputText
              id="contracts-customerAccount"
              value={editing ? String(editing.customerAccount ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, customerAccount: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="contracts-startDate">Start</label>
            <InputText
              id="contracts-startDate"
              value={editing ? String(editing.startDate ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, startDate: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="contracts-endDate">End</label>
            <InputText
              id="contracts-endDate"
              value={editing ? String(editing.endDate ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, endDate: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="contracts-annualValue">Annual value</label>
            <InputText
              id="contracts-annualValue"
              value={editing ? String(editing.annualValue ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, annualValue: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="contracts-noticeDays">Notice (days)</label>
            <InputText
              id="contracts-noticeDays"
              value={editing ? String(editing.noticeDays ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, noticeDays: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="contracts-autoRenew">Auto renew</label>
            <InputText
              id="contracts-autoRenew"
              value={editing ? String(editing.autoRenew ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, autoRenew: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="contracts-slaPolicy">SLA policy</label>
            <InputText
              id="contracts-slaPolicy"
              value={editing ? String(editing.slaPolicy ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, slaPolicy: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="contracts-accountManager">Account manager</label>
            <InputText
              id="contracts-accountManager"
              value={editing ? String(editing.accountManager ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, accountManager: e.target.value })}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default ContractsAdmin;
