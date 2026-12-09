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

interface SlaPolicieRow {
  id: number;
  priority: string | number | null;
  responseHours: string | number | null;
  resolutionHours: string | number | null;
  businessHoursOnly: string | number | null;
  escalationEmail: string | number | null;
  customerAccount: string | number | null;
}

/** Reference data maintenance: SlaPolicies. */
const SlaPoliciesAdmin: React.FC = () => {
  const [rows, setRows] = useState<SlaPolicieRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<SlaPolicieRow | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await getJson<SlaPolicieRow[]>(`/api/sla-policies${query ? `?q=${encodeURIComponent(query)}` : ''}`));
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
        await putJson(`/api/sla-policies/${editing.id}`, editing);
      } else {
        await postJson('/api/sla-policies', editing);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const blank = (): SlaPolicieRow => ({ id: 0, priority: '', responseHours: '', resolutionHours: '', businessHoursOnly: '', escalationEmail: '', customerAccount: '' });

  return (
    <div className="woh-screen woh-admin-ref">
      <PageHeader
        title="SLA Policies"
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
        onRowSelect={(e) => setEditing(e.data as SlaPolicieRow)}
        responsiveLayout="scroll"
        className="woh-table"
      >
        <Column field="priority" header="Priority" sortable />
        <Column field="responseHours" header="Response hours" sortable />
        <Column field="resolutionHours" header="Resolution hours" sortable />
        <Column field="businessHoursOnly" header="Business hours only" sortable />
        <Column field="escalationEmail" header="Escalation e-mail" sortable />
        <Column field="customerAccount" header="Customer account" sortable />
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
            <label htmlFor="sla-policies-priority">Priority</label>
            <InputText
              id="sla-policies-priority"
              value={editing ? String(editing.priority ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, priority: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="sla-policies-responseHours">Response hours</label>
            <InputText
              id="sla-policies-responseHours"
              value={editing ? String(editing.responseHours ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, responseHours: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="sla-policies-resolutionHours">Resolution hours</label>
            <InputText
              id="sla-policies-resolutionHours"
              value={editing ? String(editing.resolutionHours ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, resolutionHours: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="sla-policies-businessHoursOnly">Business hours only</label>
            <InputText
              id="sla-policies-businessHoursOnly"
              value={editing ? String(editing.businessHoursOnly ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, businessHoursOnly: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="sla-policies-escalationEmail">Escalation e-mail</label>
            <InputText
              id="sla-policies-escalationEmail"
              value={editing ? String(editing.escalationEmail ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, escalationEmail: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="sla-policies-customerAccount">Customer account</label>
            <InputText
              id="sla-policies-customerAccount"
              value={editing ? String(editing.customerAccount ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, customerAccount: e.target.value })}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default SlaPoliciesAdmin;
