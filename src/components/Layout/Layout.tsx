import React from 'react';
import { Box, AppBar, Toolbar, Typography, Button, Container, Avatar, Chip } from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { Build, Preview, List, AutoAwesome } from '@mui/icons-material';
import { createNewForm } from '../../store/formSlice';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const handleNavigation = (path: string) => {
    if (path === '/create') {
      dispatch(createNewForm());
    }
    navigate(path);
  };

  const navigationItems = [
    { path: '/create', label: 'Create Form', icon: <Build />, color: 'primary' },
    { path: '/preview', label: 'Preview', icon: <Preview />, color: 'secondary' },
    { path: '/myforms', label: 'My Forms', icon: <List />, color: 'success' },
  ];

  return (
    <Box className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <AppBar position="static" elevation={0} className="backdrop-blur-sm bg-white/95">
        <Toolbar className="px-6">
          <Box className="flex items-center space-x-3 flex-grow">
            <Avatar className="bg-gradient-to-r from-blue-500 to-purple-600">
              <AutoAwesome />
            </Avatar>
            <Box>
              <Typography variant="h6" className="font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                FormCraft Pro
              </Typography>
              <Typography variant="caption" className="text-slate-500">
                Advanced Form Builder
              </Typography>
            </Box>
          </Box>
          
          <Box className="flex items-center space-x-2">
            {navigationItems.map((item) => (
              <Button
                key={item.path}
                startIcon={item.icon}
                onClick={() => handleNavigation(item.path)}
                className={`
                  px-4 py-2 rounded-lg font-medium transition-all duration-200
                  ${location.pathname === item.path 
                    ? 'bg-blue-100 text-blue-700 shadow-sm' 
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }
                `}
                sx={{
                  textTransform: 'none',
                  minWidth: 'auto',
                }}
              >
                {item.label}
              </Button>
            ))}
            
            <Chip 
              label="Beta" 
              size="small" 
              className="ml-4 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium"
            />
          </Box>
        </Toolbar>
      </AppBar>
      
      <Container maxWidth="xl" className="py-8 animate-fade-in">
        <Box className="min-h-[calc(100vh-120px)]">
          {children}
        </Box>
      </Container>
    </Box>
  );
};

export default Layout;