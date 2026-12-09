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

interface AssetRow {
  id: number;
  assetTag: string | number | null;
  category: string | number | null;
  manufacturer: string | number | null;
  model: string | number | null;
  status: string | number | null;
  serialNumber: string | number | null;
  siteName: string | number | null;
  installedOn: string | number | null;
  warrantyUntil: string | number | null;
  lastServiceOn: string | number | null;
  criticality: string | number | null;
}

/** Reference data maintenance: Assets. */
const AssetsAdmin: React.FC = () => {
  const [rows, setRows] = useState<AssetRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<AssetRow | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await getJson<AssetRow[]>(`/api/assets${query ? `?q=${encodeURIComponent(query)}` : ''}`));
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
        await putJson(`/api/assets/${editing.id}`, editing);
      } else {
        await postJson('/api/assets', editing);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const blank = (): AssetRow => ({ id: 0, assetTag: '', category: '', manufacturer: '', model: '', status: '', serialNumber: '', siteName: '', installedOn: '', warrantyUntil: '', lastServiceOn: '', criticality: '' });

  return (
    <div className="woh-screen woh-admin-ref">
      <PageHeader
        title="Assets"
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
        onRowSelect={(e) => setEditing(e.data as AssetRow)}
        responsiveLayout="scroll"
        className="woh-table"
      >
        <Column field="assetTag" header="Asset tag" sortable />
        <Column field="category" header="Category" sortable />
        <Column field="manufacturer" header="Manufacturer" sortable />
        <Column field="model" header="Model" sortable />
        <Column field="status" header="Status" sortable />
        <Column field="serialNumber" header="Serial number" sortable />
        <Column field="siteName" header="Site" sortable />
        <Column field="installedOn" header="Installed on" sortable />
        <Column field="warrantyUntil" header="Warranty until" sortable />
        <Column field="lastServiceOn" header="Last service" sortable />
        <Column field="criticality" header="Criticality" sortable />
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
            <label htmlFor="assets-assetTag">Asset tag</label>
            <InputText
              id="assets-assetTag"
              value={editing ? String(editing.assetTag ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, assetTag: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="assets-category">Category</label>
            <InputText
              id="assets-category"
              value={editing ? String(editing.category ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, category: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="assets-manufacturer">Manufacturer</label>
            <InputText
              id="assets-manufacturer"
              value={editing ? String(editing.manufacturer ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, manufacturer: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="assets-model">Model</label>
            <InputText
              id="assets-model"
              value={editing ? String(editing.model ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, model: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="assets-status">Status</label>
            <InputText
              id="assets-status"
              value={editing ? String(editing.status ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, status: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="assets-serialNumber">Serial number</label>
            <InputText
              id="assets-serialNumber"
              value={editing ? String(editing.serialNumber ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, serialNumber: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="assets-siteName">Site</label>
            <InputText
              id="assets-siteName"
              value={editing ? String(editing.siteName ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, siteName: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="assets-installedOn">Installed on</label>
            <InputText
              id="assets-installedOn"
              value={editing ? String(editing.installedOn ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, installedOn: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="assets-warrantyUntil">Warranty until</label>
            <InputText
              id="assets-warrantyUntil"
              value={editing ? String(editing.warrantyUntil ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, warrantyUntil: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="assets-lastServiceOn">Last service</label>
            <InputText
              id="assets-lastServiceOn"
              value={editing ? String(editing.lastServiceOn ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, lastServiceOn: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="assets-criticality">Criticality</label>
            <InputText
              id="assets-criticality"
              value={editing ? String(editing.criticality ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, criticality: e.target.value })}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default AssetsAdmin;
