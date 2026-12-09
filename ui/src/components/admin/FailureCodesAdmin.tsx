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

interface FailureCodeRow {
  id: number;
  code: string | number | null;
  description: string | number | null;
  category: string | number | null;
  rootCause: string | number | null;
  reportable: string | number | null;
}

/** Reference data maintenance: FailureCodes. */
const FailureCodesAdmin: React.FC = () => {
  const [rows, setRows] = useState<FailureCodeRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<FailureCodeRow | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await getJson<FailureCodeRow[]>(`/api/failure-codes${query ? `?q=${encodeURIComponent(query)}` : ''}`));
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
        await putJson(`/api/failure-codes/${editing.id}`, editing);
      } else {
        await postJson('/api/failure-codes', editing);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const blank = (): FailureCodeRow => ({ id: 0, code: '', description: '', category: '', rootCause: '', reportable: '' });

  return (
    <div className="woh-screen woh-admin-ref">
      <PageHeader
        title="FailureCodes"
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
        onRowSelect={(e) => setEditing(e.data as FailureCodeRow)}
        responsiveLayout="scroll"
        className="woh-table"
      >
        <Column field="code" header="Code" sortable />
        <Column field="description" header="Description" sortable />
        <Column field="category" header="Category" sortable />
        <Column field="rootCause" header="Root cause" sortable />
        <Column field="reportable" header="Reportable" sortable />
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
            <label htmlFor="failure-codes-code">Code</label>
            <InputText
              id="failure-codes-code"
              value={editing ? String(editing.code ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, code: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="failure-codes-description">Description</label>
            <InputText
              id="failure-codes-description"
              value={editing ? String(editing.description ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, description: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="failure-codes-category">Category</label>
            <InputText
              id="failure-codes-category"
              value={editing ? String(editing.category ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, category: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="failure-codes-rootCause">Root cause</label>
            <InputText
              id="failure-codes-rootCause"
              value={editing ? String(editing.rootCause ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, rootCause: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="failure-codes-reportable">Reportable</label>
            <InputText
              id="failure-codes-reportable"
              value={editing ? String(editing.reportable ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, reportable: e.target.value })}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default FailureCodesAdmin;
