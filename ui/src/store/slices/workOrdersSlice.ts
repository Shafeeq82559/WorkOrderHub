import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { WorkOrderRequest, WorkOrderRow } from '../../models/workOrder';

export interface WorkOrdersState {
  mine: WorkOrderRow[];
  all: WorkOrderRow[];
  selected: WorkOrderRow | null;
  counts: Record<string, number>;
  loading: boolean;
  saving: boolean;
  error: string | null;
  lastCreated: string | null;
}

const initialState: WorkOrdersState = {
  mine: [],
  all: [],
  selected: null,
  counts: {},
  loading: false,
  saving: false,
  error: null,
  lastCreated: null,
};

const workOrdersSlice = createSlice({
  name: 'workOrders',
  initialState,
  reducers: {
    loadMine(state) {
      state.loading = true;
      state.error = null;
    },
    loadMineSuccess(state, action: PayloadAction<WorkOrderRow[]>) {
      state.loading = false;
      state.mine = action.payload;
    },
    loadAll(state, _action: PayloadAction<{ from: string; to: string; status?: string }>) {
      state.loading = true;
      state.error = null;
    },
    loadAllSuccess(state, action: PayloadAction<WorkOrderRow[]>) {
      state.loading = false;
      state.all = action.payload;
    },
    loadDetail(state, _action: PayloadAction<number>) {
      state.loading = true;
      state.selected = null;
    },
    loadDetailSuccess(state, action: PayloadAction<WorkOrderRow>) {
      state.loading = false;
      state.selected = action.payload;
    },
    loadCountsSuccess(state, action: PayloadAction<Record<string, number>>) {
      state.counts = action.payload;
    },
    create(state, _action: PayloadAction<WorkOrderRequest>) {
      state.saving = true;
      state.error = null;
      state.lastCreated = null;
    },
    createSuccess(state, action: PayloadAction<string>) {
      state.saving = false;
      state.lastCreated = action.payload;
    },
    cancel(state, _action: PayloadAction<{ id: number; reason: string }>) {
      state.saving = true;
    },
    cancelSuccess(state, action: PayloadAction<number>) {
      state.saving = false;
      state.mine = state.mine.map((w) => (w.id === action.payload ? { ...w, status: 'CANCELLED' } : w));
    },
    failure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.saving = false;
      state.error = action.payload;
    },
    clearError(state) {
      state.error = null;
    },
  },
});

export const workOrderActions = workOrdersSlice.actions;
export default workOrdersSlice.reducer;
