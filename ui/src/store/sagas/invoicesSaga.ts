import { PayloadAction } from '@reduxjs/toolkit';
import { all, call, put, takeLatest } from 'redux-saga/effects';
import * as api from '../../api/invoicesApi';
import { Invoice } from '../../models/invoice';
import { invoiceActions } from '../slices/invoicesSlice';

function* load(action: PayloadAction<string | undefined>) {
  try {
    const items: Invoice[] = yield call(api.fetchInvoices, action.payload);
    yield put(invoiceActions.loadSuccess(items));
  } catch (e) {
    yield put(invoiceActions.failure(e instanceof Error ? e.message : 'Unexpected error'));
  }
}

export default function* invoicesSaga() {
  yield all([takeLatest(invoiceActions.load.type, load)]);
}
