import React from 'react';

interface Props {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
}

/** Title bar shown at the top of every screen. */
const PageHeader: React.FC<Props> = ({ title, subtitle, actions }) => (
  <div className="woh-page-header">
    <div className="woh-page-header__titles">
      <h1 className="woh-page-header__title">{title}</h1>
      {subtitle && <p className="woh-page-header__subtitle">{subtitle}</p>}
    </div>
    {actions && <div className="woh-page-header__actions">{actions}</div>}
  </div>
);

export default PageHeader;
