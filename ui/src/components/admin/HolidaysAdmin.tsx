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

interface HolidayRow {
  id: number;
  region: string | number | null;
  holidayDate: string | number | null;
  name: string | number | null;
  halfDay: string | number | null;
  source: string | number | null;
}

/** Reference data maintenance: Holidays. */
const HolidaysAdmin: React.FC = () => {
  const [rows, setRows] = useState<HolidayRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<HolidayRow | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await getJson<HolidayRow[]>(`/api/holidays${query ? `?q=${encodeURIComponent(query)}` : ''}`));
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
        await putJson(`/api/holidays/${editing.id}`, editing);
      } else {
        await postJson('/api/holidays', editing);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const blank = (): HolidayRow => ({ id: 0, region: '', holidayDate: '', name: '', halfDay: '', source: '' });

  return (
    <div className="woh-screen woh-admin-ref">
      <PageHeader
        title="Holidays"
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
        onRowSelect={(e) => setEditing(e.data as HolidayRow)}
        responsiveLayout="scroll"
        className="woh-table"
      >
        <Column field="region" header="Region" sortable />
        <Column field="holidayDate" header="Date" sortable />
        <Column field="name" header="Name" sortable />
        <Column field="halfDay" header="Half day" sortable />
        <Column field="source" header="Source" sortable />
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
            <label htmlFor="holidays-region">Region</label>
            <InputText
              id="holidays-region"
              value={editing ? String(editing.region ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, region: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="holidays-holidayDate">Date</label>
            <InputText
              id="holidays-holidayDate"
              value={editing ? String(editing.holidayDate ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, holidayDate: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="holidays-name">Name</label>
            <InputText
              id="holidays-name"
              value={editing ? String(editing.name ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, name: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="holidays-halfDay">Half day</label>
            <InputText
              id="holidays-halfDay"
              value={editing ? String(editing.halfDay ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, halfDay: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="holidays-source">Source</label>
            <InputText
              id="holidays-source"
              value={editing ? String(editing.source ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, source: e.target.value })}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default HolidaysAdmin;
