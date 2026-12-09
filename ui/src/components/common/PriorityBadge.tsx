import React from 'react';
import { titleCase } from '../../utils/format';

const PriorityBadge: React.FC<{ priority: string }> = ({ priority }) => (
  <span className={`woh-priority woh-priority--${priority.toLowerCase()}`}>{titleCase(priority)}</span>
);

export default PriorityBadge;
