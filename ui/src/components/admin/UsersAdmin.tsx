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

interface UserRow {
  id: number;
  email: string | number | null;
  displayName: string | number | null;
  role: string | number | null;
  costCenterCode: string | number | null;
  region: string | number | null;
  lastLogin: string | number | null;
  active: string | number | null;
}

/** Reference data maintenance: Users. */
const UsersAdmin: React.FC = () => {
  const [rows, setRows] = useState<UserRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<UserRow | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await getJson<UserRow[]>(`/api/users${query ? `?q=${encodeURIComponent(query)}` : ''}`));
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
        await putJson(`/api/users/${editing.id}`, editing);
      } else {
        await postJson('/api/users', editing);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const blank = (): UserRow => ({ id: 0, email: '', displayName: '', role: '', costCenterCode: '', region: '', lastLogin: '', active: '' });

  return (
    <div className="woh-screen woh-admin-ref">
      <PageHeader
        title="Users"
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
        onRowSelect={(e) => setEditing(e.data as UserRow)}
        responsiveLayout="scroll"
        className="woh-table"
      >
        <Column field="email" header="E-mail" sortable />
        <Column field="displayName" header="Name" sortable />
        <Column field="role" header="Role" sortable />
        <Column field="costCenterCode" header="Cost center" sortable />
        <Column field="region" header="Region" sortable />
        <Column field="lastLogin" header="Last login" sortable />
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
            <label htmlFor="users-email">E-mail</label>
            <InputText
              id="users-email"
              value={editing ? String(editing.email ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, email: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="users-displayName">Name</label>
            <InputText
              id="users-displayName"
              value={editing ? String(editing.displayName ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, displayName: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="users-role">Role</label>
            <InputText
              id="users-role"
              value={editing ? String(editing.role ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, role: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="users-costCenterCode">Cost center</label>
            <InputText
              id="users-costCenterCode"
              value={editing ? String(editing.costCenterCode ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, costCenterCode: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="users-region">Region</label>
            <InputText
              id="users-region"
              value={editing ? String(editing.region ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, region: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="users-lastLogin">Last login</label>
            <InputText
              id="users-lastLogin"
              value={editing ? String(editing.lastLogin ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, lastLogin: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="users-active">Active</label>
            <InputText
              id="users-active"
              value={editing ? String(editing.active ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, active: e.target.value })}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default UsersAdmin;
