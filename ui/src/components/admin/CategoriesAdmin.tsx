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

interface CategorieRow {
  id: number;
  code: string | number | null;
  name: string | number | null;
  defaultSkill: string | number | null;
  defaultPriority: string | number | null;
  needsPermit: string | number | null;
  statutory: string | number | null;
}

/** Reference data maintenance: Categories. */
const CategoriesAdmin: React.FC = () => {
  const [rows, setRows] = useState<CategorieRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<CategorieRow | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await getJson<CategorieRow[]>(`/api/categories${query ? `?q=${encodeURIComponent(query)}` : ''}`));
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
        await putJson(`/api/categories/${editing.id}`, editing);
      } else {
        await postJson('/api/categories', editing);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const blank = (): CategorieRow => ({ id: 0, code: '', name: '', defaultSkill: '', defaultPriority: '', needsPermit: '', statutory: '' });

  return (
    <div className="woh-screen woh-admin-ref">
      <PageHeader
        title="Categories"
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
        onRowSelect={(e) => setEditing(e.data as CategorieRow)}
        responsiveLayout="scroll"
        className="woh-table"
      >
        <Column field="code" header="Code" sortable />
        <Column field="name" header="Name" sortable />
        <Column field="defaultSkill" header="Default skill" sortable />
        <Column field="defaultPriority" header="Default priority" sortable />
        <Column field="needsPermit" header="Needs permit" sortable />
        <Column field="statutory" header="Statutory" sortable />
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
            <label htmlFor="categories-code">Code</label>
            <InputText
              id="categories-code"
              value={editing ? String(editing.code ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, code: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="categories-name">Name</label>
            <InputText
              id="categories-name"
              value={editing ? String(editing.name ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, name: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="categories-defaultSkill">Default skill</label>
            <InputText
              id="categories-defaultSkill"
              value={editing ? String(editing.defaultSkill ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, defaultSkill: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="categories-defaultPriority">Default priority</label>
            <InputText
              id="categories-defaultPriority"
              value={editing ? String(editing.defaultPriority ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, defaultPriority: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="categories-needsPermit">Needs permit</label>
            <InputText
              id="categories-needsPermit"
              value={editing ? String(editing.needsPermit ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, needsPermit: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="categories-statutory">Statutory</label>
            <InputText
              id="categories-statutory"
              value={editing ? String(editing.statutory ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, statutory: e.target.value })}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default CategoriesAdmin;
