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

interface VehicleRow {
  id: number;
  registration: string | number | null;
  make: string | number | null;
  model: string | number | null;
  depotCode: string | number | null;
  motDue: string | number | null;
  serviceDue: string | number | null;
  assignedTo: string | number | null;
  mileage: string | number | null;
}

/** Reference data maintenance: Vehicles. */
const VehiclesAdmin: React.FC = () => {
  const [rows, setRows] = useState<VehicleRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<VehicleRow | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await getJson<VehicleRow[]>(`/api/vehicles${query ? `?q=${encodeURIComponent(query)}` : ''}`));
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
        await putJson(`/api/vehicles/${editing.id}`, editing);
      } else {
        await postJson('/api/vehicles', editing);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const blank = (): VehicleRow => ({ id: 0, registration: '', make: '', model: '', depotCode: '', motDue: '', serviceDue: '', assignedTo: '', mileage: '' });

  return (
    <div className="woh-screen woh-admin-ref">
      <PageHeader
        title="Vehicles"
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
        onRowSelect={(e) => setEditing(e.data as VehicleRow)}
        responsiveLayout="scroll"
        className="woh-table"
      >
        <Column field="registration" header="Registration" sortable />
        <Column field="make" header="Make" sortable />
        <Column field="model" header="Model" sortable />
        <Column field="depotCode" header="Depot" sortable />
        <Column field="motDue" header="MOT due" sortable />
        <Column field="serviceDue" header="Service due" sortable />
        <Column field="assignedTo" header="Assigned to" sortable />
        <Column field="mileage" header="Mileage" sortable />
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
            <label htmlFor="vehicles-registration">Registration</label>
            <InputText
              id="vehicles-registration"
              value={editing ? String(editing.registration ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, registration: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="vehicles-make">Make</label>
            <InputText
              id="vehicles-make"
              value={editing ? String(editing.make ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, make: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="vehicles-model">Model</label>
            <InputText
              id="vehicles-model"
              value={editing ? String(editing.model ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, model: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="vehicles-depotCode">Depot</label>
            <InputText
              id="vehicles-depotCode"
              value={editing ? String(editing.depotCode ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, depotCode: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="vehicles-motDue">MOT due</label>
            <InputText
              id="vehicles-motDue"
              value={editing ? String(editing.motDue ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, motDue: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="vehicles-serviceDue">Service due</label>
            <InputText
              id="vehicles-serviceDue"
              value={editing ? String(editing.serviceDue ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, serviceDue: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="vehicles-assignedTo">Assigned to</label>
            <InputText
              id="vehicles-assignedTo"
              value={editing ? String(editing.assignedTo ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, assignedTo: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="vehicles-mileage">Mileage</label>
            <InputText
              id="vehicles-mileage"
              value={editing ? String(editing.mileage ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, mileage: e.target.value })}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default VehiclesAdmin;
