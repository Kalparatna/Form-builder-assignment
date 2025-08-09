import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { FormState, FormSchema, FormField, ValidationError } from '../types';
import { LocalStorageService } from '../services/localStorage';

const initialState: FormState = {
  currentForm: null,
  savedForms: [],
  previewData: {},
  validationErrors: {}
};

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    // Form management
    createNewForm: (state) => {
      state.currentForm = {
        id: `form-${Date.now()}`,
        name: '',
        fields: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
    },

    loadForm: (state, action: PayloadAction<FormSchema>) => {
      state.currentForm = action.payload;
    },

    updateFormName: (state, action: PayloadAction<string>) => {
      if (state.currentForm) {
        state.currentForm.name = action.payload;
        state.currentForm.updatedAt = new Date().toISOString();
      }
    },

    // Field management
    addField: (state, action: PayloadAction<Omit<FormField, 'id' | 'order'>>) => {
      if (state.currentForm) {
        const newField: FormField = {
          ...action.payload,
          id: `field-${Date.now()}`,
          order: state.currentForm.fields.length
        };
        state.currentForm.fields.push(newField);
        state.currentForm.updatedAt = new Date().toISOString();
      }
    },

    updateField: (state, action: PayloadAction<{ id: string; updates: Partial<FormField> }>) => {
      if (state.currentForm) {
        const fieldIndex = state.currentForm.fields.findIndex(f => f.id === action.payload.id);
        if (fieldIndex >= 0) {
          state.currentForm.fields[fieldIndex] = {
            ...state.currentForm.fields[fieldIndex],
            ...action.payload.updates
          };
          state.currentForm.updatedAt = new Date().toISOString();
        }
      }
    },

    deleteField: (state, action: PayloadAction<string>) => {
      if (state.currentForm) {
        state.currentForm.fields = state.currentForm.fields.filter(f => f.id !== action.payload);
        // Reorder remaining fields
        state.currentForm.fields.forEach((field, index) => {
          field.order = index;
        });
        state.currentForm.updatedAt = new Date().toISOString();
      }
    },

    reorderFields: (state, action: PayloadAction<{ fromIndex: number; toIndex: number }>) => {
      if (state.currentForm) {
        const { fromIndex, toIndex } = action.payload;
        const fields = [...state.currentForm.fields];
        const [movedField] = fields.splice(fromIndex, 1);
        fields.splice(toIndex, 0, movedField);
        
        // Update order property
        fields.forEach((field, index) => {
          field.order = index;
        });
        
        state.currentForm.fields = fields;
        state.currentForm.updatedAt = new Date().toISOString();
      }
    },

    duplicateField: (state, action: PayloadAction<string>) => {
      if (state.currentForm) {
        const fieldToDuplicate = state.currentForm.fields.find(f => f.id === action.payload);
        if (fieldToDuplicate) {
          const duplicatedField: FormField = {
            ...fieldToDuplicate,
            id: `field-${Date.now()}`,
            label: `${fieldToDuplicate.label} (Copy)`,
            order: state.currentForm.fields.length
          };
          state.currentForm.fields.push(duplicatedField);
          state.currentForm.updatedAt = new Date().toISOString();
        }
      }
    },

    // Saved forms management
    loadSavedForms: (state) => {
      const storageService = LocalStorageService.getInstance();
      state.savedForms = storageService.getAllForms();
    },

    saveCurrentForm: (state) => {
      if (state.currentForm && state.currentForm.name.trim()) {
        const storageService = LocalStorageService.getInstance();
        storageService.saveForm(state.currentForm);
        
        // Update saved forms list
        const existingIndex = state.savedForms.findIndex(f => f.id === state.currentForm!.id);
        if (existingIndex >= 0) {
          state.savedForms[existingIndex] = state.currentForm;
        } else {
          state.savedForms.push(state.currentForm);
        }
      }
    },

    deleteSavedForm: (state, action: PayloadAction<string>) => {
      const storageService = LocalStorageService.getInstance();
      storageService.deleteForm(action.payload);
      state.savedForms = state.savedForms.filter(f => f.id !== action.payload);
    },

    // Preview data management
    updatePreviewData: (state, action: PayloadAction<{ fieldId: string; value: any }>) => {
      state.previewData[action.payload.fieldId] = action.payload.value;
    },

    clearPreviewData: (state) => {
      state.previewData = {};
    },

    // Validation errors
    setValidationErrors: (state, action: PayloadAction<Record<string, ValidationError[]>>) => {
      state.validationErrors = action.payload;
    },

    clearValidationErrors: (state) => {
      state.validationErrors = {};
    },

    setFieldValidationError: (state, action: PayloadAction<{ fieldId: string; errors: ValidationError[] }>) => {
      state.validationErrors[action.payload.fieldId] = action.payload.errors;
    }
  }
});

export const {
  createNewForm,
  loadForm,
  updateFormName,
  addField,
  updateField,
  deleteField,
  reorderFields,
  duplicateField,
  loadSavedForms,
  saveCurrentForm,
  deleteSavedForm,
  updatePreviewData,
  clearPreviewData,
  setValidationErrors,
  clearValidationErrors,
  setFieldValidationError
} = formSlice.actions;

export default formSlice.reducer;