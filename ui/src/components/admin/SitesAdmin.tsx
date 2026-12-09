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

interface SiteRow {
  id: number;
  name: string | number | null;
  city: string | number | null;
  postcode: string | number | null;
  siteManager: string | number | null;
  addressLine1: string | number | null;
  addressLine2: string | number | null;
  region: string | number | null;
  customerAccount: string | number | null;
  accessNotes: string | number | null;
  openingHours: string | number | null;
  floorArea: string | number | null;
}

/** Reference data maintenance: Sites. */
const SitesAdmin: React.FC = () => {
  const [rows, setRows] = useState<SiteRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<SiteRow | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await getJson<SiteRow[]>(`/api/sites${query ? `?q=${encodeURIComponent(query)}` : ''}`));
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
        await putJson(`/api/sites/${editing.id}`, editing);
      } else {
        await postJson('/api/sites', editing);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const blank = (): SiteRow => ({ id: 0, name: '', city: '', postcode: '', siteManager: '', addressLine1: '', addressLine2: '', region: '', customerAccount: '', accessNotes: '', openingHours: '', floorArea: '' });

  return (
    <div className="woh-screen woh-admin-ref">
      <PageHeader
        title="Sites"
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
        onRowSelect={(e) => setEditing(e.data as SiteRow)}
        responsiveLayout="scroll"
        className="woh-table"
      >
        <Column field="name" header="Name" sortable />
        <Column field="city" header="City" sortable />
        <Column field="postcode" header="Postcode" sortable />
        <Column field="siteManager" header="Site manager" sortable />
        <Column field="addressLine1" header="Address line 1" sortable />
        <Column field="addressLine2" header="Address line 2" sortable />
        <Column field="region" header="Region" sortable />
        <Column field="customerAccount" header="Customer account" sortable />
        <Column field="accessNotes" header="Access notes" sortable />
        <Column field="openingHours" header="Opening hours" sortable />
        <Column field="floorArea" header="Floor area (m²)" sortable />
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
            <label htmlFor="sites-name">Name</label>
            <InputText
              id="sites-name"
              value={editing ? String(editing.name ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, name: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="sites-city">City</label>
            <InputText
              id="sites-city"
              value={editing ? String(editing.city ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, city: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="sites-postcode">Postcode</label>
            <InputText
              id="sites-postcode"
              value={editing ? String(editing.postcode ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, postcode: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="sites-siteManager">Site manager</label>
            <InputText
              id="sites-siteManager"
              value={editing ? String(editing.siteManager ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, siteManager: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="sites-addressLine1">Address line 1</label>
            <InputText
              id="sites-addressLine1"
              value={editing ? String(editing.addressLine1 ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, addressLine1: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="sites-addressLine2">Address line 2</label>
            <InputText
              id="sites-addressLine2"
              value={editing ? String(editing.addressLine2 ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, addressLine2: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="sites-region">Region</label>
            <InputText
              id="sites-region"
              value={editing ? String(editing.region ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, region: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="sites-customerAccount">Customer account</label>
            <InputText
              id="sites-customerAccount"
              value={editing ? String(editing.customerAccount ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, customerAccount: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="sites-accessNotes">Access notes</label>
            <InputText
              id="sites-accessNotes"
              value={editing ? String(editing.accessNotes ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, accessNotes: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="sites-openingHours">Opening hours</label>
            <InputText
              id="sites-openingHours"
              value={editing ? String(editing.openingHours ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, openingHours: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="sites-floorArea">Floor area (m²)</label>
            <InputText
              id="sites-floorArea"
              value={editing ? String(editing.floorArea ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, floorArea: e.target.value })}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default SitesAdmin;
