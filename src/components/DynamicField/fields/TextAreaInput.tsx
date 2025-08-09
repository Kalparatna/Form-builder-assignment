import React from 'react';
import { TextField } from '@mui/material';
import { FormField } from '../../../types';

interface TextAreaInputProps {
  field: FormField;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
}

const TextAreaInput: React.FC<TextAreaInputProps> = ({
  field,
  value,
  onChange,
  error,
  disabled
}) => {
  return (
    <TextField
      fullWidth
      multiline
      rows={4}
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

export default TextAreaInput;