import React from 'react';
import {
  Box,
  Typography,

  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  IconButton,
  Chip
} from '@mui/material';
import { Add, Delete } from '@mui/icons-material';
import { useDispatch } from 'react-redux';
import { updateField } from '../../../store/formSlice';
import { FormField, ValidationRule, ValidationType } from '../../../types';

interface ValidationConfigProps {
  field: FormField;
}

const validationTypes = [
  { value: ValidationType.REQUIRED, label: 'Required' },
  { value: ValidationType.MIN_LENGTH, label: 'Minimum Length' },
  { value: ValidationType.MAX_LENGTH, label: 'Maximum Length' },
  { value: ValidationType.EMAIL, label: 'Email Format' },
  { value: ValidationType.PASSWORD, label: 'Password Rules' },
];

const ValidationConfig: React.FC<ValidationConfigProps> = ({ field }) => {
  const dispatch = useDispatch();

  const handleUpdateField = (updates: Partial<FormField>) => {
    dispatch(updateField({ id: field.id, updates }));
  };

  const handleAddValidation = () => {
    const newValidation: ValidationRule = {
      type: ValidationType.REQUIRED,
      message: 'This field is required'
    };
    
    const updatedValidation = [...field.validation, newValidation];
    handleUpdateField({ validation: updatedValidation });
  };

  const handleUpdateValidation = (index: number, updates: Partial<ValidationRule>) => {
    const updatedValidation = [...field.validation];
    updatedValidation[index] = { ...updatedValidation[index], ...updates };
    handleUpdateField({ validation: updatedValidation });
  };

  const handleDeleteValidation = (index: number) => {
    const updatedValidation = field.validation.filter((_, i) => i !== index);
    handleUpdateField({ validation: updatedValidation });
  };

  const getDefaultMessage = (type: ValidationType, value?: any): string => {
    switch (type) {
      case ValidationType.REQUIRED:
        return 'This field is required';
      case ValidationType.MIN_LENGTH:
        return `Minimum length is ${value || 1} characters`;
      case ValidationType.MAX_LENGTH:
        return `Maximum length is ${value || 100} characters`;
      case ValidationType.EMAIL:
        return 'Please enter a valid email address';
      case ValidationType.PASSWORD:
        return 'Password must be at least 8 characters with a number';
      default:
        return 'Invalid value';
    }
  };

  if (field.isDerived) {
    return (
      <Box>
        <Typography variant="subtitle1" gutterBottom fontWeight="medium">
          Validation Rules
        </Typography>
        <Typography variant="body2" color="text.secondary">
          Validation is not available for derived fields
        </Typography>
      </Box>
    );
  }

  return (
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Typography variant="subtitle1" fontWeight="medium">
          Validation Rules
        </Typography>
        <IconButton size="small" onClick={handleAddValidation}>
          <Add />
        </IconButton>
      </Box>

      {field.validation.length === 0 ? (
        <Typography variant="body2" color="text.secondary">
          No validation rules added
        </Typography>
      ) : (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {field.validation.map((rule, index) => (
            <Box key={index} sx={{ p: 2, border: 1, borderColor: 'divider', borderRadius: 1 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
                <Chip label={`Rule ${index + 1}`} size="small" />
                <IconButton 
                  size="small" 
                  color="error"
                  onClick={() => handleDeleteValidation(index)}
                >
                  <Delete />
                </IconButton>
              </Box>

              <FormControl fullWidth size="small" sx={{ mb: 1 }}>
                <InputLabel>Validation Type</InputLabel>
                <Select
                  value={rule.type}
                  onChange={(e) => {
                    const newType = e.target.value as ValidationType;
                    const defaultValue = [ValidationType.MIN_LENGTH, ValidationType.MAX_LENGTH].includes(newType) ? 1 : undefined;
                    handleUpdateValidation(index, {
                      type: newType,
                      value: defaultValue,
                      message: getDefaultMessage(newType, defaultValue)
                    });
                  }}
                  label="Validation Type"
                >
                  {validationTypes.map((type) => (
                    <MenuItem key={type.value} value={type.value}>
                      {type.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              {[ValidationType.MIN_LENGTH, ValidationType.MAX_LENGTH].includes(rule.type) && (
                <TextField
                  fullWidth
                  size="small"
                  type="number"
                  label="Length"
                  value={rule.value || ''}
                  onChange={(e) => {
                    const value = parseInt(e.target.value) || 1;
                    handleUpdateValidation(index, {
                      value,
                      message: getDefaultMessage(rule.type, value)
                    });
                  }}
                  sx={{ mb: 1 }}
                />
              )}

              <TextField
                fullWidth
                size="small"
                label="Error Message"
                value={rule.message}
                onChange={(e) => handleUpdateValidation(index, { message: e.target.value })}
                helperText="Message shown when validation fails"
              />
            </Box>
          ))}
        </Box>
      )}
    </Box>
  );
};

export default ValidationConfig;