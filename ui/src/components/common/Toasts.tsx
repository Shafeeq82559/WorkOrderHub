import { Toast } from 'primereact/toast';
import React, { useEffect, useRef } from 'react';
import { useAppDispatch, useAppSelector } from '../../store';
import { uiActions } from '../../store/slices/uiSlice';

/** Shows queued toast messages from the ui slice. */
const Toasts: React.FC = () => {
  const toasts = useAppSelector((s) => s.ui.toasts);
  const dispatch = useAppDispatch();
  const ref = useRef<Toast>(null);

  useEffect(() => {
    toasts.forEach((t) => {
      ref.current?.show({ severity: t.severity, summary: t.summary, detail: t.detail, life: 4000 });
      dispatch(uiActions.dismissToast(t.id));
    });
  }, [toasts, dispatch]);

  return <Toast ref={ref} position="top-right" />;
};

export default Toasts;
