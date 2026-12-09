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

interface TechnicianRow {
  id: number;
  fullName: string | number | null;
  email: string | number | null;
  homeRegion: string | number | null;
  mobile: string | number | null;
  employeeNumber: string | number | null;
  crewName: string | number | null;
  vanRegistration: string | number | null;
  hourlyCost: string | number | null;
  startDate: string | number | null;
  active: string | number | null;
}

/** Reference data maintenance: Technicians. */
const TechniciansAdmin: React.FC = () => {
  const [rows, setRows] = useState<TechnicianRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<TechnicianRow | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await getJson<TechnicianRow[]>(`/api/technicians${query ? `?q=${encodeURIComponent(query)}` : ''}`));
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
        await putJson(`/api/technicians/${editing.id}`, editing);
      } else {
        await postJson('/api/technicians', editing);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const blank = (): TechnicianRow => ({ id: 0, fullName: '', email: '', homeRegion: '', mobile: '', employeeNumber: '', crewName: '', vanRegistration: '', hourlyCost: '', startDate: '', active: '' });

  return (
    <div className="woh-screen woh-admin-ref">
      <PageHeader
        title="Technicians"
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
        onRowSelect={(e) => setEditing(e.data as TechnicianRow)}
        responsiveLayout="scroll"
        className="woh-table"
      >
        <Column field="fullName" header="Name" sortable />
        <Column field="email" header="E-mail" sortable />
        <Column field="homeRegion" header="Region" sortable />
        <Column field="mobile" header="Mobile" sortable />
        <Column field="employeeNumber" header="Employee number" sortable />
        <Column field="crewName" header="Crew" sortable />
        <Column field="vanRegistration" header="Van" sortable />
        <Column field="hourlyCost" header="Hourly cost" sortable />
        <Column field="startDate" header="Start date" sortable />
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
            <label htmlFor="technicians-fullName">Name</label>
            <InputText
              id="technicians-fullName"
              value={editing ? String(editing.fullName ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, fullName: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="technicians-email">E-mail</label>
            <InputText
              id="technicians-email"
              value={editing ? String(editing.email ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, email: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="technicians-homeRegion">Region</label>
            <InputText
              id="technicians-homeRegion"
              value={editing ? String(editing.homeRegion ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, homeRegion: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="technicians-mobile">Mobile</label>
            <InputText
              id="technicians-mobile"
              value={editing ? String(editing.mobile ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, mobile: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="technicians-employeeNumber">Employee number</label>
            <InputText
              id="technicians-employeeNumber"
              value={editing ? String(editing.employeeNumber ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, employeeNumber: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="technicians-crewName">Crew</label>
            <InputText
              id="technicians-crewName"
              value={editing ? String(editing.crewName ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, crewName: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="technicians-vanRegistration">Van</label>
            <InputText
              id="technicians-vanRegistration"
              value={editing ? String(editing.vanRegistration ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, vanRegistration: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="technicians-hourlyCost">Hourly cost</label>
            <InputText
              id="technicians-hourlyCost"
              value={editing ? String(editing.hourlyCost ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, hourlyCost: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="technicians-startDate">Start date</label>
            <InputText
              id="technicians-startDate"
              value={editing ? String(editing.startDate ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, startDate: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="technicians-active">Active</label>
            <InputText
              id="technicians-active"
              value={editing ? String(editing.active ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, active: e.target.value })}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default TechniciansAdmin;
