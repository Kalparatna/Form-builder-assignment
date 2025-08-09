import React from 'react';
import { FormControlLabel, Checkbox, FormHelperText, Box } from '@mui/material';
import { FormField } from '../../../types';

interface CheckboxInputProps {
  field: FormField;
  value: boolean;
  onChange: (value: boolean) => void;
  error?: string;
  disabled?: boolean;
}

const CheckboxInput: React.FC<CheckboxInputProps> = ({
  field,
  value,
  onChange,
  error,
  disabled
}) => {
  return (
    <Box sx={{ mt: 2, mb: 1 }}>
      <FormControlLabel
        control={
          <Checkbox
            checked={value || false}
            onChange={(e) => onChange(e.target.checked)}
            disabled={disabled || field.isDerived}
          />
        }
        label={field.label}
        required={field.required}
      />
      {error && (
        <FormHelperText error sx={{ ml: 0 }}>
          {error}
        </FormHelperText>
      )}
    </Box>
  );
};

export default CheckboxInput;