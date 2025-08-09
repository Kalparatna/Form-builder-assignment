import { ValidationRule, ValidationType, ValidationError, FormField } from '../types';

export class ValidationService {
  private static instance: ValidationService;

  static getInstance(): ValidationService {
    if (!ValidationService.instance) {
      ValidationService.instance = new ValidationService();
    }
    return ValidationService.instance;
  }

  validateField(field: FormField, value: any): ValidationError[] {
    const errors: ValidationError[] = [];

    // Check required field validation first if field is marked as required
    if (field.required) {
      const isEmpty = value === null || value === undefined || 
                     (typeof value === 'string' && value.trim() === '') ||
                     (Array.isArray(value) && value.length === 0);
      
      if (isEmpty) {
        errors.push({
          fieldId: field.id,
          type: ValidationType.REQUIRED,
          message: `${field.label} is required`,
          severity: 'error'
        });
      }
    }

    // Then check other validation rules
    for (const rule of field.validation) {
      const error = this.validateRule(field.id, rule, value);
      if (error) {
        errors.push(error);
      }
    }

    return errors;
  }

  validateForm(fields: FormField[], values: Record<string, any>): Record<string, ValidationError[]> {
    const errors: Record<string, ValidationError[]> = {};

    for (const field of fields) {
      const fieldValue = values[field.id];
      const fieldErrors = this.validateField(field, fieldValue);
      
      if (fieldErrors.length > 0) {
        errors[field.id] = fieldErrors;
      }
    }

    return errors;
  }

  private validateRule(fieldId: string, rule: ValidationRule, value: any): ValidationError | null {
    switch (rule.type) {
      case ValidationType.REQUIRED:
        return this.validateRequired(fieldId, rule, value);
      
      case ValidationType.MIN_LENGTH:
        return this.validateMinLength(fieldId, rule, value);
      
      case ValidationType.MAX_LENGTH:
        return this.validateMaxLength(fieldId, rule, value);
      
      case ValidationType.EMAIL:
        return this.validateEmail(fieldId, rule, value);
      
      case ValidationType.PASSWORD:
        return this.validatePassword(fieldId, rule, value);
      
      case ValidationType.CUSTOM:
        return this.validateCustom(fieldId, rule, value);
      
      default:
        return null;
    }
  }

  private validateRequired(fieldId: string, rule: ValidationRule, value: any): ValidationError | null {
    const isEmpty = value === null || value === undefined || 
                   (typeof value === 'string' && value.trim() === '') ||
                   (Array.isArray(value) && value.length === 0);

    if (isEmpty) {
      return {
        fieldId,
        type: ValidationType.REQUIRED,
        message: rule.message || 'This field is required',
        severity: 'error'
      };
    }

    return null;
  }

  private validateMinLength(fieldId: string, rule: ValidationRule, value: any): ValidationError | null {
    if (value === null || value === undefined) return null;
    
    const stringValue = String(value);
    const minLength = Number(rule.value);

    if (stringValue.length < minLength) {
      return {
        fieldId,
        type: ValidationType.MIN_LENGTH,
        message: rule.message || `Minimum length is ${minLength} characters`,
        severity: 'error'
      };
    }

    return null;
  }

  private validateMaxLength(fieldId: string, rule: ValidationRule, value: any): ValidationError | null {
    if (value === null || value === undefined) return null;
    
    const stringValue = String(value);
    const maxLength = Number(rule.value);

    if (stringValue.length > maxLength) {
      return {
        fieldId,
        type: ValidationType.MAX_LENGTH,
        message: rule.message || `Maximum length is ${maxLength} characters`,
        severity: 'error'
      };
    }

    return null;
  }

  private validateEmail(fieldId: string, rule: ValidationRule, value: any): ValidationError | null {
    if (!value) return null;
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const stringValue = String(value);

    if (!emailRegex.test(stringValue)) {
      return {
        fieldId,
        type: ValidationType.EMAIL,
        message: rule.message || 'Please enter a valid email address',
        severity: 'error'
      };
    }

    return null;
  }

  private validatePassword(fieldId: string, rule: ValidationRule, value: any): ValidationError | null {
    if (!value) return null;
    
    const stringValue = String(value);
    const minLength = 8;
    const hasNumber = /\d/.test(stringValue);
    const hasLetter = /[a-zA-Z]/.test(stringValue);

    if (stringValue.length < minLength) {
      return {
        fieldId,
        type: ValidationType.PASSWORD,
        message: rule.message || `Password must be at least ${minLength} characters long`,
        severity: 'error'
      };
    }

    if (!hasNumber) {
      return {
        fieldId,
        type: ValidationType.PASSWORD,
        message: rule.message || 'Password must contain at least one number',
        severity: 'error'
      };
    }

    if (!hasLetter) {
      return {
        fieldId,
        type: ValidationType.PASSWORD,
        message: rule.message || 'Password must contain at least one letter',
        severity: 'error'
      };
    }

    return null;
  }

  private validateCustom(fieldId: string, rule: ValidationRule, value: any): ValidationError | null {
    try {
      // For custom validation, rule.value should contain a validation function
      if (typeof rule.value === 'function') {
        const isValid = rule.value(value);
        if (!isValid) {
          return {
            fieldId,
            type: ValidationType.CUSTOM,
            message: rule.message || 'Invalid value',
            severity: 'error'
          };
        }
      }
    } catch (error) {
      return {
        fieldId,
        type: ValidationType.CUSTOM,
        message: 'Validation error occurred',
        severity: 'error'
      };
    }

    return null;
  }

  // Debounced validation for real-time feedback
  private validationTimeouts: Map<string, number> = new Map();

  validateFieldDebounced(
    field: FormField, 
    value: any, 
    callback: (errors: ValidationError[]) => void,
    delay: number = 300
  ): void {
    const timeoutId = this.validationTimeouts.get(field.id);
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    const newTimeoutId = setTimeout(() => {
      const errors = this.validateField(field, value);
      callback(errors);
      this.validationTimeouts.delete(field.id);
    }, delay);

    this.validationTimeouts.set(field.id, newTimeoutId);
  }

  clearValidationTimeout(fieldId: string): void {
    const timeoutId = this.validationTimeouts.get(fieldId);
    if (timeoutId) {
      clearTimeout(timeoutId);
      this.validationTimeouts.delete(fieldId);
    }
  }
}