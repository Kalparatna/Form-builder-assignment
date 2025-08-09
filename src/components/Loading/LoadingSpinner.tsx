import React from 'react';
import { Box, CircularProgress, Typography, Fade } from '@mui/material';

interface LoadingSpinnerProps {
  message?: string;
  size?: number;
}

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  message = 'Loading...', 
  size = 40 
}) => {
  return (
    <Fade in timeout={300}>
      <Box className="flex flex-col items-center justify-center py-12 space-y-4">
        <Box className="relative">
          <CircularProgress 
            size={size} 
            className="text-blue-500"
            thickness={4}
          />
          <Box className="absolute inset-0 flex items-center justify-center">
            <Box className="w-6 h-6 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full animate-pulse" />
          </Box>
        </Box>
        
        <Typography variant="body2" className="text-slate-600 font-medium">
          {message}
        </Typography>
        
        <Box className="flex space-x-1">
          <Box className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" />
          <Box className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
          <Box className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
        </Box>
      </Box>
    </Fade>
  );
};

export default LoadingSpinner;