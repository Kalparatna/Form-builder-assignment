import React from 'react';
import { FormControl, InputLabel, Select, MenuItem, FormHelperText } from '@mui/material';
import { FormField } from '../../../types';

interface SelectInputProps {
  field: FormField;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
}

const SelectInput: React.FC<SelectInputProps> = ({
  field,
  value,
  onChange,
  error,
  disabled
}) => {
  return (
    <FormControl fullWidth margin="normal" error={!!error}>
      <InputLabel required={field.required}>
        {field.label}
      </InputLabel>
      <Select
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
        label={field.label}
        disabled={disabled || field.isDerived}
      >
        {field.options?.map((option) => (
          <MenuItem key={option} value={option}>
            {option}
          </MenuItem>
        ))}
      </Select>
      {error && <FormHelperText>{error}</FormHelperText>}
    </FormControl>
  );
};

export default SelectInput;