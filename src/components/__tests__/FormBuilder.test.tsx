import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { Provider } from 'react-redux';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from '@mui/material/styles';
import { configureStore } from '@reduxjs/toolkit';
import formReducer from '../../store/formSlice';
import uiReducer from '../../store/uiSlice';
import { theme } from '../../theme/theme';
import FormBuilder from '../FormBuilder/FormBuilder';
import { NotificationProvider } from '../Notifications/NotificationProvider';

const createTestStore = () => {
  return configureStore({
    reducer: {
      form: formReducer,
      ui: uiReducer,
    },
  });
};

const renderWithProviders = (component: React.ReactElement) => {
  const store = createTestStore();
  
  return render(
    <Provider store={store}>
      <ThemeProvider theme={theme}>
        <NotificationProvider>
          <BrowserRouter>
            {component}
          </BrowserRouter>
        </NotificationProvider>
      </ThemeProvider>
    </Provider>
  );
};

describe('FormBuilder', () => {
  it('should render form builder interface', () => {
    renderWithProviders(<FormBuilder />);
    
    expect(screen.getByText('Form Builder Studio')).toBeInTheDocument();
    expect(screen.getByText('Field Types')).toBeInTheDocument();
    expect(screen.getByPlaceholderText(/Enter a descriptive name/)).toBeInTheDocument();
  });

  it('should add a field when field type is clicked', () => {
    renderWithProviders(<FormBuilder />);
    
    const textInputButton = screen.getByText('Text Input');
    fireEvent.click(textInputButton);
    
    expect(screen.getByText('New Text Input')).toBeInTheDocument();
  });

  it('should enable save button when form has name and fields', () => {
    renderWithProviders(<FormBuilder />);
    
    // Add form name
    const nameInput = screen.getByPlaceholderText(/Enter a descriptive name/);
    fireEvent.change(nameInput, { target: { value: 'Test Form' } });
    
    // Add a field
    const textInputButton = screen.getByText('Text Input');
    fireEvent.click(textInputButton);
    
    // Save button should be enabled
    const saveButton = screen.getByText('Save Form');
    expect(saveButton).not.toBeDisabled();
  });
});