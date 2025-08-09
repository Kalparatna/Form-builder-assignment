import { describe, it, expect, beforeEach } from 'vitest';
import { ValidationService } from '../validation';
import { FormField, FieldType, ValidationType } from '../../types';

describe('ValidationService', () => {
  let service: ValidationService;
  
  beforeEach(() => {
    service = ValidationService.getInstance();
  });

  const createMockField = (validation: any[]): FormField => ({
    id: 'test-field',
    type: FieldType.TEXT,
    label: 'Test Field',
    required: false,
    defaultValue: '',
    validation,
    isDerived: false,
    order: 0
  });

  describe('Required validation', () => {
    it('should validate required field with empty value', () => {
      const field = createMockField([{
        type: ValidationType.REQUIRED,
        message: 'Field is required'
      }]);

      const errors = service.validateField(field, '');
      
      expect(errors).toHaveLength(1);
      expect(errors[0].type).toBe(ValidationType.REQUIRED);
      expect(errors[0].message).toBe('Field is required');
    });

    it('should pass required validation with valid value', () => {
      const field = createMockField([{
        type: ValidationType.REQUIRED,
        message: 'Field is required'
      }]);

      const errors = service.validateField(field, 'valid value');
      
      expect(errors).toHaveLength(0);
    });
  });

  describe('Min length validation', () => {
    it('should validate minimum length', () => {
      const field = createMockField([{
        type: ValidationType.MIN_LENGTH,
        value: 5,
        message: 'Minimum 5 characters'
      }]);

      const errors = service.validateField(field, 'abc');
      
      expect(errors).toHaveLength(1);
      expect(errors[0].type).toBe(ValidationType.MIN_LENGTH);
    });

    it('should pass minimum length validation', () => {
      const field = createMockField([{
        type: ValidationType.MIN_LENGTH,
        value: 5,
        message: 'Minimum 5 characters'
      }]);

      const errors = service.validateField(field, 'abcdef');
      
      expect(errors).toHaveLength(0);
    });
  });

  describe('Max length validation', () => {
    it('should validate maximum length', () => {
      const field = createMockField([{
        type: ValidationType.MAX_LENGTH,
        value: 5,
        message: 'Maximum 5 characters'
      }]);

      const errors = service.validateField(field, 'abcdefgh');
      
      expect(errors).toHaveLength(1);
      expect(errors[0].type).toBe(ValidationType.MAX_LENGTH);
    });

    it('should pass maximum length validation', () => {
      const field = createMockField([{
        type: ValidationType.MAX_LENGTH,
        value: 5,
        message: 'Maximum 5 characters'
      }]);

      const errors = service.validateField(field, 'abc');
      
      expect(errors).toHaveLength(0);
    });
  });

  describe('Email validation', () => {
    it('should validate invalid email', () => {
      const field = createMockField([{
        type: ValidationType.EMAIL,
        message: 'Invalid email'
      }]);

      const errors = service.validateField(field, 'invalid-email');
      
      expect(errors).toHaveLength(1);
      expect(errors[0].type).toBe(ValidationType.EMAIL);
    });

    it('should pass valid email validation', () => {
      const field = createMockField([{
        type: ValidationType.EMAIL,
        message: 'Invalid email'
      }]);

      const errors = service.validateField(field, 'test@example.com');
      
      expect(errors).toHaveLength(0);
    });
  });

  describe('Password validation', () => {
    it('should validate password without number', () => {
      const field = createMockField([{
        type: ValidationType.PASSWORD,
        message: 'Invalid password'
      }]);

      const errors = service.validateField(field, 'abcdefgh');
      
      expect(errors).toHaveLength(1);
      expect(errors[0].type).toBe(ValidationType.PASSWORD);
    });

    it('should validate short password', () => {
      const field = createMockField([{
        type: ValidationType.PASSWORD,
        message: 'Invalid password'
      }]);

      const errors = service.validateField(field, 'abc1');
      
      expect(errors).toHaveLength(1);
      expect(errors[0].type).toBe(ValidationType.PASSWORD);
    });

    it('should pass valid password validation', () => {
      const field = createMockField([{
        type: ValidationType.PASSWORD,
        message: 'Invalid password'
      }]);

      const errors = service.validateField(field, 'password123');
      
      expect(errors).toHaveLength(0);
    });
  });

  describe('Form validation', () => {
    it('should validate entire form', () => {
      const fields: FormField[] = [
        createMockField([{
          type: ValidationType.REQUIRED,
          message: 'Required'
        }]),
        {
          ...createMockField([{
            type: ValidationType.EMAIL,
            message: 'Invalid email'
          }]),
          id: 'email-field'
        }
      ];

      const values = {
        'test-field': '',
        'email-field': 'invalid-email'
      };

      const errors = service.validateForm(fields, values);
      
      expect(Object.keys(errors)).toHaveLength(2);
      expect(errors['test-field']).toHaveLength(1);
      expect(errors['email-field']).toHaveLength(1);
    });
  });
});