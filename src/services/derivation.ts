import { FormField, DerivationConfig } from '../types';

export class DerivationService {
  private static instance: DerivationService;

  static getInstance(): DerivationService {
    if (!DerivationService.instance) {
      DerivationService.instance = new DerivationService();
    }
    return DerivationService.instance;
  }

  computeDerivedValue(
    derivationConfig: DerivationConfig,
    values: Record<string, any>
  ): any {
    try {
      // Get parent field values
      const parentValues: Record<string, any> = {};
      for (const parentFieldId of derivationConfig.parentFields) {
        parentValues[parentFieldId] = values[parentFieldId];
      }

      // Create compute function based on formula
      const computeFunction = this.createComputeFunction(derivationConfig.formula);
      return computeFunction(parentValues);
    } catch (error) {
      console.error('Error computing derived value:', error);
      return null;
    }
  }

  private createComputeFunction(formula: string): (values: Record<string, any>) => any {
    switch (formula) {
      case 'age-from-birthdate':
        return DerivationService.createAgeFromBirthDateFunction();
      case 'full-name':
        return DerivationService.createFullNameFunction();
      case 'sum':
        return DerivationService.createSumFunction();
      case 'product':
        return DerivationService.createProductFunction();
      default:
        // Custom formula
        return DerivationService.createCustomFunction(formula);
    }
  }

  computeAllDerivedFields(
    fields: FormField[],
    values: Record<string, any>
  ): Record<string, any> {
    const computedValues = { ...values };
    const derivedFields = fields.filter(field => field.isDerived);

    // Sort derived fields by dependency order to handle nested dependencies
    const sortedDerivedFields = this.sortByDependencies(derivedFields, fields);

    for (const field of sortedDerivedFields) {
      if (field.derivationConfig) {
        const computedValue = this.computeDerivedValue(field.derivationConfig, computedValues);
        computedValues[field.id] = computedValue;
      }
    }

    return computedValues;
  }

  private sortByDependencies(derivedFields: FormField[], allFields: FormField[]): FormField[] {
    const sorted: FormField[] = [];
    const visited = new Set<string>();
    const visiting = new Set<string>();

    const visit = (field: FormField) => {
      if (visiting.has(field.id)) {
        throw new Error(`Circular dependency detected involving field: ${field.label}`);
      }
      
      if (visited.has(field.id)) {
        return;
      }

      visiting.add(field.id);

      // Visit dependencies first
      if (field.derivationConfig) {
        for (const parentFieldId of field.derivationConfig.parentFields) {
          const parentField = allFields.find(f => f.id === parentFieldId);
          if (parentField && parentField.isDerived) {
            visit(parentField);
          }
        }
      }

      visiting.delete(field.id);
      visited.add(field.id);
      sorted.push(field);
    };

    for (const field of derivedFields) {
      if (!visited.has(field.id)) {
        visit(field);
      }
    }

    return sorted;
  }

  validateDependencies(
    field: FormField,
    allFields: FormField[]
  ): { isValid: boolean; errors: string[] } {
    const errors: string[] = [];

    if (!field.isDerived || !field.derivationConfig) {
      return { isValid: true, errors: [] };
    }

    // Check if parent fields exist
    for (const parentFieldId of field.derivationConfig.parentFields) {
      const parentField = allFields.find(f => f.id === parentFieldId);
      if (!parentField) {
        errors.push(`Parent field with ID ${parentFieldId} not found`);
      }
    }

    // Check for circular dependencies
    try {
      const derivedFields = allFields.filter(f => f.isDerived);
      this.sortByDependencies(derivedFields, allFields);
    } catch (error) {
      if (error instanceof Error) {
        errors.push(error.message);
      }
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }

  // Predefined derivation functions
  static createAgeFromBirthDateFunction(): (values: Record<string, any>) => number | null {
    return (values: Record<string, any>) => {
      const birthDateField = Object.keys(values)[0];
      const birthDate = values[birthDateField];
      
      if (!birthDate) return null;
      
      const birth = new Date(birthDate);
      const today = new Date();
      
      if (isNaN(birth.getTime())) return null;
      
      let age = today.getFullYear() - birth.getFullYear();
      const monthDiff = today.getMonth() - birth.getMonth();
      
      if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birth.getDate())) {
        age--;
      }
      
      return Math.max(0, age);
    };
  }

  static createFullNameFunction(): (values: Record<string, any>) => string {
    return (values: Record<string, any>) => {
      const valueArray = Object.values(values);
      return valueArray
        .filter(value => value && typeof value === 'string')
        .map(value => String(value).trim())
        .filter(value => value.length > 0)
        .join(' ');
    };
  }

  static createSumFunction(): (values: Record<string, any>) => number {
    return (values: Record<string, any>) => {
      return Object.values(values)
        .map(value => parseFloat(String(value)) || 0)
        .reduce((sum, num) => sum + num, 0);
    };
  }

  static createProductFunction(): (values: Record<string, any>) => number {
    return (values: Record<string, any>) => {
      const numbers = Object.values(values)
        .map(value => parseFloat(String(value)) || 0);
      
      if (numbers.some(num => num === 0)) return 0;
      
      return numbers.reduce((product, num) => product * num, 1);
    };
  }

  static createCustomFunction(formula: string): (values: Record<string, any>) => any {
    return (values: Record<string, any>) => {
      try {
        // Create a safe evaluation context
        const context = { ...values };
        
        // Basic math functions
        const mathFunctions = {
          abs: Math.abs,
          ceil: Math.ceil,
          floor: Math.floor,
          round: Math.round,
          max: Math.max,
          min: Math.min,
          pow: Math.pow,
          sqrt: Math.sqrt
        };

        // Create function with restricted scope
        const func = new Function(
          ...Object.keys(context),
          ...Object.keys(mathFunctions),
          `return ${formula}`
        );

        return func(...Object.values(context), ...Object.values(mathFunctions));
      } catch (error) {
        console.error('Error evaluating custom formula:', error);
        return null;
      }
    };
  }

  // Get available derivation templates
  getDerivationTemplates(): Array<{
    id: string;
    name: string;
    description: string;
    minParentFields: number;
    maxParentFields: number;
    createFunction: () => (values: Record<string, any>) => any;
  }> {
    return [
      {
        id: 'age-from-birthdate',
        name: 'Age from Birth Date',
        description: 'Calculate age from birth date',
        minParentFields: 1,
        maxParentFields: 1,
        createFunction: DerivationService.createAgeFromBirthDateFunction
      },
      {
        id: 'full-name',
        name: 'Full Name',
        description: 'Combine multiple name fields',
        minParentFields: 2,
        maxParentFields: 10,
        createFunction: DerivationService.createFullNameFunction
      },
      {
        id: 'sum',
        name: 'Sum',
        description: 'Add multiple numeric values',
        minParentFields: 2,
        maxParentFields: 10,
        createFunction: DerivationService.createSumFunction
      },
      {
        id: 'product',
        name: 'Product',
        description: 'Multiply multiple numeric values',
        minParentFields: 2,
        maxParentFields: 10,
        createFunction: DerivationService.createProductFunction
      }
    ];
  }
}