import React, { useEffect, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Box, Typography, Card, CardContent, Button, Alert, Fade } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { Preview, ArrowBack, Build, List } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { loadForm, updatePreviewData, clearPreviewData, setValidationErrors, setFieldValidationError, createNewForm, clearValidationErrors } from '../../store/formSlice';
import { selectCurrentForm, selectPreviewData, selectValidationErrors } from '../../store/selectors';
import { LocalStorageService } from '../../services/localStorage';
import { ValidationService } from '../../services/validation';
import { DerivationService } from '../../services/derivation';
import DynamicField from '../DynamicField/DynamicField';

const FormPreview: React.FC = () => {
  const { formId } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const currentForm = useSelector(selectCurrentForm);
  const previewData = useSelector(selectPreviewData);
  const validationErrors = useSelector(selectValidationErrors);

  const storageService = LocalStorageService.getInstance();
  const validationService = ValidationService.getInstance();
  const derivationService = DerivationService.getInstance();

  useEffect(() => {
    // Load specific form if formId is provided
    if (formId) {
      const form = storageService.getFormById(formId);
      if (form) {
        dispatch(loadForm(form));
      }
    }
    
    // Clear preview data and validation errors when component mounts
    dispatch(clearPreviewData());
    dispatch(clearValidationErrors());
  }, [formId, dispatch, storageService]);

  // Compute derived field values
  const computedValues = useMemo(() => {
    if (!currentForm) return previewData;
    
    return derivationService.computeAllDerivedFields(currentForm.fields, previewData);
  }, [currentForm, previewData, derivationService]);

  const handleFieldChange = (fieldId: string, value: any) => {
    dispatch(updatePreviewData({ fieldId, value }));
    
    // Real-time validation
    if (currentForm) {
      const field = currentForm.fields.find(f => f.id === fieldId);
      if (field) {
        validationService.validateFieldDebounced(field, value, (errors) => {
          dispatch(setFieldValidationError({ fieldId, errors }));
        });
      }
    }
  };

  const handleSubmit = () => {
    if (!currentForm) return;

    const errors = validationService.validateForm(currentForm.fields, computedValues);
    dispatch(setValidationErrors(errors));

    const hasValidationErrors = Object.values(errors).some(fieldErrors => fieldErrors && fieldErrors.length > 0);
    
    if (!hasValidationErrors) {
      alert('Form submitted successfully!\n\nData:\n' + JSON.stringify(computedValues, null, 2));
    }
  };

  if (!currentForm) {
    return (
      <Fade in timeout={600}>
        <Box className="space-y-8">
          <Box className="flex items-center space-x-4">
            <Button
              startIcon={<ArrowBack />}
              onClick={() => {
                dispatch(createNewForm());
                navigate('/create');
              }}
              className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl px-4 py-2 font-medium transition-all duration-200"
            >
              Back to Builder
            </Button>
            
            <Box className="flex items-center space-x-3">
              <Box className="p-2 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg">
                <Preview className="text-white w-5 h-5" />
              </Box>
              <Typography variant="h3" className="font-bold text-slate-800">
                Form Preview
              </Typography>
            </Box>
          </Box>
          
          <Box className="max-w-2xl mx-auto">
            <Alert 
              severity="info" 
              className="rounded-xl border-l-4 border-blue-500 bg-blue-50 p-6"
            >
              <Typography variant="h6" className="font-semibold mb-2">
                No Form to Preview
              </Typography>
              <Typography variant="body1" className="mb-4">
                You need to create a form first before you can preview it. Start building your form or select an existing one from your collection.
              </Typography>
              <Box className="flex space-x-3">
                <Button
                  variant="contained"
                  startIcon={<Build />}
                  onClick={() => {
                    dispatch(createNewForm());
                    navigate('/create');
                  }}
                  className="bg-blue-600 hover:bg-blue-700"
                >
                  Create New Form
                </Button>
                <Button
                  variant="outlined"
                  startIcon={<List />}
                  onClick={() => navigate('/myforms')}
                  className="border-blue-600 text-blue-600 hover:bg-blue-50"
                >
                  View My Forms
                </Button>
              </Box>
            </Alert>
          </Box>
        </Box>
      </Fade>
    );
  }

  const sortedFields = [...currentForm.fields].sort((a, b) => a.order - b.order);
  const hasErrors = Object.values(validationErrors).some(errors => errors && errors.length > 0);
  


  return (
    <Fade in timeout={600}>
      <Box className="space-y-8">
        {/* Header Section */}
        <Box className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <Box className="flex items-center space-x-4">
            <Button
              startIcon={<ArrowBack />}
              onClick={() => navigate(formId ? '/myforms' : '/create')}
              className="bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 rounded-xl px-4 py-2 font-medium transition-all duration-200"
            >
              {formId ? 'Back to My Forms' : 'Back to Builder'}
            </Button>
            
            <Box className="flex items-center space-x-3">
              <Box className="p-2 bg-gradient-to-r from-green-500 to-teal-600 rounded-lg">
                <Preview className="text-white w-5 h-5" />
              </Box>
              <Box>
                <Typography variant="h3" className="font-bold bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                  {currentForm.name || 'Form Preview'}
                </Typography>
                <Typography variant="body2" className="text-slate-500">
                  Interactive form preview with live validation
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>

        {/* Form Container */}
        <Box className="max-w-4xl mx-auto">
          <Card className="bg-gradient-to-br from-white to-slate-50 border-0 shadow-2xl rounded-3xl overflow-hidden">
            <Box className="bg-gradient-to-r from-green-500 to-teal-600 p-6">
              <Typography variant="h4" className="text-white font-bold mb-2">
                {currentForm.name || 'Untitled Form'}
              </Typography>
              <Typography variant="body1" className="text-green-100">
                Fill out the form below. Required fields are marked with an asterisk (*).
              </Typography>
            </Box>
            
            <CardContent className="p-8">
              <Box component="form" className="space-y-6">
                {sortedFields.map((field, index) => {
                  const fieldValue = computedValues[field.id];
                  const fieldErrors = validationErrors[field.id];
                  const errorMessage = fieldErrors && fieldErrors.length > 0 ? fieldErrors[0].message : undefined;

                  return (
                    <Fade in timeout={300 + index * 100} key={field.id}>
                      <Box className="transform transition-all duration-300 hover:scale-[1.01]">
                        <DynamicField
                          field={field}
                          value={fieldValue}
                          onChange={(value) => handleFieldChange(field.id, value)}
                          error={errorMessage}
                        />
                      </Box>
                    </Fade>
                  );
                })}

                {/* Form Footer */}
                <Box className="pt-8 border-t border-slate-200">
                  <Box className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
                    <Box className="flex items-center space-x-4 text-slate-500">
                      <Box className="flex items-center space-x-2">
                        <Box className="w-2 h-2 bg-blue-400 rounded-full" />
                        <Typography variant="body2">
                          {sortedFields.length} field{sortedFields.length !== 1 ? 's' : ''}
                        </Typography>
                      </Box>
                      
                      {sortedFields.filter(f => f.isDerived).length > 0 && (
                        <Box className="flex items-center space-x-2">
                          <Box className="w-2 h-2 bg-purple-400 rounded-full" />
                          <Typography variant="body2">
                            {sortedFields.filter(f => f.isDerived).length} derived field{sortedFields.filter(f => f.isDerived).length !== 1 ? 's' : ''}
                          </Typography>
                        </Box>
                      )}
                      
                      {sortedFields.filter(f => f.required).length > 0 && (
                        <Box className="flex items-center space-x-2">
                          <Box className="w-2 h-2 bg-red-400 rounded-full" />
                          <Typography variant="body2">
                            {sortedFields.filter(f => f.required).length} required
                          </Typography>
                        </Box>
                      )}
                    </Box>
                    
                    <Button
                      variant="contained"
                      size="large"
                      onClick={handleSubmit}
                      className={`
                        px-8 py-3 rounded-xl font-semibold shadow-lg transition-all duration-300
                        ${hasErrors 
                          ? 'bg-slate-400 cursor-not-allowed' 
                          : 'bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 transform hover:scale-105'
                        }
                      `}
                      disabled={hasErrors}
                    >
                      Submit Form
                    </Button>
                  </Box>
                </Box>

                {hasErrors && (
                  <Fade in>
                    <Alert 
                      severity="error" 
                      className="mt-6 rounded-xl border-l-4 border-red-500 bg-red-50"
                    >
                      <Typography variant="body2" className="font-medium mb-2">
                        Please fix the following validation errors before submitting:
                      </Typography>
                      <Box className="space-y-1">
                        {Object.entries(validationErrors).map(([fieldId, errors]) => {
                          if (!errors || errors.length === 0) return null;
                          const field = sortedFields.find(f => f.id === fieldId);
                          return (
                            <Typography key={fieldId} variant="caption" className="block text-red-700">
                              • {field?.label || fieldId}: {errors[0].message}
                            </Typography>
                          );
                        })}
                      </Box>
                    </Alert>
                  </Fade>
                )}
              </Box>
            </CardContent>
          </Card>
        </Box>
      </Box>
    </Fade>
  );
};

export default FormPreview;