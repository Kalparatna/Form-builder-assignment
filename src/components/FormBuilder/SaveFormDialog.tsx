import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Alert,
  Box,
  Typography,
  Chip,
  Fade
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { Save, Close, CheckCircle } from '@mui/icons-material';
import { closeSaveDialog } from '../../store/uiSlice';
import { saveCurrentForm, updateFormName } from '../../store/formSlice';
import { selectIsSaveDialogOpen, selectCurrentForm } from '../../store/selectors';
import { LocalStorageService } from '../../services/localStorage';
import { useNotification } from '../Notifications/NotificationProvider';

const SaveFormDialog: React.FC = () => {
  const dispatch = useDispatch();
  const isOpen = useSelector(selectIsSaveDialogOpen);
  const currentForm = useSelector(selectCurrentForm);
  const [error, setError] = useState<string>('');
  const { showNotification } = useNotification();
  
  const storageService = LocalStorageService.getInstance();

  const handleClose = () => {
    dispatch(closeSaveDialog());
    setError('');
  };

  const handleSave = () => {
    if (!currentForm) return;

    const formName = currentForm.name.trim();
    
    if (!formName) {
      setError('Form name is required');
      return;
    }

    if (formName.length < 2) {
      setError('Form name must be at least 2 characters long');
      return;
    }

    if (currentForm.fields.length === 0) {
      setError('Form must have at least one field');
      return;
    }

    // Check for duplicate names (excluding current form if updating)
    if (storageService.isFormNameExists(formName, currentForm.id)) {
      setError('A form with this name already exists');
      return;
    }

    try {
      dispatch(saveCurrentForm());
      showNotification(`Form "${formName}" saved successfully!`, 'success');
      handleClose();
    } catch (err) {
      setError('Failed to save form. Please try again.');
      showNotification('Failed to save form. Please try again.', 'error');
    }
  };

  const handleNameChange = (name: string) => {
    dispatch(updateFormName(name));
    if (error) setError(''); // Clear error when user starts typing
  };

  return (
    <Dialog 
      open={isOpen} 
      onClose={handleClose} 
      maxWidth="md" 
      fullWidth
      PaperProps={{
        className: "rounded-2xl shadow-2xl border-0 bg-gradient-to-br from-white to-slate-50"
      }}
    >
      <DialogTitle className="p-6 pb-2">
        <Box className="flex items-center space-x-3">
          <Box className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
            <Save className="text-white w-5 h-5" />
          </Box>
          <Box>
            <Typography variant="h5" className="font-bold text-slate-800">
              Save Your Form
            </Typography>
            <Typography variant="body2" className="text-slate-500">
              Give your form a memorable name and save it to your collection
            </Typography>
          </Box>
        </Box>
      </DialogTitle>
      
      <DialogContent className="p-6 space-y-6">
        <TextField
          autoFocus
          fullWidth
          label="Form Name"
          placeholder="e.g., Customer Feedback Form, Employee Survey..."
          value={currentForm?.name || ''}
          onChange={(e) => handleNameChange(e.target.value)}
          error={!!error}
          helperText={error || 'Choose a descriptive name that helps you identify this form later'}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: '12px',
              backgroundColor: 'white',
            },
          }}
        />
        
        {currentForm && (
          <Fade in>
            <Box className="space-y-4">
              <Alert 
                severity="info" 
                className="rounded-xl border-l-4 border-blue-500 bg-blue-50"
                icon={<CheckCircle />}
              >
                <Typography variant="body2" className="font-medium">
                  Form Summary: {currentForm.fields.length} field{currentForm.fields.length !== 1 ? 's' : ''} configured
                </Typography>
              </Alert>
              
              {/* Form Statistics */}
              <Box className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Box className="p-3 bg-white rounded-lg border border-slate-200 text-center">
                  <Typography variant="h6" className="font-bold text-blue-600">
                    {currentForm.fields.length}
                  </Typography>
                  <Typography variant="caption" className="text-slate-500">
                    Total Fields
                  </Typography>
                </Box>
                
                <Box className="p-3 bg-white rounded-lg border border-slate-200 text-center">
                  <Typography variant="h6" className="font-bold text-red-600">
                    {currentForm.fields.filter(f => f.required).length}
                  </Typography>
                  <Typography variant="caption" className="text-slate-500">
                    Required
                  </Typography>
                </Box>
                
                <Box className="p-3 bg-white rounded-lg border border-slate-200 text-center">
                  <Typography variant="h6" className="font-bold text-purple-600">
                    {currentForm.fields.filter(f => f.isDerived).length}
                  </Typography>
                  <Typography variant="caption" className="text-slate-500">
                    Derived
                  </Typography>
                </Box>
                
                <Box className="p-3 bg-white rounded-lg border border-slate-200 text-center">
                  <Typography variant="h6" className="font-bold text-green-600">
                    {currentForm.fields.filter(f => f.validation.length > 0).length}
                  </Typography>
                  <Typography variant="caption" className="text-slate-500">
                    Validated
                  </Typography>
                </Box>
              </Box>
              
              {/* Field Types */}
              <Box>
                <Typography variant="subtitle2" className="font-semibold text-slate-700 mb-2">
                  Field Types Used:
                </Typography>
                <Box className="flex flex-wrap gap-2">
                  {Array.from(new Set(currentForm.fields.map(f => f.type))).map(type => (
                    <Chip 
                      key={type}
                      label={type.toUpperCase()}
                      size="small"
                      className="bg-slate-100 text-slate-700 font-medium"
                    />
                  ))}
                </Box>
              </Box>
            </Box>
          </Fade>
        )}
      </DialogContent>
      
      <DialogActions className="p-6 pt-2 space-x-3">
        <Button 
          onClick={handleClose}
          className="px-6 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium"
          startIcon={<Close />}
        >
          Cancel
        </Button>
        <Button 
          onClick={handleSave} 
          variant="contained"
          disabled={!currentForm?.name.trim()}
          className={`
            px-8 py-2 rounded-lg font-semibold shadow-lg transition-all duration-300
            ${currentForm?.name.trim() 
              ? 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transform hover:scale-105' 
              : 'bg-slate-300'
            }
          `}
          startIcon={<Save />}
        >
          Save Form
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default SaveFormDialog;