import React from 'react';
import { FormField, FieldType } from '../../types';
import TextInput from './fields/TextInput';
import NumberInput from './fields/NumberInput';
import TextAreaInput from './fields/TextAreaInput';
import SelectInput from './fields/SelectInput';
import RadioInput from './fields/RadioInput';
import CheckboxInput from './fields/CheckboxInput';
import DateInput from './fields/DateInput';

interface DynamicFieldProps {
  field: FormField;
  value: any;
  onChange: (value: any) => void;
  error?: string;
  disabled?: boolean;
}

const DynamicField: React.FC<DynamicFieldProps> = ({
  field,
  value,
  onChange,
  error,
  disabled = false
}) => {
  const commonProps = {
    field,
    value,
    onChange,
    error,
    disabled
  };

  switch (field.type) {
    case FieldType.TEXT:
      return <TextInput {...commonProps} />;
    
    case FieldType.NUMBER:
      return <NumberInput {...commonProps} />;
    
    case FieldType.TEXTAREA:
      return <TextAreaInput {...commonProps} />;
    
    case FieldType.SELECT:
      return <SelectInput {...commonProps} />;
    
    case FieldType.RADIO:
      return <RadioInput {...commonProps} />;
    
    case FieldType.CHECKBOX:
      return <CheckboxInput {...commonProps} />;
    
    case FieldType.DATE:
      return <DateInput {...commonProps} />;
    
    default:
      return null;
  }
};

export default DynamicField;