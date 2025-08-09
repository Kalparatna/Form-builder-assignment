import React from 'react';
import {
  Box,
  TextField,
  FormControlLabel,
  Switch,
  Typography,
  Chip,
  IconButton
} from '@mui/material';
import { Add, Delete } from '@mui/icons-material';
import { useDispatch } from 'react-redux';
import { updateField } from '../../../store/formSlice';
import { FormField, FieldType } from '../../../types';

interface BasicConfigProps {
  field: FormField;
}

const BasicConfig: React.FC<BasicConfigProps> = ({ field }) => {
  const dispatch = useDispatch();

  const handleUpdateField = (updates: Partial<FormField>) => {
    dispatch(updateField({ id: field.id, updates }));
  };

  const handleAddOption = () => {
    const newOptions = [...(field.options || []), `Option ${(field.options?.length || 0) + 1}`];
    handleUpdateField({ options: newOptions });
  };

  const handleUpdateOption = (index: number, value: string) => {
    const newOptions = [...(field.options || [])];
    newOptions[index] = value;
    handleUpdateField({ options: newOptions });
  };

  const handleDeleteOption = (index: number) => {
    const newOptions = field.options?.filter((_, i) => i !== index) || [];
    handleUpdateField({ options: newOptions });
  };

  const showOptions = [FieldType.SELECT, FieldType.RADIO].includes(field.type);

  return (
    <Box>
      <Typography variant="subtitle1" gutterBottom fontWeight="medium">
        Basic Configuration
      </Typography>
      
      <TextField
        fullWidth
        label="Field Label"
        value={field.label}
        onChange={(e) => handleUpdateField({ label: e.target.value })}
        margin="normal"
        size="small"
      />

      <FormControlLabel
        control={
          <Switch
            checked={field.required}
            onChange={(e) => handleUpdateField({ required: e.target.checked })}
          />
        }
        label="Required Field"
        sx={{ mt: 1, mb: 1 }}
      />

      {!field.isDerived && (
        <TextField
          fullWidth
          label="Default Value"
          value={field.defaultValue || ''}
          onChange={(e) => handleUpdateField({ defaultValue: e.target.value })}
          margin="normal"
          size="small"
          helperText="Optional default value for this field"
        />
      )}

      {showOptions && (
        <Box sx={{ mt: 2 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1 }}>
            <Typography variant="body2" fontWeight="medium">
              Options
            </Typography>
            <IconButton size="small" onClick={handleAddOption}>
              <Add />
            </IconButton>
          </Box>
          
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            {field.options?.map((option, index) => (
              <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <TextField
                  size="small"
                  value={option}
                  onChange={(e) => handleUpdateOption(index, e.target.value)}
                  sx={{ flexGrow: 1 }}
                />
                <IconButton 
                  size="small" 
                  color="error"
                  onClick={() => handleDeleteOption(index)}
                  disabled={field.options!.length <= 1}
                >
                  <Delete />
                </IconButton>
              </Box>
            ))}
          </Box>
        </Box>
      )}

      <Box sx={{ mt: 2 }}>
        <Chip 
          label={`Type: ${field.type.toUpperCase()}`} 
          size="small" 
          variant="outlined" 
        />
      </Box>
    </Box>
  );
};

export default BasicConfig;