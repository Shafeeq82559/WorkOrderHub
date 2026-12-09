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

interface CostCenterRow {
  id: number;
  code: string | number | null;
  name: string | number | null;
  ownerEmail: string | number | null;
  deputyEmail: string | number | null;
  annualBudget: string | number | null;
  department: string | number | null;
  ledgerCode: string | number | null;
  active: string | number | null;
}

/** Reference data maintenance: CostCenters. */
const CostCentersAdmin: React.FC = () => {
  const [rows, setRows] = useState<CostCenterRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<CostCenterRow | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await getJson<CostCenterRow[]>(`/api/cost-centers${query ? `?q=${encodeURIComponent(query)}` : ''}`));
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
        await putJson(`/api/cost-centers/${editing.id}`, editing);
      } else {
        await postJson('/api/cost-centers', editing);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const blank = (): CostCenterRow => ({ id: 0, code: '', name: '', ownerEmail: '', deputyEmail: '', annualBudget: '', department: '', ledgerCode: '', active: '' });

  return (
    <div className="woh-screen woh-admin-ref">
      <PageHeader
        title="Cost Centers"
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
        onRowSelect={(e) => setEditing(e.data as CostCenterRow)}
        responsiveLayout="scroll"
        className="woh-table"
      >
        <Column field="code" header="Code" sortable />
        <Column field="name" header="Name" sortable />
        <Column field="ownerEmail" header="Owner" sortable />
        <Column field="deputyEmail" header="Deputy" sortable />
        <Column field="annualBudget" header="Annual budget" sortable />
        <Column field="department" header="Department" sortable />
        <Column field="ledgerCode" header="Ledger code" sortable />
        <Column field="active" header="Active" sortable />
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
            <label htmlFor="cost-centers-code">Code</label>
            <InputText
              id="cost-centers-code"
              value={editing ? String(editing.code ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, code: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="cost-centers-name">Name</label>
            <InputText
              id="cost-centers-name"
              value={editing ? String(editing.name ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, name: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="cost-centers-ownerEmail">Owner</label>
            <InputText
              id="cost-centers-ownerEmail"
              value={editing ? String(editing.ownerEmail ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, ownerEmail: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="cost-centers-deputyEmail">Deputy</label>
            <InputText
              id="cost-centers-deputyEmail"
              value={editing ? String(editing.deputyEmail ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, deputyEmail: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="cost-centers-annualBudget">Annual budget</label>
            <InputText
              id="cost-centers-annualBudget"
              value={editing ? String(editing.annualBudget ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, annualBudget: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="cost-centers-department">Department</label>
            <InputText
              id="cost-centers-department"
              value={editing ? String(editing.department ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, department: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="cost-centers-ledgerCode">Ledger code</label>
            <InputText
              id="cost-centers-ledgerCode"
              value={editing ? String(editing.ledgerCode ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, ledgerCode: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="cost-centers-active">Active</label>
            <InputText
              id="cost-centers-active"
              value={editing ? String(editing.active ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, active: e.target.value })}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default CostCentersAdmin;
