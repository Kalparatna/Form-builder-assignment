import React from 'react';
import { TextField } from '@mui/material';
import { FormField } from '../../../types';

interface NumberInputProps {
  field: FormField;
  value: number | string;
  onChange: (value: number | string) => void;
  error?: string;
  disabled?: boolean;
}

const NumberInput: React.FC<NumberInputProps> = ({
  field,
  value,
  onChange,
  error,
  disabled
}) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    if (newValue === '') {
      onChange('');
    } else {
      const numValue = parseFloat(newValue);
      if (!isNaN(numValue)) {
        onChange(numValue);
      }
    }
  };

  return (
    <TextField
      fullWidth
      type="number"
      label={field.label}
      value={value || ''}
      onChange={handleChange}
      error={!!error}
      helperText={error}
      required={field.required}
      disabled={disabled || field.isDerived}
      variant="outlined"
      margin="normal"
    />
  );
};

export default NumberInput;