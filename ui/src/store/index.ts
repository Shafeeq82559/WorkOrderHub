import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';
import createSagaMiddleware from 'redux-saga';
import { all, fork } from 'redux-saga/effects';
import approvalsSaga from './sagas/approvalsSaga';
import invoicesSaga from './sagas/invoicesSaga';
import referenceSaga from './sagas/referenceSaga';
import workOrdersSaga from './sagas/workOrdersSaga';
import approvals from './slices/approvalsSlice';
import invoices from './slices/invoicesSlice';
import reference from './slices/referenceSlice';
import ui from './slices/uiSlice';
import workOrders from './slices/workOrdersSlice';

const rootReducer = combineReducers({ workOrders, approvals, invoices, reference, ui });
const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefault) => getDefault({ thunk: false }).concat(sagaMiddleware),
});

function* rootSaga() {
  yield all([fork(workOrdersSaga), fork(approvalsSaga), fork(invoicesSaga), fork(referenceSaga)]);
}

sagaMiddleware.run(rootSaga);

export type RootState = ReturnType<typeof rootReducer>;
export type AppDispatch = typeof store.dispatch;
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
