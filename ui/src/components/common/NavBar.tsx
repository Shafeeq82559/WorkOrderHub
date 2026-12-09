import React from 'react';
import { NavLink } from 'react-router-dom';
import { APP_TITLE } from '../../utils/constants';

const LINKS = [
  { to: '/', label: 'Home', exact: true },
  { to: '/my-work-orders', label: 'My work orders' },
  { to: '/new', label: 'Raise a work order' },
  { to: '/approvals', label: 'Approvals' },
  { to: '/billing', label: 'Billing' },
  { to: '/admin', label: 'Admin' },
];

const NavBar: React.FC<{ userEmail: string }> = ({ userEmail }) => (
  <nav className="woh-nav">
    <span className="woh-nav__brand">{APP_TITLE}</span>
    <ul className="woh-nav__links">
      {LINKS.map((l) => (
        <li key={l.to}>
          <NavLink to={l.to} exact={l.exact} activeClassName="woh-nav__link--active" className="woh-nav__link">
            {l.label}
          </NavLink>
        </li>
      ))}
    </ul>
    <span className="woh-nav__user">{userEmail}</span>
  </nav>
);

export default NavBar;
