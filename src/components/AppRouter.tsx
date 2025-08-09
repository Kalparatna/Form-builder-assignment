import React, { Suspense, useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Box, CircularProgress } from '@mui/material';
import Layout from './Layout/Layout';
import ErrorBoundary from './ErrorBoundary/ErrorBoundary';
import { loadSavedForms } from '../store/formSlice';

// Lazy load components for code splitting
const FormBuilder = React.lazy(() => import('./FormBuilder/FormBuilder'));
const FormPreview = React.lazy(() => import('./FormPreview/FormPreview'));
const MyForms = React.lazy(() => import('./MyForms/MyForms'));

const LoadingSpinner: React.FC = () => (
  <Box
    sx={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '50vh',
    }}
  >
    <CircularProgress />
  </Box>
);

const AppRouter: React.FC = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    // Load saved forms on app initialization
    dispatch(loadSavedForms());
  }, [dispatch]);

  return (
    <ErrorBoundary>
      <Layout>
        <Suspense fallback={<LoadingSpinner />}>
          <Routes>
            <Route path="/" element={<Navigate to="/create" replace />} />
            <Route path="/create" element={<FormBuilder />} />
            <Route path="/preview" element={<FormPreview />} />
            <Route path="/preview/:formId" element={<FormPreview />} />
            <Route path="/myforms" element={<MyForms />} />
            <Route path="*" element={<Navigate to="/create" replace />} />
          </Routes>
        </Suspense>
      </Layout>
    </ErrorBoundary>
  );
};

export default AppRouter;