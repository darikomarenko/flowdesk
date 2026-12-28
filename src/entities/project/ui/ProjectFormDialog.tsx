import { useState } from 'react';

import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Select,
  MenuItem,
} from '@mui/material';

import { projectStatuses } from '../model/projectStore';
import type { Project } from '../model/projectStore';

type ProjectFormValues = Omit<Project, 'id'>;

interface ProjectFormDialogProps {
  open: boolean;
  title: string;
  initialValues: ProjectFormValues;
  submitLabel: string;
  onClose: () => void;
  onSubmit: (values: ProjectFormValues) => void;
}

export function ProjectFormDialog({
  open,
  title,
  initialValues,
  submitLabel,
  onClose,
  onSubmit,
}: ProjectFormDialogProps) {
  const [form, setForm] = useState<ProjectFormValues>(initialValues);

  const handleSubmit = () => {
    const trimmedName = form.name.trim();

    if (!trimmedName) return;

    onSubmit({
      ...form,
      name: trimmedName,
    });
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>{title}</DialogTitle>

      <DialogContent>
        <TextField
          fullWidth
          margin="normal"
          label="Project name"
          value={form.name}
          error={!form.name.trim()}
          helperText={!form.name.trim() ? 'Project name is required' : ''}
          onChange={(event) => setForm((prev) => ({ ...prev, name: event.target.value }))}
        />

        <TextField
          fullWidth
          margin="normal"
          label="Project description"
          multiline
          rows={3}
          value={form.description}
          onChange={(event) => setForm((prev) => ({ ...prev, description: event.target.value }))}
        />

        <Select
          fullWidth
          value={form.status}
          onChange={(event) =>
            setForm((prev) => ({
              ...prev,
              status: event.target.value as Project['status'],
            }))
          }
        >
          {projectStatuses.map((status) => (
            <MenuItem key={status} value={status}>
              {status}
            </MenuItem>
          ))}
        </Select>
      </DialogContent>

      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSubmit} disabled={!form.name.trim()}>
          {submitLabel}
        </Button>
      </DialogActions>
    </Dialog>
  );
}
