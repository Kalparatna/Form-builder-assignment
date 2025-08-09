import React, { useEffect } from 'react';
import { Box, Typography, Grid, Button, Fade } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { Add, List } from '@mui/icons-material';
import { loadSavedForms, createNewForm } from '../../store/formSlice';
import { selectSavedForms } from '../../store/selectors';
import FormCard from './FormCard';
import EmptyState from './EmptyState';

const MyForms: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const savedForms = useSelector(selectSavedForms);

  useEffect(() => {
    dispatch(loadSavedForms());
  }, [dispatch]);

  const handleCreateNew = () => {
    dispatch(createNewForm());
    navigate('/create');
  };

  return (
    <Fade in timeout={600}>
      <Box className="space-y-8">
        {/* Header Section */}
        <Box className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <Box className="space-y-2">
            <Typography variant="h3" className="font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
              My Forms Collection
            </Typography>
            <Typography variant="body1" className="text-slate-600 flex items-center space-x-2">
              <List className="w-4 h-4" />
              <span>{savedForms.length} form{savedForms.length !== 1 ? 's' : ''} in your library</span>
            </Typography>
          </Box>
          
          <Button
            variant="contained"
            size="large"
            startIcon={<Add />}
            onClick={handleCreateNew}
            className="px-6 py-3 rounded-xl font-semibold shadow-lg bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300"
          >
            Create New Form
          </Button>
        </Box>

        {/* Forms Grid */}
        {savedForms.length === 0 ? (
          <EmptyState onCreateNew={handleCreateNew} />
        ) : (
          <Grid container spacing={4}>
            {savedForms.map((form, index) => (
              <Grid item xs={12} sm={6} lg={4} key={form.id}>
                <Fade in timeout={300 + index * 100}>
                  <Box>
                    <FormCard form={form} />
                  </Box>
                </Fade>
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </Fade>
  );
};

export default MyForms;