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

interface NotificationTemplateRow {
  id: number;
  code: string | number | null;
  channel: string | number | null;
  subject: string | number | null;
  bodyTemplate: string | number | null;
  locale: string | number | null;
  active: string | number | null;
}

/** Reference data maintenance: NotificationTemplates. */
const NotificationTemplatesAdmin: React.FC = () => {
  const [rows, setRows] = useState<NotificationTemplateRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<NotificationTemplateRow | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await getJson<NotificationTemplateRow[]>(`/api/notification-templates${query ? `?q=${encodeURIComponent(query)}` : ''}`));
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
        await putJson(`/api/notification-templates/${editing.id}`, editing);
      } else {
        await postJson('/api/notification-templates', editing);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const blank = (): NotificationTemplateRow => ({ id: 0, code: '', channel: '', subject: '', bodyTemplate: '', locale: '', active: '' });

  return (
    <div className="woh-screen woh-admin-ref">
      <PageHeader
        title="NotificationTemplates"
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
        onRowSelect={(e) => setEditing(e.data as NotificationTemplateRow)}
        responsiveLayout="scroll"
        className="woh-table"
      >
        <Column field="code" header="Code" sortable />
        <Column field="channel" header="Channel" sortable />
        <Column field="subject" header="Subject" sortable />
        <Column field="bodyTemplate" header="Body" sortable />
        <Column field="locale" header="Locale" sortable />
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
            <label htmlFor="notification-templates-code">Code</label>
            <InputText
              id="notification-templates-code"
              value={editing ? String(editing.code ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, code: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="notification-templates-channel">Channel</label>
            <InputText
              id="notification-templates-channel"
              value={editing ? String(editing.channel ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, channel: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="notification-templates-subject">Subject</label>
            <InputText
              id="notification-templates-subject"
              value={editing ? String(editing.subject ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, subject: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="notification-templates-bodyTemplate">Body</label>
            <InputText
              id="notification-templates-bodyTemplate"
              value={editing ? String(editing.bodyTemplate ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, bodyTemplate: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="notification-templates-locale">Locale</label>
            <InputText
              id="notification-templates-locale"
              value={editing ? String(editing.locale ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, locale: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="notification-templates-active">Active</label>
            <InputText
              id="notification-templates-active"
              value={editing ? String(editing.active ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, active: e.target.value })}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default NotificationTemplatesAdmin;
