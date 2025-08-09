import React from 'react';
import { Box, Typography, Button, Paper, Fade } from '@mui/material';
import { Build, Rocket } from '@mui/icons-material';

interface EmptyStateProps {
  onCreateNew: () => void;
}

const EmptyState: React.FC<EmptyStateProps> = ({ onCreateNew }) => {
  return (
    <Fade in timeout={800}>
      <Paper className="p-12 text-center bg-gradient-to-br from-white to-indigo-50 border-2 border-dashed border-indigo-200 rounded-3xl">
        <Box className="space-y-6">
          {/* Animated Icon */}
          <Box className="flex justify-center">
            <Box className="p-6 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full animate-bounce-subtle">
              <Build className="w-16 h-16 text-white" />
            </Box>
          </Box>
          
          {/* Title */}
          <Typography variant="h4" className="font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Ready to Build Something Amazing?
          </Typography>
          
          {/* Description */}
          <Typography variant="body1" className="text-slate-600 max-w-md mx-auto leading-relaxed">
            Create your first form with our powerful builder. Add various field types, 
            set up validation rules, and create derived fields that automatically calculate values.
          </Typography>
          
          {/* Features List */}
          <Box className="flex flex-wrap justify-center gap-3 py-4">
            {[
              '🎨 Beautiful Design',
              '⚡ Real-time Validation',
              '🧮 Derived Fields',
              '💾 Auto-save',
              '📱 Responsive'
            ].map((feature, index) => (
              <Box 
                key={index}
                className="px-3 py-1 bg-white rounded-full text-sm text-slate-600 shadow-sm border border-slate-200"
              >
                {feature}
              </Box>
            ))}
          </Box>
          
          {/* CTA Button */}
          <Button
            variant="contained"
            size="large"
            startIcon={<Rocket />}
            onClick={onCreateNew}
            className="px-8 py-4 rounded-xl font-semibold shadow-lg bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-300"
          >
            Create Your First Form
          </Button>
          
          {/* Decorative Elements */}
          <Box className="flex justify-center space-x-2 pt-4">
            <Box className="w-2 h-2 bg-indigo-400 rounded-full animate-pulse" />
            <Box className="w-2 h-2 bg-purple-400 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
            <Box className="w-2 h-2 bg-pink-400 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
          </Box>
        </Box>
      </Paper>
    </Fade>
  );
};

export default EmptyState;