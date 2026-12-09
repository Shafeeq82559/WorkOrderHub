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

interface DepotRow {
  id: number;
  code: string | number | null;
  name: string | number | null;
  city: string | number | null;
  postcode: string | number | null;
  managerEmail: string | number | null;
  vanCount: string | number | null;
}

/** Reference data maintenance: Depots. */
const DepotsAdmin: React.FC = () => {
  const [rows, setRows] = useState<DepotRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<DepotRow | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await getJson<DepotRow[]>(`/api/depots${query ? `?q=${encodeURIComponent(query)}` : ''}`));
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
        await putJson(`/api/depots/${editing.id}`, editing);
      } else {
        await postJson('/api/depots', editing);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const blank = (): DepotRow => ({ id: 0, code: '', name: '', city: '', postcode: '', managerEmail: '', vanCount: '' });

  return (
    <div className="woh-screen woh-admin-ref">
      <PageHeader
        title="Depots"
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
        onRowSelect={(e) => setEditing(e.data as DepotRow)}
        responsiveLayout="scroll"
        className="woh-table"
      >
        <Column field="code" header="Code" sortable />
        <Column field="name" header="Name" sortable />
        <Column field="city" header="City" sortable />
        <Column field="postcode" header="Postcode" sortable />
        <Column field="managerEmail" header="Manager" sortable />
        <Column field="vanCount" header="Vans" sortable />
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
            <label htmlFor="depots-code">Code</label>
            <InputText
              id="depots-code"
              value={editing ? String(editing.code ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, code: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="depots-name">Name</label>
            <InputText
              id="depots-name"
              value={editing ? String(editing.name ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, name: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="depots-city">City</label>
            <InputText
              id="depots-city"
              value={editing ? String(editing.city ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, city: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="depots-postcode">Postcode</label>
            <InputText
              id="depots-postcode"
              value={editing ? String(editing.postcode ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, postcode: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="depots-managerEmail">Manager</label>
            <InputText
              id="depots-managerEmail"
              value={editing ? String(editing.managerEmail ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, managerEmail: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="depots-vanCount">Vans</label>
            <InputText
              id="depots-vanCount"
              value={editing ? String(editing.vanCount ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, vanCount: e.target.value })}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default DepotsAdmin;
