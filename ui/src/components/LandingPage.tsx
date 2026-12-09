import { Button } from 'primereact/button';
import React from 'react';
import { useHistory } from 'react-router-dom';
import BudgetBurnWidget from './widgets/BudgetBurnWidget';
import OpenByRegionWidget from './widgets/OpenByRegionWidget';
import SlaBreachesWidget from './widgets/SlaBreachesWidget';

const TILES = [
  { to: '/new', icon: 'pi pi-plus-circle', title: 'Raise a work order', text: 'Report a fault or request work at a site.' },
  { to: '/emergency', icon: 'pi pi-exclamation-triangle', title: 'Report an emergency', text: 'Danger to people or property now.' },
  { to: '/my-work-orders', icon: 'pi pi-list', title: 'My work orders', text: 'Track the work orders you raised.' },
  { to: '/approvals', icon: 'pi pi-check-square', title: 'Approvals', text: 'Decide on work orders waiting for you.' },
  { to: '/billing', icon: 'pi pi-wallet', title: 'Billing', text: 'Invoices and payments.' },
];

const LandingPage: React.FC = () => {
  const history = useHistory();
  return (
    <div className="woh-screen woh-landing">
      <section className="woh-hero">
        <h1>WorkOrderHub</h1>
        <p>Facilities work orders, approvals and billing in one place.</p>
        <Button label="Raise a work order" icon="pi pi-plus" onClick={() => history.push('/new')} />
      </section>
      <section className="woh-tiles">
        {TILES.map((t) => (
          <button key={t.to} type="button" className="woh-tile" onClick={() => history.push(t.to)}>
            <i className={t.icon} />
            <strong>{t.title}</strong>
            <span>{t.text}</span>
          </button>
        ))}
      </section>
      <section className="woh-tiles">
        <OpenByRegionWidget />
        <SlaBreachesWidget />
        <BudgetBurnWidget />
      </section>
    </div>
  );
};

export default LandingPage;
