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

interface PermitRow {
  id: number;
  code: string | number | null;
  name: string | number | null;
  validHours: string | number | null;
  issuerRole: string | number | null;
  requiresIsolation: string | number | null;
  formReference: string | number | null;
}

/** Reference data maintenance: Permits. */
const PermitsAdmin: React.FC = () => {
  const [rows, setRows] = useState<PermitRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<PermitRow | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await getJson<PermitRow[]>(`/api/permits${query ? `?q=${encodeURIComponent(query)}` : ''}`));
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
        await putJson(`/api/permits/${editing.id}`, editing);
      } else {
        await postJson('/api/permits', editing);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const blank = (): PermitRow => ({ id: 0, code: '', name: '', validHours: '', issuerRole: '', requiresIsolation: '', formReference: '' });

  return (
    <div className="woh-screen woh-admin-ref">
      <PageHeader
        title="Permits"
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
        onRowSelect={(e) => setEditing(e.data as PermitRow)}
        responsiveLayout="scroll"
        className="woh-table"
      >
        <Column field="code" header="Code" sortable />
        <Column field="name" header="Name" sortable />
        <Column field="validHours" header="Valid hours" sortable />
        <Column field="issuerRole" header="Issued by" sortable />
        <Column field="requiresIsolation" header="Requires isolation" sortable />
        <Column field="formReference" header="Form reference" sortable />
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
            <label htmlFor="permits-code">Code</label>
            <InputText
              id="permits-code"
              value={editing ? String(editing.code ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, code: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="permits-name">Name</label>
            <InputText
              id="permits-name"
              value={editing ? String(editing.name ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, name: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="permits-validHours">Valid hours</label>
            <InputText
              id="permits-validHours"
              value={editing ? String(editing.validHours ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, validHours: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="permits-issuerRole">Issued by</label>
            <InputText
              id="permits-issuerRole"
              value={editing ? String(editing.issuerRole ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, issuerRole: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="permits-requiresIsolation">Requires isolation</label>
            <InputText
              id="permits-requiresIsolation"
              value={editing ? String(editing.requiresIsolation ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, requiresIsolation: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="permits-formReference">Form reference</label>
            <InputText
              id="permits-formReference"
              value={editing ? String(editing.formReference ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, formReference: e.target.value })}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default PermitsAdmin;
