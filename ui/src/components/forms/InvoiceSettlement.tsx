import { Button } from 'primereact/button';
import { Calendar } from 'primereact/calendar';
import { Dropdown } from 'primereact/dropdown';
import { InputNumber } from 'primereact/inputnumber';
import { InputText } from 'primereact/inputtext';
import React, { useEffect, useState } from 'react';
import { useHistory, useParams } from 'react-router-dom';
import { fetchInvoice } from '../../api/invoicesApi';
import { postJson } from '../../api/client';
import { Invoice } from '../../models/invoice';
import { formatMoney } from '../../utils/format';
import { toIsoDate } from '../../utils/dates';
import ErrorBanner from '../common/ErrorBanner';
import PageHeader from '../common/PageHeader';

const METHODS = [
  { label: 'BACS transfer', value: 'BACS' },
  { label: 'Internal recharge', value: 'RECHARGE' },
  { label: 'Purchase card', value: 'PCARD' },
];

/** Records payment of an invoice. */
const InvoiceSettlement: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const history = useHistory();
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [amount, setAmount] = useState<number | null>(null);
  const [method, setMethod] = useState('BACS');
  const [paidOn, setPaidOn] = useState<Date>(new Date());
  const [reference, setReference] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    fetchInvoice(Number(id))
      .then((inv) => {
        setInvoice(inv);
        setAmount(inv.grandTotal);
      })
      .catch((e: Error) => setError(e.message));
  }, [id]);

  const short = invoice && amount !== null ? invoice.grandTotal - amount : 0;

  const save = async () => {
    if (!invoice || amount === null || !reference.trim()) {
      setError('Amount and payment reference are required');
      return;
    }
    setSaving(true);
    try {
      await postJson(`/api/invoices/${invoice.id}/settle`, { amount, method, paidOn: toIsoDate(paidOn), reference: reference.trim() });
      history.push('/billing');
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="woh-screen woh-settlement">
      <PageHeader title={`Settle ${invoice?.invoiceNumber || ''}`} subtitle={invoice ? `Total ${formatMoney(invoice.grandTotal)}` : ''} />
      <ErrorBanner error={error} />
      <div className="woh-form-card woh-form-grid">
        <div className="woh-field">
          <label htmlFor="st-amount">Amount received</label>
          <InputNumber inputId="st-amount" value={amount} mode="currency" currency="GBP" locale="en-GB" onValueChange={(e) => setAmount(e.value ?? null)} />
          {short > 0 && <small className="p-error">Short by {formatMoney(short)}</small>}
        </div>
        <div className="woh-field">
          <label htmlFor="st-method">Method</label>
          <Dropdown inputId="st-method" value={method} options={METHODS} onChange={(e) => setMethod(e.value)} />
        </div>
        <div className="woh-field">
          <label htmlFor="st-date">Paid on</label>
          <Calendar inputId="st-date" value={paidOn} onChange={(e) => e.value && setPaidOn(e.value as Date)} dateFormat="dd/mm/yy" />
        </div>
        <div className="woh-field">
          <label htmlFor="st-ref">Payment reference</label>
          <InputText id="st-ref" value={reference} onChange={(e) => setReference(e.target.value)} />
        </div>
        <Button label="Record payment" icon="pi pi-check" onClick={save} loading={saving} />
      </div>
    </div>
  );
};

export default InvoiceSettlement;
