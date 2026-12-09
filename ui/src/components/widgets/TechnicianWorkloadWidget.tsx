import { Card } from 'primereact/card';
import React, { useEffect, useState } from 'react';
import { getJson } from '../../api/client';

type Row = Record<string, string | number | null>;

/** Dashboard tile: technician workload. */
const TechnicianWorkloadWidget: React.FC<{ limit?: number }> = ({ limit = 8 }) => {
  const [rows, setRows] = useState<Row[]>([]);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    getJson<Row[]>('/api/reports/technician-workload')
      .then((r) => alive && setRows(r.slice(0, limit)))
      .catch(() => alive && setFailed(true));
    return () => {
      alive = false;
    };
  }, [limit]);

  const keys = rows.length > 0 ? Object.keys(rows[0]) : [];

  return (
    <Card title="Technician Workload" className="woh-widget">
      {failed && <p className="woh-widget__error">Could not load</p>}
      {!failed && rows.length === 0 && <p className="woh-widget__empty">No data</p>}
      {rows.length > 0 && (
        <table className="woh-widget__table">
          <thead>
            <tr>
              {keys.map((k) => (
                <th key={k}>{k}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                {keys.map((k) => (
                  <td key={k}>{r[k] === null ? '—' : String(r[k])}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </Card>
  );
};

export default TechnicianWorkloadWidget;
