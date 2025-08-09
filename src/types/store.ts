import { FormSchema, ValidationError } from './form';

export interface FormState {
  currentForm: FormSchema | null;
  savedForms: FormSchema[];
  previewData: Record<string, any>;
  validationErrors: Record<string, ValidationError[]>;
}

export interface UIState {
  selectedField: string | null;
  isConfigPanelOpen: boolean;
  isSaveDialogOpen: boolean;
  loading: boolean;
}

// RootState is exported from store/store.ts to avoid conflicts