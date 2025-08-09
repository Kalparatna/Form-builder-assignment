import { describe, it, expect, beforeEach } from 'vitest';
import { DerivationService } from '../derivation';
import { FormField, FieldType } from '../../types';

describe('DerivationService', () => {
  let service: DerivationService;
  
  beforeEach(() => {
    service = DerivationService.getInstance();
  });

  describe('Age from birth date', () => {
    it('should calculate age correctly', () => {
      const ageFunction = DerivationService.createAgeFromBirthDateFunction();
      const birthDate = new Date();
      birthDate.setFullYear(birthDate.getFullYear() - 25);
      
      const result = ageFunction({ birthDate: birthDate.toISOString() });
      
      expect(result).toBe(25);
    });

    it('should handle invalid birth date', () => {
      const ageFunction = DerivationService.createAgeFromBirthDateFunction();
      
      const result = ageFunction({ birthDate: 'invalid-date' });
      
      expect(result).toBeNull();
    });
  });

  describe('Full name combination', () => {
    it('should combine name fields', () => {
      const fullNameFunction = DerivationService.createFullNameFunction();
      
      const result = fullNameFunction({
        firstName: 'John',
        lastName: 'Doe'
      });
      
      expect(result).toBe('John Doe');
    });

    it('should handle empty fields', () => {
      const fullNameFunction = DerivationService.createFullNameFunction();
      
      const result = fullNameFunction({
        firstName: 'John',
        middleName: '',
        lastName: 'Doe'
      });
      
      expect(result).toBe('John Doe');
    });
  });

  describe('Sum calculation', () => {
    it('should sum numeric values', () => {
      const sumFunction = DerivationService.createSumFunction();
      
      const result = sumFunction({
        value1: '10',
        value2: '20',
        value3: '30'
      });
      
      expect(result).toBe(60);
    });

    it('should handle non-numeric values', () => {
      const sumFunction = DerivationService.createSumFunction();
      
      const result = sumFunction({
        value1: '10',
        value2: 'invalid',
        value3: '30'
      });
      
      expect(result).toBe(40);
    });
  });

  describe('Product calculation', () => {
    it('should multiply numeric values', () => {
      const productFunction = DerivationService.createProductFunction();
      
      const result = productFunction({
        value1: '2',
        value2: '3',
        value3: '4'
      });
      
      expect(result).toBe(24);
    });

    it('should return 0 if any value is 0', () => {
      const productFunction = DerivationService.createProductFunction();
      
      const result = productFunction({
        value1: '2',
        value2: '0',
        value3: '4'
      });
      
      expect(result).toBe(0);
    });
  });

  describe('Dependency validation', () => {
    it('should detect circular dependencies', () => {
      const fields: FormField[] = [
        {
          id: 'field1',
          type: FieldType.TEXT,
          label: 'Field 1',
          required: false,
          defaultValue: '',
          validation: [],
          isDerived: true,
          derivationConfig: {
            parentFields: ['field2'],
            formula: 'field2'
          },
          order: 0
        },
        {
          id: 'field2',
          type: FieldType.TEXT,
          label: 'Field 2',
          required: false,
          defaultValue: '',
          validation: [],
          isDerived: true,
          derivationConfig: {
            parentFields: ['field1'],
            formula: 'field1'
          },
          order: 1
        }
      ];

      const result = service.validateDependencies(fields[0], fields);
      
      expect(result.isValid).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    });

    it('should validate correct dependencies', () => {
      const fields: FormField[] = [
        {
          id: 'field1',
          type: FieldType.TEXT,
          label: 'Field 1',
          required: false,
          defaultValue: '',
          validation: [],
          isDerived: false,
          order: 0
        },
        {
          id: 'field2',
          type: FieldType.TEXT,
          label: 'Field 2',
          required: false,
          defaultValue: '',
          validation: [],
          isDerived: true,
          derivationConfig: {
            parentFields: ['field1'],
            formula: 'field1'
          },
          order: 1
        }
      ];

      const result = service.validateDependencies(fields[1], fields);
      
      expect(result.isValid).toBe(true);
      expect(result.errors).toHaveLength(0);
    });
  });

  describe('Custom formula evaluation', () => {
    it('should evaluate simple math formula', () => {
      const customFunction = DerivationService.createCustomFunction('value1 + value2 * 2');
      
      const result = customFunction({
        value1: 10,
        value2: 5
      });
      
      expect(result).toBe(20);
    });

    it('should handle formula errors gracefully', () => {
      const customFunction = DerivationService.createCustomFunction('invalid.formula.here');
      
      const result = customFunction({
        value1: 10
      });
      
      expect(result).toBeNull();
    });
  });
});