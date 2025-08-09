import { describe, it, expect } from 'vitest';
import formReducer, { 
  createNewForm, 
  addField, 
  updateField, 
  deleteField, 
  reorderFields 
} from '../formSlice';
import { FormState, FieldType } from '../../types';

describe('formSlice', () => {
  const initialState: FormState = {
    currentForm: null,
    savedForms: [],
    previewData: {},
    validationErrors: {}
  };

  it('should create new form', () => {
    const state = formReducer(initialState, createNewForm());
    
    expect(state.currentForm).toBeTruthy();
    expect(state.currentForm?.name).toBe('');
    expect(state.currentForm?.fields).toEqual([]);
  });

  it('should add field to current form', () => {
    const stateWithForm = formReducer(initialState, createNewForm());
    
    const fieldData = {
      type: FieldType.TEXT,
      label: 'Test Field',
      required: false,
      defaultValue: '',
      validation: [],
      isDerived: false
    };

    const newState = formReducer(stateWithForm, addField(fieldData));
    
    expect(newState.currentForm?.fields).toHaveLength(1);
    expect(newState.currentForm?.fields[0].label).toBe('Test Field');
    expect(newState.currentForm?.fields[0].order).toBe(0);
  });

  it('should update field', () => {
    let state = formReducer(initialState, createNewForm());
    
    const fieldData = {
      type: FieldType.TEXT,
      label: 'Test Field',
      required: false,
      defaultValue: '',
      validation: [],
      isDerived: false
    };

    state = formReducer(state, addField(fieldData));
    const fieldId = state.currentForm!.fields[0].id;

    state = formReducer(state, updateField({
      id: fieldId,
      updates: { label: 'Updated Field', required: true }
    }));

    expect(state.currentForm?.fields[0].label).toBe('Updated Field');
    expect(state.currentForm?.fields[0].required).toBe(true);
  });

  it('should delete field', () => {
    let state = formReducer(initialState, createNewForm());
    
    const fieldData = {
      type: FieldType.TEXT,
      label: 'Test Field',
      required: false,
      defaultValue: '',
      validation: [],
      isDerived: false
    };

    state = formReducer(state, addField(fieldData));
    const fieldId = state.currentForm!.fields[0].id;

    state = formReducer(state, deleteField(fieldId));

    expect(state.currentForm?.fields).toHaveLength(0);
  });

  it('should reorder fields', () => {
    let state = formReducer(initialState, createNewForm());
    
    // Add two fields
    state = formReducer(state, addField({
      type: FieldType.TEXT,
      label: 'Field 1',
      required: false,
      defaultValue: '',
      validation: [],
      isDerived: false
    }));

    state = formReducer(state, addField({
      type: FieldType.TEXT,
      label: 'Field 2',
      required: false,
      defaultValue: '',
      validation: [],
      isDerived: false
    }));

    // Reorder: move field at index 0 to index 1
    state = formReducer(state, reorderFields({ fromIndex: 0, toIndex: 1 }));

    expect(state.currentForm?.fields[0].label).toBe('Field 2');
    expect(state.currentForm?.fields[1].label).toBe('Field 1');
    expect(state.currentForm?.fields[0].order).toBe(0);
    expect(state.currentForm?.fields[1].order).toBe(1);
  });
});