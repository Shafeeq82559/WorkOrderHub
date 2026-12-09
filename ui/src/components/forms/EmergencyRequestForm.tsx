import { Button } from 'primereact/button';
import { Dropdown } from 'primereact/dropdown';
import { InputTextarea } from 'primereact/inputtextarea';
import { Message } from 'primereact/message';
import React, { useEffect, useState } from 'react';
import { useHistory } from 'react-router-dom';
import { Category, CATEGORIES } from '../../models/workOrder';
import { useAppDispatch, useAppSelector } from '../../store';
import { referenceActions } from '../../store/slices/referenceSlice';
import { workOrderActions } from '../../store/slices/workOrdersSlice';
import { titleCase } from '../../utils/format';
import PageHeader from '../common/PageHeader';

/**
 * Short form for emergencies (fire, flood, people trapped). Always raised as EMERGENCY priority.
 */
const EmergencyRequestForm: React.FC = () => {
  const dispatch = useAppDispatch();
  const history = useHistory();
  const { sites, loaded } = useAppSelector((s) => s.reference);
  const { saving, lastCreated } = useAppSelector((s) => s.workOrders);
  const [siteId, setSiteId] = useState<number | null>(null);
  const [category, setCategory] = useState<Category | null>(null);
  const [description, setDescription] = useState('');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!loaded) {
      dispatch(referenceActions.load());
    }
  }, [dispatch, loaded]);

  useEffect(() => {
    if (sent && lastCreated) {
      history.push('/my-work-orders');
    }
  }, [sent, lastCreated, history]);

  const canSend = !!siteId && !!category && description.trim().length > 0;

  const send = () => {
    if (!canSend) {
      return;
    }
    setSent(true);
    dispatch(
      workOrderActions.create({
        siteId,
        assetId: null,
        category,
        priority: 'EMERGENCY',
        description: description.trim(),
        estimatedCost: null,
        currency: 'GBP',
        costCenterCode: null,
      }),
    );
  };

  return (
    <div className="woh-screen woh-emergency-form">
      <PageHeader title="Report an emergency" subtitle="For danger to people or property right now" />
      <Message severity="warn" text="If anyone is in danger call 999 first." />
      <div className="woh-form-card">
        <div className="woh-field">
          <label htmlFor="em-site">Site *</label>
          <Dropdown
            inputId="em-site"
            value={siteId}
            options={sites.map((s) => ({ label: s.name, value: s.id }))}
            filter
            onChange={(e) => setSiteId(e.value)}
          />
        </div>
        <div className="woh-field">
          <label htmlFor="em-category">What kind of problem *</label>
          <Dropdown
            inputId="em-category"
            value={category}
            options={CATEGORIES.map((c) => ({ label: titleCase(c), value: c }))}
            onChange={(e) => setCategory(e.value)}
          />
        </div>
        <div className="woh-field woh-field--wide">
          <label htmlFor="em-description">What is happening *</label>
          <InputTextarea id="em-description" rows={4} value={description} onChange={(e) => setDescription(e.target.value)} />
        </div>
        <Button label="Send emergency" icon="pi pi-exclamation-triangle" className="p-button-danger" disabled={!canSend} loading={saving} onClick={send} />
      </div>
    </div>
  );
};

export default EmergencyRequestForm;
