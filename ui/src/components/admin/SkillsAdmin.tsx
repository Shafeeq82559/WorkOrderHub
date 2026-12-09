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

interface SkillRow {
  id: number;
  code: string | number | null;
  skillLevel: string | number | null;
  certifiedUntil: string | number | null;
  name: string | number | null;
  certifyingBody: string | number | null;
  renewalMonths: string | number | null;
}

/** Reference data maintenance: Skills. */
const SkillsAdmin: React.FC = () => {
  const [rows, setRows] = useState<SkillRow[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<SkillRow | null>(null);
  const [saving, setSaving] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRows(await getJson<SkillRow[]>(`/api/skills${query ? `?q=${encodeURIComponent(query)}` : ''}`));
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
        await putJson(`/api/skills/${editing.id}`, editing);
      } else {
        await postJson('/api/skills', editing);
      }
      setEditing(null);
      await load();
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const blank = (): SkillRow => ({ id: 0, code: '', skillLevel: '', certifiedUntil: '', name: '', certifyingBody: '', renewalMonths: '' });

  return (
    <div className="woh-screen woh-admin-ref">
      <PageHeader
        title="Skills"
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
        onRowSelect={(e) => setEditing(e.data as SkillRow)}
        responsiveLayout="scroll"
        className="woh-table"
      >
        <Column field="code" header="Code" sortable />
        <Column field="skillLevel" header="Level" sortable />
        <Column field="certifiedUntil" header="Certified until" sortable />
        <Column field="name" header="Name" sortable />
        <Column field="certifyingBody" header="Certifying body" sortable />
        <Column field="renewalMonths" header="Renewal (months)" sortable />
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
            <label htmlFor="skills-code">Code</label>
            <InputText
              id="skills-code"
              value={editing ? String(editing.code ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, code: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="skills-skillLevel">Level</label>
            <InputText
              id="skills-skillLevel"
              value={editing ? String(editing.skillLevel ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, skillLevel: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="skills-certifiedUntil">Certified until</label>
            <InputText
              id="skills-certifiedUntil"
              value={editing ? String(editing.certifiedUntil ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, certifiedUntil: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="skills-name">Name</label>
            <InputText
              id="skills-name"
              value={editing ? String(editing.name ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, name: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="skills-certifyingBody">Certifying body</label>
            <InputText
              id="skills-certifyingBody"
              value={editing ? String(editing.certifyingBody ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, certifyingBody: e.target.value })}
            />
          </div>
          <div className="woh-field">
            <label htmlFor="skills-renewalMonths">Renewal (months)</label>
            <InputText
              id="skills-renewalMonths"
              value={editing ? String(editing.renewalMonths ?? '') : ''}
              onChange={(e) => editing && setEditing({ ...editing, renewalMonths: e.target.value })}
            />
          </div>
        </div>
      </Dialog>
    </div>
  );
};

export default SkillsAdmin;
