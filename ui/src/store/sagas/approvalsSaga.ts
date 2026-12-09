import { PayloadAction } from '@reduxjs/toolkit';
import { all, call, put, takeEvery, takeLatest } from 'redux-saga/effects';
import * as api from '../../api/approvalsApi';
import { ApprovalQueueItem } from '../../models/approval';
import { approvalActions } from '../slices/approvalsSlice';
import { uiActions } from '../slices/uiSlice';

const message = (e: unknown) => (e instanceof Error ? e.message : 'Unexpected error');

function* loadPending() {
  try {
    const items: ApprovalQueueItem[] = yield call(api.fetchPendingApprovals);
    yield put(approvalActions.loadPendingSuccess(items));
  } catch (e) {
    yield put(approvalActions.failure(message(e)));
  }
}

function* approve(action: PayloadAction<{ id: number; comment?: string }>) {
  try {
    yield call(api.approve, action.payload.id, action.payload.comment);
    yield put(approvalActions.decided(action.payload.id));
    yield put(uiActions.toast({ severity: 'success', summary: 'Approved' }));
  } catch (e) {
    yield put(approvalActions.failure(message(e)));
  }
}

function* reject(action: PayloadAction<{ id: number; reason: string }>) {
  try {
    yield call(api.reject, action.payload.id, action.payload.reason);
    yield put(approvalActions.decided(action.payload.id));
    yield put(uiActions.toast({ severity: 'info', summary: 'Rejected' }));
  } catch (e) {
    yield put(approvalActions.failure(message(e)));
  }
}

export default function* approvalsSaga() {
  yield all([
    takeLatest(approvalActions.loadPending.type, loadPending),
    takeEvery(approvalActions.approve.type, approve),
    takeEvery(approvalActions.reject.type, reject),
  ]);
}
