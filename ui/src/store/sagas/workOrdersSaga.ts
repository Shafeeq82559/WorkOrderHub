import { PayloadAction } from '@reduxjs/toolkit';
import { all, call, put, takeLatest } from 'redux-saga/effects';
import * as api from '../../api/workOrdersApi';
import { WorkOrderRequest, WorkOrderRow } from '../../models/workOrder';
import { uiActions } from '../slices/uiSlice';
import { workOrderActions } from '../slices/workOrdersSlice';

const message = (e: unknown) => (e instanceof Error ? e.message : 'Unexpected error');

function* loadMine() {
  try {
    const rows: WorkOrderRow[] = yield call(api.fetchMyWorkOrders, 500);
    yield put(workOrderActions.loadMineSuccess(rows));
    const counts: Record<string, number> = yield call(api.fetchMyCounts);
    yield put(workOrderActions.loadCountsSuccess(counts));
  } catch (e) {
    yield put(workOrderActions.failure(message(e)));
  }
}

function* loadAll(action: PayloadAction<{ from: string; to: string; status?: string }>) {
  try {
    const { from, to, status } = action.payload;
    const rows: WorkOrderRow[] = yield call(api.fetchAllWorkOrders, from, to, status);
    yield put(workOrderActions.loadAllSuccess(rows));
  } catch (e) {
    yield put(workOrderActions.failure(message(e)));
  }
}

function* loadDetail(action: PayloadAction<number>) {
  try {
    const row: WorkOrderRow = yield call(api.fetchWorkOrderDetail, action.payload);
    yield put(workOrderActions.loadDetailSuccess(row));
  } catch (e) {
    yield put(workOrderActions.failure(message(e)));
  }
}

function* create(action: PayloadAction<WorkOrderRequest>) {
  try {
    const result: { id: number; orderNumber: string } = yield call(api.createWorkOrder, action.payload);
    yield put(workOrderActions.createSuccess(result.orderNumber));
    yield put(uiActions.toast({ severity: 'success', summary: 'Work order raised', detail: result.orderNumber }));
  } catch (e) {
    yield put(workOrderActions.failure(message(e)));
    yield put(uiActions.toast({ severity: 'error', summary: 'Could not raise work order', detail: message(e) }));
  }
}

function* cancel(action: PayloadAction<{ id: number; reason: string }>) {
  try {
    yield call(api.cancelWorkOrder, action.payload.id, action.payload.reason);
    yield put(workOrderActions.cancelSuccess(action.payload.id));
  } catch (e) {
    yield put(workOrderActions.failure(message(e)));
  }
}

export default function* workOrdersSaga() {
  yield all([
    takeLatest(workOrderActions.loadMine.type, loadMine),
    takeLatest(workOrderActions.loadAll.type, loadAll),
    takeLatest(workOrderActions.loadDetail.type, loadDetail),
    takeLatest(workOrderActions.create.type, create),
    takeLatest(workOrderActions.cancel.type, cancel),
  ]);
}
