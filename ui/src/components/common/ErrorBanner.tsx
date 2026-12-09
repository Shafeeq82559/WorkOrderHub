import { Message } from 'primereact/message';
import React from 'react';

const ErrorBanner: React.FC<{ error: string | null }> = ({ error }) =>
  error ? <Message className="woh-error-banner" severity="error" text={error} /> : null;

export default ErrorBanner;
