import { createSelector } from '@reduxjs/toolkit';
import { RootState } from './store';

// Form selectors
export const selectCurrentForm = (state: RootState) => state.form.currentForm;
export const selectSavedForms = (state: RootState) => state.form.savedForms;
export const selectPreviewData = (state: RootState) => state.form.previewData;
export const selectValidationErrors = (state: RootState) => state.form.validationErrors;

// UI selectors
export const selectSelectedField = (state: RootState) => state.ui.selectedField;
export const selectIsConfigPanelOpen = (state: RootState) => state.ui.isConfigPanelOpen;
export const selectIsSaveDialogOpen = (state: RootState) => state.ui.isSaveDialogOpen;
export const selectLoading = (state: RootState) => state.ui.loading;

// Computed selectors
export const selectCurrentFormFields = createSelector(
  [selectCurrentForm],
  (currentForm) => currentForm?.fields || []
);

export const selectSortedFormFields = createSelector(
  [selectCurrentFormFields],
  (fields) => [...fields].sort((a, b) => a.order - b.order)
);

export const selectFieldById = createSelector(
  [selectCurrentFormFields, (_state: RootState, fieldId: string) => fieldId],
  (fields, fieldId) => fields.find(field => field.id === fieldId)
);

export const selectSelectedFieldData = createSelector(
  [selectCurrentFormFields, selectSelectedField],
  (fields, selectedFieldId) => 
    selectedFieldId ? fields.find(field => field.id === selectedFieldId) : null
);

export const selectDerivedFields = createSelector(
  [selectCurrentFormFields],
  (fields) => fields.filter(field => field.isDerived)
);

export const selectNonDerivedFields = createSelector(
  [selectCurrentFormFields],
  (fields) => fields.filter(field => !field.isDerived)
);

export const selectFormValidationErrors = createSelector(
  [selectValidationErrors],
  (errors) => Object.values(errors).flat()
);

export const selectHasValidationErrors = createSelector(
  [selectFormValidationErrors],
  (errors) => errors.length > 0
);

export const selectCanSaveForm = createSelector(
  [selectCurrentForm],
  (currentForm) => currentForm && currentForm.name.trim().length > 0 && currentForm.fields.length > 0
);