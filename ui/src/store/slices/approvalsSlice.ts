import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ApprovalQueueItem } from '../../models/approval';

export interface ApprovalsState {
  pending: ApprovalQueueItem[];
  loading: boolean;
  deciding: number | null;
  error: string | null;
}

const initialState: ApprovalsState = { pending: [], loading: false, deciding: null, error: null };

const approvalsSlice = createSlice({
  name: 'approvals',
  initialState,
  reducers: {
    loadPending(state) {
      state.loading = true;
      state.error = null;
    },
    loadPendingSuccess(state, action: PayloadAction<ApprovalQueueItem[]>) {
      state.loading = false;
      state.pending = action.payload;
    },
    approve(state, action: PayloadAction<{ id: number; comment?: string }>) {
      state.deciding = action.payload.id;
    },
    reject(state, action: PayloadAction<{ id: number; reason: string }>) {
      state.deciding = action.payload.id;
    },
    decided(state, action: PayloadAction<number>) {
      state.deciding = null;
      state.pending = state.pending.filter((a) => a.id !== action.payload);
    },
    failure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.deciding = null;
      state.error = action.payload;
    },
  },
});

export const approvalActions = approvalsSlice.actions;
export default approvalsSlice.reducer;
