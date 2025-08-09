import React from 'react';
import { TextField } from '@mui/material';
import { FormField } from '../../../types';

interface DateInputProps {
  field: FormField;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
}

const DateInput: React.FC<DateInputProps> = ({
  field,
  value,
  onChange,
  error,
  disabled
}) => {
  return (
    <TextField
      fullWidth
      type="date"
      label={field.label}
      value={value || ''}
      onChange={(e) => onChange(e.target.value)}
      error={!!error}
      helperText={error}
      required={field.required}
      disabled={disabled || field.isDerived}
      variant="outlined"
      margin="normal"
      InputLabelProps={{
        shrink: true,
      }}
    />
  );
};

export default DateInput;