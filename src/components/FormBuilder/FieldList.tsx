import React from 'react';
import { Card, CardContent, Typography, Box, Fade } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { ViewList, AutoAwesome } from '@mui/icons-material';
import { DndContext, closestCenter, KeyboardSensor, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, sortableKeyboardCoordinates, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { selectSortedFormFields } from '../../store/selectors';
import { reorderFields } from '../../store/formSlice';
import FieldItem from './FieldItem';

const FieldList: React.FC = () => {
  const dispatch = useDispatch();
  const fields = useSelector(selectSortedFormFields);
  
  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  const handleDragEnd = (event: any) => {
    const { active, over } = event;

    if (active.id !== over.id) {
      const oldIndex = fields.findIndex(field => field.id === active.id);
      const newIndex = fields.findIndex(field => field.id === over.id);
      
      dispatch(reorderFields({ fromIndex: oldIndex, toIndex: newIndex }));
    }
  };

  if (fields.length === 0) {
    return (
      <Card className="bg-gradient-to-br from-white to-slate-50 border-0 shadow-xl rounded-2xl">
        <CardContent className="p-8">
          <Box className="flex items-center space-x-2 mb-6">
            <Box className="p-2 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg">
              <ViewList className="text-white w-5 h-5" />
            </Box>
            <Typography variant="h6" className="font-bold text-slate-800">
              Form Fields
            </Typography>
          </Box>
          
          <Box className="flex flex-col items-center justify-center py-12 space-y-4">
            <Box className="p-4 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full">
              <AutoAwesome className="w-12 h-12 text-blue-600" />
            </Box>
            <Typography variant="h6" className="font-semibold text-slate-700">
              Ready to Build?
            </Typography>
            <Typography variant="body2" className="text-slate-500 text-center max-w-sm">
              Start by selecting a field type from the left panel. You can drag to reorder and configure each field.
            </Typography>
            <Box className="flex space-x-2 mt-4">
              <Box className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" />
              <Box className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
              <Box className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
            </Box>
          </Box>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-gradient-to-br from-white to-slate-50 border-0 shadow-xl rounded-2xl">
      <CardContent className="p-6">
        <Box className="flex items-center justify-between mb-6">
          <Box className="flex items-center space-x-2">
            <Box className="p-2 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg">
              <ViewList className="text-white w-5 h-5" />
            </Box>
            <Box>
              <Typography variant="h6" className="font-bold text-slate-800">
                Form Fields
              </Typography>
              <Typography variant="caption" className="text-slate-500">
                {fields.length} field{fields.length !== 1 ? 's' : ''} added
              </Typography>
            </Box>
          </Box>
        </Box>
        
        <DndContext 
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragEnd={handleDragEnd}
        >
          <SortableContext 
            items={fields.map(field => field.id)}
            strategy={verticalListSortingStrategy}
          >
            <Box className="space-y-3">
              {fields.map((field, index) => (
                <Fade in key={field.id} timeout={300 + index * 100}>
                  <Box>
                    <FieldItem
                      field={field}
                      index={index}
                    />
                  </Box>
                </Fade>
              ))}
            </Box>
          </SortableContext>
        </DndContext>
      </CardContent>
    </Card>
  );
};

export default FieldList;