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

interface RateCardRow {
  id: number;
  region: string | number | null;
  category: string | number | null;
  hourlyRate: string | number | null;
  calloutFee: string | number | null;
  overtimeRate: string | number | null;
  weekendRate: string | number | null;
  minimumCharge: string | number | null;
  validFrom: string | number | null;
  validTo: string | number | null;
}

/** Reference data maintenance: RateCards. */
const RateCardsAdmin: React.FC = () => {
  const [rows, setRows] = useState<RateCardRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<RateCardRow | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await getJson<RateCardRow[]>(`/api/rate-cards${query ? `?q=${encodeURIComponent(query)}` : ''}`));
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
        await putJson(`/api/rate-cards/${editing.id}`, editing);
      } else {
        await postJson('/api/rate-cards', editing);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const blank = (): RateCardRow => ({ id: 0, region: '', category: '', hourlyRate: '', calloutFee: '', overtimeRate: '', weekendRate: '', minimumCharge: '', validFrom: '', validTo: '' });

  return (
    <div className="woh-screen woh-admin-ref">
      <PageHeader
        title="Rate Cards"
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
        onRowSelect={(e) => setEditing(e.data as RateCardRow)}
        responsiveLayout="scroll"
        className="woh-table"
      >
        <Column field="region" header="Region" sortable />
        <Column field="category" header="Category" sortable />
        <Column field="hourlyRate" header="Hourly rate" sortable />
        <Column field="calloutFee" header="Call-out fee" sortable />
        <Column field="overtimeRate" header="Overtime rate" sortable />
        <Column field="weekendRate" header="Weekend rate" sortable />
        <Column field="minimumCharge" header="Minimum charge" sortable />
        <Column field="validFrom" header="Valid from" sortable />
        <Column field="validTo" header="Valid to" sortable />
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
            <label htmlFor="rate-cards-region">Region</label>
            <InputText
              id="rate-cards-region"
              value={editing ? String(editing.region ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, region: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="rate-cards-category">Category</label>
            <InputText
              id="rate-cards-category"
              value={editing ? String(editing.category ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, category: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="rate-cards-hourlyRate">Hourly rate</label>
            <InputText
              id="rate-cards-hourlyRate"
              value={editing ? String(editing.hourlyRate ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, hourlyRate: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="rate-cards-calloutFee">Call-out fee</label>
            <InputText
              id="rate-cards-calloutFee"
              value={editing ? String(editing.calloutFee ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, calloutFee: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="rate-cards-overtimeRate">Overtime rate</label>
            <InputText
              id="rate-cards-overtimeRate"
              value={editing ? String(editing.overtimeRate ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, overtimeRate: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="rate-cards-weekendRate">Weekend rate</label>
            <InputText
              id="rate-cards-weekendRate"
              value={editing ? String(editing.weekendRate ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, weekendRate: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="rate-cards-minimumCharge">Minimum charge</label>
            <InputText
              id="rate-cards-minimumCharge"
              value={editing ? String(editing.minimumCharge ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, minimumCharge: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="rate-cards-validFrom">Valid from</label>
            <InputText
              id="rate-cards-validFrom"
              value={editing ? String(editing.validFrom ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, validFrom: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="rate-cards-validTo">Valid to</label>
            <InputText
              id="rate-cards-validTo"
              value={editing ? String(editing.validTo ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, validTo: e.target.value })}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default RateCardsAdmin;
