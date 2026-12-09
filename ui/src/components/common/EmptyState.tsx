import React from 'react';

interface Props {
  icon?: string;
  message: string;
  action?: React.ReactNode;
}

const EmptyState: React.FC<Props> = ({ icon = 'pi pi-inbox', message, action }) => (
  <div className="woh-empty">
    <i className={icon} />
    <p>{message}</p>
    {action}
  </div>
);

export default EmptyState;
