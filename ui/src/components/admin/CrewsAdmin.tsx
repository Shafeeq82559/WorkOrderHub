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

interface CrewRow {
  id: number;
  name: string | number | null;
  supervisorEmail: string | number | null;
  region: string | number | null;
  shiftPattern: string | number | null;
  size: string | number | null;
  baseDepot: string | number | null;
  onCallRota: string | number | null;
}

/** Reference data maintenance: Crews. */
const CrewsAdmin: React.FC = () => {
  const [rows, setRows] = useState<CrewRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<CrewRow | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await getJson<CrewRow[]>(`/api/crews${query ? `?q=${encodeURIComponent(query)}` : ''}`));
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
        await putJson(`/api/crews/${editing.id}`, editing);
      } else {
        await postJson('/api/crews', editing);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const blank = (): CrewRow => ({ id: 0, name: '', supervisorEmail: '', region: '', shiftPattern: '', size: '', baseDepot: '', onCallRota: '' });

  return (
    <div className="woh-screen woh-admin-ref">
      <PageHeader
        title="Crews"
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
        onRowSelect={(e) => setEditing(e.data as CrewRow)}
        responsiveLayout="scroll"
        className="woh-table"
      >
        <Column field="name" header="Name" sortable />
        <Column field="supervisorEmail" header="Supervisor" sortable />
        <Column field="region" header="Region" sortable />
        <Column field="shiftPattern" header="Shift pattern" sortable />
        <Column field="size" header="Size" sortable />
        <Column field="baseDepot" header="Base depot" sortable />
        <Column field="onCallRota" header="On-call rota" sortable />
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
            <label htmlFor="crews-name">Name</label>
            <InputText
              id="crews-name"
              value={editing ? String(editing.name ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, name: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="crews-supervisorEmail">Supervisor</label>
            <InputText
              id="crews-supervisorEmail"
              value={editing ? String(editing.supervisorEmail ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, supervisorEmail: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="crews-region">Region</label>
            <InputText
              id="crews-region"
              value={editing ? String(editing.region ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, region: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="crews-shiftPattern">Shift pattern</label>
            <InputText
              id="crews-shiftPattern"
              value={editing ? String(editing.shiftPattern ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, shiftPattern: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="crews-size">Size</label>
            <InputText
              id="crews-size"
              value={editing ? String(editing.size ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, size: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="crews-baseDepot">Base depot</label>
            <InputText
              id="crews-baseDepot"
              value={editing ? String(editing.baseDepot ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, baseDepot: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="crews-onCallRota">On-call rota</label>
            <InputText
              id="crews-onCallRota"
              value={editing ? String(editing.onCallRota ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, onCallRota: e.target.value })}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default CrewsAdmin;
