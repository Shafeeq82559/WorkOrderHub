import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Asset, CostCenter, Site, Technician } from '../../models/site';

export interface ReferenceState {
  sites: Site[];
  assets: Asset[];
  technicians: Technician[];
  costCenters: CostCenter[];
  loaded: boolean;
}

const initialState: ReferenceState = { sites: [], assets: [], technicians: [], costCenters: [], loaded: false };

const referenceSlice = createSlice({
  name: 'reference',
  initialState,
  reducers: {
    load() {},
    loaded(state, action: PayloadAction<Omit<ReferenceState, 'loaded'>>) {
      Object.assign(state, action.payload);
      state.loaded = true;
    },
  },
});

export const referenceActions = referenceSlice.actions;
export default referenceSlice.reducer;
