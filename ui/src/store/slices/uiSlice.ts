import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Toast {
  id: number;
  severity: 'success' | 'info' | 'warn' | 'error';
  summary: string;
  detail?: string;
}

export interface UiState {
  toasts: Toast[];
  sidebarOpen: boolean;
  userEmail: string;
}

const initialState: UiState = { toasts: [], sidebarOpen: true, userEmail: '' };
let nextId = 1;

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toast: {
      reducer(state, action: PayloadAction<Toast>) {
        state.toasts.push(action.payload);
      },
      prepare(t: Omit<Toast, 'id'>) {
        return { payload: { ...t, id: nextId++ } };
      },
    },
    dismissToast(state, action: PayloadAction<number>) {
      state.toasts = state.toasts.filter((t) => t.id !== action.payload);
    },
    toggleSidebar(state) {
      state.sidebarOpen = !state.sidebarOpen;
    },
    setUser(state, action: PayloadAction<string>) {
      state.userEmail = action.payload;
    },
  },
});

export const uiActions = uiSlice.actions;
export default uiSlice.reducer;
