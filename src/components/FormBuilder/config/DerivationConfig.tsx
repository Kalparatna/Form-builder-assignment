import React from 'react';
import {
  Box,
  Typography,
  FormControlLabel,
  Switch,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  TextField,

} from '@mui/material';
import { Functions } from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { updateField } from '../../../store/formSlice';
import { selectNonDerivedFields } from '../../../store/selectors';
import { FormField, DerivationConfig as DerivationConfigType } from '../../../types';
import { DerivationService } from '../../../services/derivation';

interface DerivationConfigProps {
  field: FormField;
}

const DerivationConfig: React.FC<DerivationConfigProps> = ({ field }) => {
  const dispatch = useDispatch();
  const nonDerivedFields = useSelector(selectNonDerivedFields);
  const derivationService = DerivationService.getInstance();
  const templates = derivationService.getDerivationTemplates();

  const handleUpdateField = (updates: Partial<FormField>) => {
    dispatch(updateField({ id: field.id, updates }));
  };

  const handleToggleDerived = (isDerived: boolean) => {
    if (isDerived) {
      const defaultConfig: DerivationConfigType = {
        parentFields: [],
        formula: ''
      };
      handleUpdateField({ 
        isDerived: true, 
        derivationConfig: defaultConfig,
        validation: [] // Clear validation for derived fields
      });
    } else {
      handleUpdateField({ 
        isDerived: false, 
        derivationConfig: undefined 
      });
    }
  };

  const handleSelectTemplate = (templateId: string) => {
    if (field.derivationConfig) {
      const updatedConfig: DerivationConfigType = {
        ...field.derivationConfig,
        formula: templateId
      };
      handleUpdateField({ derivationConfig: updatedConfig });
    }
  };

  const handleUpdateParentFields = (parentFields: string[]) => {
    if (field.derivationConfig) {
      const updatedConfig: DerivationConfigType = {
        ...field.derivationConfig,
        parentFields
      };
      handleUpdateField({ derivationConfig: updatedConfig });
    }
  };

  const handleCustomFormula = (formula: string) => {
    if (field.derivationConfig) {
      const updatedConfig: DerivationConfigType = {
        ...field.derivationConfig,
        formula
      };
      handleUpdateField({ derivationConfig: updatedConfig });
    }
  };

  const availableParentFields = nonDerivedFields.filter(f => f.id !== field.id);

  return (
    <Box>
      <Typography variant="subtitle1" gutterBottom fontWeight="medium">
        Derived Field Configuration
      </Typography>

      <FormControlLabel
        control={
          <Switch
            checked={field.isDerived}
            onChange={(e) => handleToggleDerived(e.target.checked)}
          />
        }
        label={
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Functions fontSize="small" />
            <span>Make this a derived field</span>
          </Box>
        }
        sx={{ mb: 2 }}
      />

      {field.isDerived && field.derivationConfig && (
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Parent Fields</InputLabel>
            <Select
              multiple
              value={field.derivationConfig.parentFields}
              onChange={(e) => handleUpdateParentFields(e.target.value as string[])}
              label="Parent Fields"
              renderValue={(selected) => (
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                  {(selected as string[]).map((fieldId) => {
                    const parentField = availableParentFields.find(f => f.id === fieldId);
                    return (
                      <Chip 
                        key={fieldId} 
                        label={parentField?.label || fieldId} 
                        size="small" 
                      />
                    );
                  })}
                </Box>
              )}
            >
              {availableParentFields.map((parentField) => (
                <MenuItem key={parentField.id} value={parentField.id}>
                  {parentField.label} ({parentField.type})
                </MenuItem>
              ))}
            </Select>
          </FormControl>

          {field.derivationConfig.parentFields.length > 0 && (
            <>
              <FormControl fullWidth size="small">
                <InputLabel>Derivation Template</InputLabel>
                <Select
                  value={field.derivationConfig.formula}
                  onChange={(e) => handleSelectTemplate(e.target.value)}
                  label="Derivation Template"
                >
                  {templates
                    .filter(template => 
                      field.derivationConfig!.parentFields.length >= template.minParentFields &&
                      field.derivationConfig!.parentFields.length <= template.maxParentFields
                    )
                    .map((template) => (
                      <MenuItem key={template.id} value={template.id}>
                        {template.name} - {template.description}
                      </MenuItem>
                    ))}
                  <MenuItem value="custom">Custom Formula</MenuItem>
                </Select>
              </FormControl>

              {field.derivationConfig.formula === 'custom' && (
                <TextField
                  fullWidth
                  size="small"
                  label="Custom Formula"
                  placeholder="e.g., field1 + field2 * 2"
                  onChange={(e) => handleCustomFormula(e.target.value)}
                  helperText="Use field names as variables. Available: Math functions (abs, ceil, floor, etc.)"
                  multiline
                  rows={2}
                />
              )}

              <Box sx={{ p: 1, backgroundColor: 'info.light', borderRadius: 1 }}>
                <Typography variant="caption" color="info.contrastText">
                  💡 This field's value will be automatically calculated based on the selected parent fields
                </Typography>
              </Box>
            </>
          )}
        </Box>
      )}

      {!field.isDerived && (
        <Typography variant="body2" color="text.secondary">
          Enable derived field to automatically calculate this field's value based on other fields
        </Typography>
      )}
    </Box>
  );
};

export default DerivationConfig;