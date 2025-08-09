# 🚀 FormCraft Pro - Advanced React + Redux Form Builder

A professional, production-ready dynamic form builder built with React, TypeScript, Redux Toolkit, and Material-UI. Create powerful forms with advanced validation, derived fields, and beautiful UI.

![FormCraft Pro](https://img.shields.io/badge/FormCraft-Pro-blue?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Redux](https://img.shields.io/badge/Redux-593D88?style=for-the-badge&logo=redux&logoColor=white)
![Material-UI](https://img.shields.io/badge/Material--UI-0081CB?style=for-the-badge&logo=material-ui&logoColor=white)

## ✨ Features

### 🎨 **Professional Design**
- Modern, responsive UI with Tailwind CSS + Material-UI
- Smooth animations and transitions
- Professional color schemes and typography
- Mobile-first responsive design

### 🛠️ **Advanced Form Builder**
- **7 Field Types**: Text, Number, Textarea, Select, Radio, Checkbox, Date
- **Drag & Drop**: Reorder fields with smooth animations
- **Real-time Preview**: See changes instantly
- **Field Configuration**: Comprehensive settings panel

### 🔒 **Powerful Validation**
- **Built-in Rules**: Required, min/max length, email, password
- **Custom Validation**: Create your own validation rules
- **Real-time Feedback**: Instant validation as users type
- **Error Handling**: Graceful error display and recovery

### 🧮 **Derived Fields**
- **Auto-calculation**: Fields that compute values from other fields
- **Templates**: Age from birth date, full name, sum, product
- **Custom Formulas**: JavaScript expressions for complex calculations
- **Dependency Tracking**: Automatic updates when parent fields change

### 💾 **Data Management**
- **localStorage Persistence**: No backend required
- **Form Library**: Save and manage multiple forms
- **Import/Export**: Easy form sharing and backup
- **Version Control**: Track form changes over time

### 🎯 **Developer Experience**
- **TypeScript**: Full type safety throughout
- **Redux Toolkit**: Predictable state management
- **Testing**: Comprehensive test suite with Vitest
- **Clean Architecture**: Modular, maintainable code

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/your-username/formcraft-pro.git
cd formcraft-pro

# Install dependencies
npm install

# Start development server
npm run dev
```

### Build for Production

```bash
# Build the application
npm run build

# Preview production build
npm run preview
```

## 📖 Usage Guide

### 1. **Creating a Form**

1. Navigate to **Create Form**
2. Enter a descriptive form name
3. Add fields by clicking field types in the left panel
4. Configure each field using the right panel
5. Save your form

### 2. **Field Configuration**

**Basic Settings:**
- Label and placeholder text
- Required field toggle
- Default values
- Field-specific options

**Validation Rules:**
- Required validation
- Length constraints
- Format validation (email, password)
- Custom validation functions

**Advanced Features:**
- Mark fields as derived
- Select parent fields
- Choose calculation templates
- Write custom formulas

### 3. **Form Preview**

- Test your form as end users would see it
- Real-time validation feedback
- Derived field calculations
- Form submission simulation

### 4. **Form Management**

- View all saved forms in **My Forms**
- Edit existing forms
- Duplicate forms for quick creation
- Delete unused forms

## 🏗️ Architecture

### **State Management**
```typescript
// Redux store structure
interface RootState {
  form: {
    currentForm: FormSchema | null;
    savedForms: FormSchema[];
    previewData: Record<string, any>;
    validationErrors: Record<string, ValidationError[]>;
  };
  ui: {
    selectedField: string | null;
    isConfigPanelOpen: boolean;
    isSaveDialogOpen: boolean;
    loading: boolean;
  };
}
```

### **Core Types**
```typescript
interface FormField {
  id: string;
  type: FieldType;
  label: string;
  required: boolean;
  defaultValue?: any;
  validation: ValidationRule[];
  isDerived: boolean;
  derivationConfig?: DerivationConfig;
  options?: string[];
  order: number;
}
```

### **Services**
- **LocalStorage Service**: Data persistence and management
- **Validation Service**: Field and form validation
- **Derivation Service**: Computed field calculations

## 🧪 Testing

```bash
# Run tests
npm run test

# Run tests with UI
npm run test:ui

# Run tests with coverage
npm run test:coverage
```

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── FormBuilder/     # Form building interface
│   ├── FormPreview/     # Form preview and interaction
│   ├── MyForms/         # Form management
│   ├── DynamicField/    # Field rendering components
│   ├── Layout/          # App layout and navigation
│   └── Notifications/   # Toast notifications
├── services/           # Business logic services
├── store/             # Redux store and slices
├── types/             # TypeScript type definitions
├── theme/             # Material-UI theme
└── hooks/             # Custom React hooks
```

## 🎨 Customization

### **Theming**
Customize the appearance by modifying `src/theme/theme.ts`:

```typescript
export const theme = createTheme({
  palette: {
    primary: {
      main: '#3b82f6', // Your brand color
    },
    // ... other theme options
  },
});
```

### **Field Types**
Add new field types by:

1. Adding to `FieldType` enum
2. Creating field component in `DynamicField/fields/`
3. Adding to `DynamicField` switch statement
4. Adding to `FieldTypeSelector` configuration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [React](https://reactjs.org/) - UI library
- [Redux Toolkit](https://redux-toolkit.js.org/) - State management
- [Material-UI](https://mui.com/) - Component library
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [TypeScript](https://www.typescriptlang.org/) - Type safety
- [Vite](https://vitejs.dev/) - Build tool

---

**Built with ❤️ by the FormCraft Pro team**

For questions or support, please open an issue on GitHub.