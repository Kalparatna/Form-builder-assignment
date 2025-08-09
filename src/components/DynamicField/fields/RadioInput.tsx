import React from 'react';
import { 
  FormControl, 
  FormLabel, 
  RadioGroup, 
  FormControlLabel, 
  Radio, 
  FormHelperText 
} from '@mui/material';
import { FormField } from '../../../types';

interface RadioInputProps {
  field: FormField;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  disabled?: boolean;
}

const RadioInput: React.FC<RadioInputProps> = ({
  field,
  value,
  onChange,
  error,
  disabled
}) => {
  return (
    <FormControl component="fieldset" margin="normal" error={!!error}>
      <FormLabel component="legend" required={field.required}>
        {field.label}
      </FormLabel>
      <RadioGroup
        value={value || ''}
        onChange={(e) => onChange(e.target.value)}
      >
        {field.options?.map((option) => (
          <FormControlLabel
            key={option}
            value={option}
            control={<Radio />}
            label={option}
            disabled={disabled || field.isDerived}
          />
        ))}
      </RadioGroup>
      {error && <FormHelperText>{error}</FormHelperText>}
    </FormControl>
  );
};

export default RadioInput;