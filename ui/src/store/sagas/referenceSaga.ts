import { all, call, put, takeLatest } from 'redux-saga/effects';
import * as api from '../../api/referenceApi';
import { Asset, CostCenter, Site, Technician } from '../../models/site';
import { referenceActions } from '../slices/referenceSlice';

function* load() {
  const [sites, assets, technicians, costCenters]: [Site[], Asset[], Technician[], CostCenter[]] = yield all([
    call(api.fetchSites),
    call(api.fetchAssets),
    call(api.fetchTechnicians),
    call(api.fetchCostCenters),
  ]);
  yield put(referenceActions.loaded({ sites, assets, technicians, costCenters }));
}

export default function* referenceSaga() {
  yield takeLatest(referenceActions.load.type, load);
}
