import React, { useEffect, useState } from 'react';
import { HashRouter, Redirect, Route, Switch } from 'react-router-dom';
import CostCentersAdmin from './components/admin/CostCentersAdmin';
import CustomersAdmin from './components/admin/CustomersAdmin';
import SitesAdmin from './components/admin/SitesAdmin';
import TechniciansAdmin from './components/admin/TechniciansAdmin';
import NavBar from './components/common/NavBar';
import Toasts from './components/common/Toasts';
import AdminConsoleMobile from './components/dashboards/AdminConsoleMobile';
import AdminConsoleWeb from './components/dashboards/AdminConsoleWeb';
import ApprovalQueue from './components/dashboards/ApprovalQueue';
import BillingBoard from './components/dashboards/BillingBoard';
import ServiceRequestsBoard from './components/dashboards/ServiceRequestsBoard';
import WorkOrderDetails from './components/details/WorkOrderDetails';
import EmergencyRequestForm from './components/forms/EmergencyRequestForm';
import InvoiceSettlement from './components/forms/InvoiceSettlement';
import RequestForm from './components/forms/RequestForm';
import LandingPage from './components/LandingPage';
import { useAppDispatch, useAppSelector } from './store';
import { uiActions } from './store/slices/uiSlice';
import { MOBILE_BREAKPOINT } from './utils/constants';

const useIsMobile = () => {
  const [mobile, setMobile] = useState(window.innerWidth < MOBILE_BREAKPOINT);
  useEffect(() => {
    const onResize = () => setMobile(window.innerWidth < MOBILE_BREAKPOINT);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);
  return mobile;
};

const App: React.FC = () => {
  const dispatch = useAppDispatch();
  const userEmail = useAppSelector((s) => s.ui.userEmail);
  const mobile = useIsMobile();

  useEffect(() => {
    dispatch(uiActions.setUser(window.__WOH_USER__ || ''));
  }, [dispatch]);

  return (
    <HashRouter>
      <NavBar userEmail={userEmail} />
      <Toasts />
      <main className="woh-main">
        <Switch>
          <Route exact path="/" component={LandingPage} />
          <Route path="/my-work-orders" component={ServiceRequestsBoard} />
          <Route path="/new" component={RequestForm} />
          <Route path="/emergency" component={EmergencyRequestForm} />
          <Route path="/work-orders/:id" component={WorkOrderDetails} />
          <Route path="/approvals" component={ApprovalQueue} />
          <Route exact path="/billing" component={BillingBoard} />
          <Route path="/billing/:id/settle" component={InvoiceSettlement} />
          <Route exact path="/admin" component={mobile ? AdminConsoleMobile : AdminConsoleWeb} />
          <Route path="/admin/customers" component={CustomersAdmin} />
          <Route path="/admin/sites" component={SitesAdmin} />
          <Route path="/admin/technicians" component={TechniciansAdmin} />
          <Route path="/admin/cost-centers" component={CostCentersAdmin} />
          <Redirect to="/" />
        </Switch>
      </main>
    </HashRouter>
  );
};

export default App;
