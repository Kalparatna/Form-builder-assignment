import React from 'react';
import { Card, CardContent, Typography, Box, Tabs, Tab } from '@mui/material';
import { useSelector } from 'react-redux';
import { Settings, Security, Functions, Tune } from '@mui/icons-material';
import { selectSelectedFieldData, selectIsConfigPanelOpen } from '../../store/selectors';
import BasicConfig from './config/BasicConfig';
import ValidationConfig from './config/ValidationConfig';
import DerivationConfig from './config/DerivationConfig';

const FieldConfigPanel: React.FC = () => {
  const selectedField = useSelector(selectSelectedFieldData);
  const isOpen = useSelector(selectIsConfigPanelOpen);
  const [tabValue, setTabValue] = React.useState(0);

  const handleTabChange = (_event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  if (!isOpen || !selectedField) {
    return (
      <Card className="bg-gradient-to-br from-white to-slate-50 border-0 shadow-xl rounded-2xl">
        <CardContent className="p-8">
          <Box className="flex items-center space-x-2 mb-6">
            <Box className="p-2 bg-gradient-to-r from-green-500 to-teal-600 rounded-lg">
              <Settings className="text-white w-5 h-5" />
            </Box>
            <Typography variant="h6" className="font-bold text-slate-800">
              Field Configuration
            </Typography>
          </Box>
          
          <Box className="flex flex-col items-center justify-center py-12 space-y-4">
            <Box className="p-4 bg-gradient-to-r from-slate-100 to-slate-200 rounded-full">
              <Tune className="w-12 h-12 text-slate-500" />
            </Box>
            <Typography variant="h6" className="font-semibold text-slate-700">
              No Field Selected
            </Typography>
            <Typography variant="body2" className="text-slate-500 text-center max-w-sm">
              Click on any field from the form builder to configure its properties, validation rules, and advanced settings.
            </Typography>
          </Box>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-to-br from-white to-slate-50 border-0 shadow-xl rounded-2xl">
      <CardContent className="p-6">
        <Box className="flex items-center space-x-2 mb-6">
          <Box className="p-2 bg-gradient-to-r from-green-500 to-teal-600 rounded-lg">
            <Settings className="text-white w-5 h-5" />
          </Box>
          <Box>
            <Typography variant="h6" className="font-bold text-slate-800">
              Configure Field
            </Typography>
            <Typography variant="caption" className="text-slate-500">
              {selectedField.label}
            </Typography>
          </Box>
        </Box>
        
        <Tabs 
          value={tabValue} 
          onChange={handleTabChange}
          className="mb-6"
          sx={{
            '& .MuiTab-root': {
              textTransform: 'none',
              fontWeight: 500,
              minHeight: 48,
            },
            '& .MuiTabs-indicator': {
              height: 3,
              borderRadius: '3px 3px 0 0',
            },
          }}
        >
          <Tab 
            icon={<Tune className="w-4 h-4" />} 
            label="Basic" 
            iconPosition="start"
            className="text-slate-600"
          />
          <Tab 
            icon={<Security className="w-4 h-4" />} 
            label="Validation" 
            iconPosition="start"
            className="text-slate-600"
          />
          <Tab 
            icon={<Functions className="w-4 h-4" />} 
            label="Advanced" 
            iconPosition="start"
            className="text-slate-600"
          />
        </Tabs>
        
        <Box className="space-y-6">
          {tabValue === 0 && <BasicConfig field={selectedField} />}
          {tabValue === 1 && <ValidationConfig field={selectedField} />}
          {tabValue === 2 && <DerivationConfig field={selectedField} />}
        </Box>
      </CardContent>
    </Card>
  );
};

export default FieldConfigPanel;