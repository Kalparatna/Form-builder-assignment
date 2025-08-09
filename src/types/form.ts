export enum FieldType {
  TEXT = 'text',
  NUMBER = 'number',
  TEXTAREA = 'textarea',
  SELECT = 'select',
  RADIO = 'radio',
  CHECKBOX = 'checkbox',
  DATE = 'date'
}

export enum ValidationType {
  REQUIRED = 'required',
  MIN_LENGTH = 'minLength',
  MAX_LENGTH = 'maxLength',
  EMAIL = 'email',
  PASSWORD = 'password',
  CUSTOM = 'custom'
}

export interface ValidationRule {
  type: ValidationType;
  value?: any;
  message: string;
}

export interface DerivationConfig {
  parentFields: string[];
  formula: string;
  // computeFunction is not stored in Redux state to avoid serialization issues
  // It's created dynamically based on the formula
}

export interface FormField {
  id: string;
  type: FieldType;
  label: string;
  required: boolean;
  defaultValue?: any;
  validation: ValidationRule[];
  isDerived: boolean;
  derivationConfig?: DerivationConfig;
  options?: string[]; // for select/radio
  order: number;
}

export interface FormSchema {
  id: string;
  name: string;
  fields: FormField[];
  createdAt: string;
  updatedAt: string;
}

export interface ValidationError {
  fieldId: string;
  type: ValidationType;
  message: string;
  severity: 'error' | 'warning';
}

export interface StorageSchema {
  forms: FormSchema[];
  version: string;
}