import React, { useState } from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Typography,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Chip,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import {
  Preview,
  Edit,
  Delete,
  MoreVert,
  ContentCopy,
  Functions
} from '@mui/icons-material';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { deleteSavedForm, loadForm } from '../../store/formSlice';
import { FormSchema } from '../../types';

interface FormCardProps {
  form: FormSchema;
}

const FormCard: React.FC<FormCardProps> = ({ form }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handlePreview = () => {
    navigate(`/preview/${form.id}`);
  };

  const handleEdit = () => {
    dispatch(loadForm(form));
    navigate('/create');
    handleMenuClose();
  };

  const handleDuplicate = () => {
    const duplicatedForm = {
      ...form,
      id: `form-${Date.now()}`,
      name: `${form.name} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    dispatch(loadForm(duplicatedForm));
    navigate('/create');
    handleMenuClose();
  };

  const handleDeleteClick = () => {
    setDeleteDialogOpen(true);
    handleMenuClose();
  };

  const handleDeleteConfirm = () => {
    dispatch(deleteSavedForm(form.id));
    setDeleteDialogOpen(false);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const derivedFieldsCount = form.fields.filter(f => f.isDerived).length;
  const requiredFieldsCount = form.fields.filter(f => f.required).length;

  return (
    <>
      <Card
        sx={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          cursor: 'pointer',
          transition: 'all 0.2s',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: 4
          }
        }}
        onClick={handlePreview}
      >
        <CardContent sx={{ flexGrow: 1 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 2 }}>
            <Typography variant="h6" component="h2" noWrap sx={{ flexGrow: 1, mr: 1 }}>
              {form.name}
            </Typography>
            <IconButton
              size="small"
              onClick={handleMenuOpen}
              sx={{ ml: 1 }}
            >
              <MoreVert />
            </IconButton>
          </Box>

          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
            <Chip
              label={`${form.fields.length} field${form.fields.length !== 1 ? 's' : ''}`}
              size="small"
              variant="outlined"
            />
            {requiredFieldsCount > 0 && (
              <Chip
                label={`${requiredFieldsCount} required`}
                size="small"
                color="error"
                variant="outlined"
              />
            )}
            {derivedFieldsCount > 0 && (
              <Chip
                label={`${derivedFieldsCount} derived`}
                size="small"
                color="secondary"
                variant="outlined"
                icon={<Functions />}
              />
            )}
          </Box>

          <Typography variant="body2" color="text.secondary" gutterBottom>
            Created: {formatDate(form.createdAt)}
          </Typography>
          
          {form.updatedAt !== form.createdAt && (
            <Typography variant="body2" color="text.secondary">
              Updated: {formatDate(form.updatedAt)}
            </Typography>
          )}
        </CardContent>

        <CardActions>
          <Button
            size="small"
            startIcon={<Preview />}
            onClick={(e) => {
              e.stopPropagation();
              handlePreview();
            }}
          >
            Preview
          </Button>
          <Button
            size="small"
            startIcon={<Edit />}
            onClick={(e) => {
              e.stopPropagation();
              handleEdit();
            }}
          >
            Edit
          </Button>
        </CardActions>
      </Card>

      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleMenuClose}
      >
        <MenuItem onClick={handleEdit}>
          <Edit sx={{ mr: 1 }} />
          Edit Form
        </MenuItem>
        <MenuItem onClick={handleDuplicate}>
          <ContentCopy sx={{ mr: 1 }} />
          Duplicate
        </MenuItem>
        <MenuItem onClick={handleDeleteClick} sx={{ color: 'error.main' }}>
          <Delete sx={{ mr: 1 }} />
          Delete
        </MenuItem>
      </Menu>

      <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
        <DialogTitle>Delete Form</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete "{form.name}"? This action cannot be undone.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default FormCard;