import React from 'react';
import { 
  Card, 
  CardContent, 
  Typography, 
  Box,
  Chip
} from '@mui/material';
import { useDispatch } from 'react-redux';
import {
  TextFields,
  Numbers,
  Subject,
  ArrowDropDown,
  RadioButtonChecked,
  CheckBox,
  DateRange,
  Add
} from '@mui/icons-material';
import { addField } from '../../store/formSlice';
import { FieldType } from '../../types';
import { useNotification } from '../Notifications/NotificationProvider';

const fieldTypes = [
  {
    type: FieldType.TEXT,
    label: 'Text Input',
    icon: <TextFields />,
    description: 'Single line text input',
    color: 'from-blue-500 to-blue-600',
    popular: true
  },
  {
    type: FieldType.NUMBER,
    label: 'Number Input',
    icon: <Numbers />,
    description: 'Numeric input field',
    color: 'from-green-500 to-green-600',
    popular: false
  },
  {
    type: FieldType.TEXTAREA,
    label: 'Text Area',
    icon: <Subject />,
    description: 'Multi-line text input',
    color: 'from-purple-500 to-purple-600',
    popular: true
  },
  {
    type: FieldType.SELECT,
    label: 'Select Dropdown',
    icon: <ArrowDropDown />,
    description: 'Dropdown selection',
    color: 'from-orange-500 to-orange-600',
    popular: true
  },
  {
    type: FieldType.RADIO,
    label: 'Radio Buttons',
    icon: <RadioButtonChecked />,
    description: 'Single choice from options',
    color: 'from-pink-500 to-pink-600',
    popular: false
  },
  {
    type: FieldType.CHECKBOX,
    label: 'Checkbox',
    icon: <CheckBox />,
    description: 'Boolean true/false input',
    color: 'from-indigo-500 to-indigo-600',
    popular: false
  },
  {
    type: FieldType.DATE,
    label: 'Date Picker',
    icon: <DateRange />,
    description: 'Date selection input',
    color: 'from-teal-500 to-teal-600',
    popular: false
  }
];

const FieldTypeSelector: React.FC = () => {
  const dispatch = useDispatch();
  const { showNotification } = useNotification();

  const handleAddField = (type: FieldType) => {
    const fieldData = {
      type,
      label: `New ${fieldTypes.find(ft => ft.type === type)?.label || 'Field'}`,
      required: false,
      defaultValue: type === FieldType.CHECKBOX ? false : '',
      validation: [],
      isDerived: false,
      options: [FieldType.SELECT, FieldType.RADIO].includes(type) ? ['Option 1', 'Option 2'] : undefined
    };

    dispatch(addField(fieldData));
    const fieldTypeInfo = fieldTypes.find(ft => ft.type === type);
    showNotification(`${fieldTypeInfo?.label || 'Field'} added successfully!`, 'success', 2000);
  };

  return (
    <Card className="bg-gradient-to-br from-white to-slate-50 border-0 shadow-xl rounded-2xl overflow-hidden">
      <CardContent className="p-6">
        <Box className="flex items-center space-x-2 mb-6">
          <Box className="p-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
            <Add className="text-white w-5 h-5" />
          </Box>
          <Box>
            <Typography variant="h6" className="font-bold text-slate-800">
              Field Types
            </Typography>
            <Typography variant="caption" className="text-slate-500">
              Drag or click to add
            </Typography>
          </Box>
        </Box>
        
        <Box className="space-y-2">
          {fieldTypes.map((fieldType) => (
            <Box
              key={fieldType.type}
              onClick={() => handleAddField(fieldType.type)}
              className={`
                group relative p-4 rounded-xl cursor-pointer transition-all duration-300
                hover:shadow-lg hover:scale-105 transform
                bg-gradient-to-r ${fieldType.color} hover:shadow-xl
                border border-white/20 backdrop-blur-sm
              `}
            >
              <Box className="flex items-center space-x-3">
                <Box className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                  <Box className="text-white">
                    {fieldType.icon}
                  </Box>
                </Box>
                <Box className="flex-grow">
                  <Box className="flex items-center space-x-2">
                    <Typography variant="subtitle2" className="font-semibold text-white">
                      {fieldType.label}
                    </Typography>
                    {fieldType.popular && (
                      <Chip 
                        label="Popular" 
                        size="small" 
                        className="bg-white/20 text-white text-xs font-medium"
                      />
                    )}
                  </Box>
                  <Typography variant="caption" className="text-white/80">
                    {fieldType.description}
                  </Typography>
                </Box>
              </Box>
              
              {/* Hover effect */}
              <Box className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl" />
            </Box>
          ))}
        </Box>
      </CardContent>
    </Card>
  );
};

export default FieldTypeSelector;