import { Button } from 'primereact/button';
import { Dialog } from 'primereact/dialog';
import React from 'react';

interface Props {
  visible: boolean;
  title: string;
  message: React.ReactNode;
  confirmLabel?: string;
  danger?: boolean;
  busy?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

const ConfirmDialog: React.FC<Props> = ({ visible, title, message, confirmLabel = 'Confirm', danger, busy, onConfirm, onCancel }) => (
  <Dialog
    header={title}
    visible={visible}
    onHide={onCancel}
    style={{ width: '28rem' }}
    footer={
      <div>
        <Button label="Cancel" className="p-button-text" onClick={onCancel} disabled={busy} />
        <Button label={confirmLabel} className={danger ? 'p-button-danger' : undefined} onClick={onConfirm} loading={busy} />
      </div>
    }
  >
    {message}
  </Dialog>
);

export default ConfirmDialog;
