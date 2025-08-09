import React from 'react';
import { TextField } from '@mui/material';
import { FormField } from '../../../types';

interface TextInputProps {
  field: FormField;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
}

const TextInput: React.FC<TextInputProps> = ({
  field,
  value,
  onChange,
  error,
  disabled
}) => {
  return (
    <TextField
      fullWidth
      label={field.label}
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      error={!!error}
      helperText={error}
      required={field.required}
      disabled={disabled || field.isDerived}
      variant="outlined"
      margin="normal"
    />
  );
};

export default TextInput;