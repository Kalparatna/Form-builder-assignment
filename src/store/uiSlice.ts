import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UIState } from '../types';

const initialState: UIState = {
  selectedField: null,
  isConfigPanelOpen: false,
  isSaveDialogOpen: false,
  loading: false
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setSelectedField: (state, action: PayloadAction<string | null>) => {
      state.selectedField = action.payload;
      state.isConfigPanelOpen = action.payload !== null;
    },

    toggleConfigPanel: (state) => {
      state.isConfigPanelOpen = !state.isConfigPanelOpen;
      if (!state.isConfigPanelOpen) {
        state.selectedField = null;
      }
    },

    closeConfigPanel: (state) => {
      state.isConfigPanelOpen = false;
      state.selectedField = null;
    },

    openSaveDialog: (state) => {
      state.isSaveDialogOpen = true;
    },

    closeSaveDialog: (state) => {
      state.isSaveDialogOpen = false;
    },

    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    }
  }
});

export const {
  setSelectedField,
  toggleConfigPanel,
  closeConfigPanel,
  openSaveDialog,
  closeSaveDialog,
  setLoading
} = uiSlice.actions;

export default uiSlice.reducer;