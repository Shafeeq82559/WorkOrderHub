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

interface RegionRow {
  id: number;
  code: string | number | null;
  name: string | number | null;
  managerEmail: string | number | null;
  timeZone: string | number | null;
  calendarCode: string | number | null;
}

/** Reference data maintenance: Regions. */
const RegionsAdmin: React.FC = () => {
  const [rows, setRows] = useState<RegionRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<RegionRow | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await getJson<RegionRow[]>(`/api/regions${query ? `?q=${encodeURIComponent(query)}` : ''}`));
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
        await putJson(`/api/regions/${editing.id}`, editing);
      } else {
        await postJson('/api/regions', editing);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const blank = (): RegionRow => ({ id: 0, code: '', name: '', managerEmail: '', timeZone: '', calendarCode: '' });

  return (
    <div className="woh-screen woh-admin-ref">
      <PageHeader
        title="Regions"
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
        onRowSelect={(e) => setEditing(e.data as RegionRow)}
        responsiveLayout="scroll"
        className="woh-table"
      >
        <Column field="code" header="Code" sortable />
        <Column field="name" header="Name" sortable />
        <Column field="managerEmail" header="Manager" sortable />
        <Column field="timeZone" header="Time zone" sortable />
        <Column field="calendarCode" header="Holiday calendar" sortable />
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
            <label htmlFor="regions-code">Code</label>
            <InputText
              id="regions-code"
              value={editing ? String(editing.code ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, code: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="regions-name">Name</label>
            <InputText
              id="regions-name"
              value={editing ? String(editing.name ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, name: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="regions-managerEmail">Manager</label>
            <InputText
              id="regions-managerEmail"
              value={editing ? String(editing.managerEmail ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, managerEmail: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="regions-timeZone">Time zone</label>
            <InputText
              id="regions-timeZone"
              value={editing ? String(editing.timeZone ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, timeZone: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="regions-calendarCode">Holiday calendar</label>
            <InputText
              id="regions-calendarCode"
              value={editing ? String(editing.calendarCode ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, calendarCode: e.target.value })}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default RegionsAdmin;
