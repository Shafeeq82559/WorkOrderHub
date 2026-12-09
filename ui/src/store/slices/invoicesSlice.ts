import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Invoice } from '../../models/invoice';

export interface InvoicesState {
  items: Invoice[];
  selected: Invoice | null;
  loading: boolean;
  error: string | null;
}

const initialState: InvoicesState = { items: [], selected: null, loading: false, error: null };

const invoicesSlice = createSlice({
  name: 'invoices',
  initialState,
  reducers: {
    load(state, _action: PayloadAction<string | undefined>) {
      state.loading = true;
      state.error = null;
    },
    loadSuccess(state, action: PayloadAction<Invoice[]>) {
      state.loading = false;
      state.items = action.payload;
    },
    select(state, action: PayloadAction<Invoice | null>) {
      state.selected = action.payload;
    },
    failure(state, action: PayloadAction<string>) {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const invoiceActions = invoicesSlice.actions;
export default invoicesSlice.reducer;
