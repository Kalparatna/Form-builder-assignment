import React, { useEffect } from 'react';
import { Box, Grid, Typography, Button, TextField, Paper, Fade, Zoom } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { Save, Rocket, TrendingUp, Add } from '@mui/icons-material';
import { createNewForm, updateFormName } from '../../store/formSlice';
import { openSaveDialog } from '../../store/uiSlice';
import { selectCurrentForm, selectCanSaveForm } from '../../store/selectors';
import { useNotification } from '../Notifications/NotificationProvider';
import FieldTypeSelector from './FieldTypeSelector';
import FieldList from './FieldList';
import FieldConfigPanel from './FieldConfigPanel';
import SaveFormDialog from './SaveFormDialog';

const FormBuilder: React.FC = () => {
  const dispatch = useDispatch();
  const currentForm = useSelector(selectCurrentForm);
  const canSave = useSelector(selectCanSaveForm);
  const { showNotification } = useNotification();

  useEffect(() => {
    // Always ensure we have a form for building
    if (!currentForm) {
      dispatch(createNewForm());
    }
  }, [dispatch, currentForm]);

  const handleSaveForm = () => {
    dispatch(openSaveDialog());
  };

  return (
    <Fade in timeout={600}>
      <Box className="space-y-8">
        {/* Header Section */}
        <Box className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <Box className="space-y-2">
            <Typography variant="h3" className="font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Form Builder Studio
            </Typography>
            <Typography variant="body1" className="text-slate-600 flex items-center space-x-2">
              <TrendingUp className="w-4 h-4" />
              <span>Create powerful, dynamic forms with advanced validation</span>
            </Typography>
          </Box>
          
          <Box className="flex items-center space-x-3">
            <Button
              variant="outlined"
              size="large"
              startIcon={<Add />}
              onClick={() => {
                dispatch(createNewForm());
                showNotification('New form created! Start building your form.', 'success');
              }}
              className="px-4 py-2 rounded-xl font-medium border-2 border-slate-300 text-slate-700 hover:border-blue-500 hover:text-blue-600 transition-all duration-300"
            >
              New Form
            </Button>
            
            <Zoom in timeout={800}>
              <Button
                variant="contained"
                size="large"
                startIcon={<Save />}
                onClick={handleSaveForm}
                disabled={!canSave}
                className={`
                  px-6 py-3 rounded-xl font-semibold shadow-lg transition-all duration-300
                  ${canSave 
                    ? 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transform hover:scale-105' 
                    : 'bg-slate-300'
                  }
                `}
              >
                <Rocket className="w-4 h-4 mr-2" />
                Save Form
              </Button>
            </Zoom>
          </Box>
        </Box>

        {/* Form Name Input */}
        <Paper className="p-6 bg-gradient-to-r from-white to-blue-50 border border-blue-100 shadow-lg rounded-2xl">
          <TextField
            fullWidth
            label="Form Name"
            placeholder="Enter a descriptive name for your form..."
            value={currentForm?.name || ''}
            onChange={(e) => dispatch(updateFormName(e.target.value))}
            variant="outlined"
            className="mb-2"
            helperText={
              !currentForm?.name?.trim() 
                ? "📝 Form name is required to save" 
                : currentForm.fields.length === 0 
                  ? "➕ Add at least one field to save the form"
                  : "✅ Form is ready to save"
            }
            error={!canSave && (!!currentForm?.name?.trim() || currentForm?.fields.length === 0)}
            sx={{
              '& .MuiOutlinedInput-root': {
                backgroundColor: 'white',
                '&:hover': {
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#3b82f6',
                  },
                },
              },
            }}
          />
        </Paper>

        {/* Main Content Grid */}
        <Grid container spacing={4}>
          <Grid item xs={12} lg={3}>
            <Box className="space-y-4">
              <FieldTypeSelector />
            </Box>
          </Grid>
          
          <Grid item xs={12} lg={6}>
            <Box className="space-y-4">
              <FieldList />
            </Box>
          </Grid>
          
          <Grid item xs={12} lg={3}>
            <Box className="space-y-4">
              <FieldConfigPanel />
            </Box>
          </Grid>
        </Grid>

        <SaveFormDialog />
      </Box>
    </Fade>
  );
};

export default FormBuilder;