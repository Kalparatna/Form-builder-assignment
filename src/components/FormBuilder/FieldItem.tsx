import React, { useState } from 'react';
import {
  Paper,
  Box,
  Typography,
  IconButton,
  Chip,
  Tooltip,
  Fade,
  Zoom
} from '@mui/material';
import {
  DragIndicator,
  Edit,
  Delete,
  ContentCopy,
  Functions,
  Star,
  Visibility
} from '@mui/icons-material';
import { useDispatch, useSelector } from 'react-redux';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { deleteField, duplicateField } from '../../store/formSlice';
import { setSelectedField } from '../../store/uiSlice';
import { selectSelectedField } from '../../store/selectors';
import { FormField } from '../../types';
import { useNotification } from '../Notifications/NotificationProvider';

interface FieldItemProps {
  field: FormField;
  index: number;
}

const FieldItem: React.FC<FieldItemProps> = ({ field, index }) => {
  const dispatch = useDispatch();
  const selectedField = useSelector(selectSelectedField);
  const isSelected = selectedField === field.id;
  const [isHovered, setIsHovered] = useState(false);
  const { showNotification } = useNotification();
  
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: field.id });

  const handleEdit = () => {
    dispatch(setSelectedField(field.id));
  };

  const handleDelete = () => {
    dispatch(deleteField(field.id));
    showNotification(`Field "${field.label}" deleted`, 'info', 2000);
  };

  const handleDuplicate = () => {
    dispatch(duplicateField(field.id));
    showNotification(`Field "${field.label}" duplicated`, 'success', 2000);
  };

  const getFieldTypeColor = (type: string) => {
    const colors = {
      text: 'from-blue-500 to-blue-600',
      number: 'from-green-500 to-green-600',
      textarea: 'from-purple-500 to-purple-600',
      select: 'from-orange-500 to-orange-600',
      radio: 'from-pink-500 to-pink-600',
      checkbox: 'from-indigo-500 to-indigo-600',
      date: 'from-teal-500 to-teal-600',
    };
    return colors[type as keyof typeof colors] || 'from-gray-500 to-gray-600';
  };

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <Paper
      ref={setNodeRef}
      style={style}
      className={`
        relative p-4 cursor-pointer transition-all duration-300 rounded-xl
        ${isSelected 
          ? 'ring-2 ring-blue-500 shadow-lg bg-gradient-to-r from-blue-50 to-purple-50' 
          : 'hover:shadow-md bg-white'
        }
        ${isHovered ? 'transform scale-[1.02]' : ''}
        ${isDragging ? 'shadow-2xl z-50' : ''}
      `}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleEdit}
    >
      <Box className="flex items-center space-x-3">
        {/* Drag Handle */}
        <Box className="flex items-center">
          <IconButton 
            size="small" 
            className="cursor-grab hover:bg-slate-100 transition-colors"
            {...attributes}
            {...listeners}
          >
            <DragIndicator className="text-slate-400" />
          </IconButton>
        </Box>

        {/* Field Type Indicator */}
        <Box className={`p-2 rounded-lg bg-gradient-to-r ${getFieldTypeColor(field.type)}`}>
          <Typography variant="caption" className="text-white font-bold text-xs">
            {field.type.charAt(0).toUpperCase()}
          </Typography>
        </Box>

        {/* Field Info */}
        <Box className="flex-grow space-y-1">
          <Box className="flex items-center space-x-2">
            <Typography variant="subtitle2" className="font-semibold text-slate-800">
              {field.label}
            </Typography>
            
            {field.required && (
              <Chip 
                label="Required" 
                size="small" 
                className="bg-red-100 text-red-700 font-medium"
                icon={<Star className="w-3 h-3" />}
              />
            )}
            
            {field.isDerived && (
              <Chip 
                label="Derived" 
                size="small" 
                className="bg-purple-100 text-purple-700 font-medium"
                icon={<Functions className="w-3 h-3" />}
              />
            )}
          </Box>
          
          <Box className="flex items-center space-x-2">
            <Typography variant="caption" className="text-slate-500 font-medium">
              {field.type.toUpperCase()}
            </Typography>
            <Box className="w-1 h-1 bg-slate-300 rounded-full" />
            <Typography variant="caption" className="text-slate-500">
              Position #{index + 1}
            </Typography>
          </Box>
        </Box>

        {/* Action Buttons */}
        <Fade in={isHovered || isSelected}>
          <Box className="flex items-center space-x-1">
            <Tooltip title="Edit Field" arrow>
              <IconButton 
                size="small" 
                className="hover:bg-blue-100 text-blue-600 transition-colors"
                onClick={handleEdit}
              >
                <Edit className="w-4 h-4" />
              </IconButton>
            </Tooltip>
            
            <Tooltip title="Preview Field" arrow>
              <IconButton 
                size="small" 
                className="hover:bg-green-100 text-green-600 transition-colors"
              >
                <Visibility className="w-4 h-4" />
              </IconButton>
            </Tooltip>
            
            <Tooltip title="Duplicate Field" arrow>
              <IconButton 
                size="small" 
                className="hover:bg-purple-100 text-purple-600 transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDuplicate();
                }}
              >
                <ContentCopy className="w-4 h-4" />
              </IconButton>
            </Tooltip>
            
            <Tooltip title="Delete Field" arrow>
              <IconButton 
                size="small" 
                className="hover:bg-red-100 text-red-600 transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete();
                }}
              >
                <Delete className="w-4 h-4" />
              </IconButton>
            </Tooltip>
          </Box>
        </Fade>
      </Box>

      {/* Selection Indicator */}
      {isSelected && (
        <Box className="absolute top-2 right-2">
          <Zoom in>
            <Box className="w-3 h-3 bg-blue-500 rounded-full animate-pulse" />
          </Zoom>
        </Box>
      )}
    </Paper>
  );
};

export default FieldItem;