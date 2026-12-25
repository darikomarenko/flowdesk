import { useState } from 'react';
import { useParams, useNavigate } from 'react-router';
import {
  Card,
  CardContent,
  Chip,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  TextField,
  Select,
  MenuItem,
} from '@mui/material';

import { useProjectStore, projectStatuses } from '../../entities/project/model/projectStore';
import type { ProjectStatus } from '../../entities/project/model/projectStore';

interface ProjectForm {
  name: string;
  description: string;
  status: ProjectStatus;
}

export function ProjectDetailsPage() {
  const { projectId } = useParams();
  const navigate = useNavigate();

  const projects = useProjectStore((state) => state.projects);
  const updateProject = useProjectStore((state) => state.updateProject);
  const deleteProject = useProjectStore((state) => state.deleteProject);

  const project = projects.find((project) => project.id === projectId);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const [form, setForm] = useState<ProjectForm>({
    name: '',
    description: '',
    status: 'Planning',
  });

  const handleEditOpen = () => {
    if (!project) return;

    setForm({
      name: project.name,
      description: project.description,
      status: project.status,
    });

    setIsEditOpen(true);
  };

  const handleSave = () => {
    if (!project) return;

    updateProject(project.id, {
      name: form.name,
      description: form.description,
      status: form.status,
    });

    setIsEditOpen(false);
  };

  const handleDelete = () => {
    if (!project) return;

    deleteProject(project.id);
    setIsDeleteOpen(false);
    navigate('/projects');
  };

  return (
    <section>
      <Card>
        <CardContent>
          {project ? (
            <div>
              <Typography variant="h4">Project: {project.name}</Typography>

              <Typography variant="body1">{project.description}</Typography>

              <Chip label={project.status} size="small" variant="outlined" />

              <Button onClick={handleEditOpen}>Edit project</Button>

              <Button color="error" onClick={() => setIsDeleteOpen(true)}>
                Delete project
              </Button>

              {/* Edit Dialog */}
              <Dialog open={isEditOpen} onClose={() => setIsEditOpen(false)}>
                <DialogTitle>Edit project</DialogTitle>

                <DialogContent>
                  <TextField
                    fullWidth
                    margin="normal"
                    label="Project name"
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                  />

                  <TextField
                    fullWidth
                    margin="normal"
                    label="Project Description"
                    multiline
                    rows={3}
                    value={form.description}
                    onChange={(event) => setForm({ ...form, description: event.target.value })}
                  />

                  <Select
                    fullWidth
                    value={form.status}
                    onChange={(event) =>
                      setForm({
                        ...form,
                        status: event.target.value as ProjectStatus,
                      })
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
                  <Button onClick={() => setIsEditOpen(false)}>Cancel</Button>

                  <Button variant="contained" onClick={handleSave}>
                    Save changes
                  </Button>
                </DialogActions>
              </Dialog>

              {/* Delete Confirmation Dialog */}
              <Dialog open={isDeleteOpen} onClose={() => setIsDeleteOpen(false)}>
                <DialogTitle>Delete project?</DialogTitle>

                <DialogContent>
                  <DialogContentText>
                    Are you sure you want to delete "{project.name}"? This action cannot be undone.
                  </DialogContentText>
                </DialogContent>

                <DialogActions>
                  <Button onClick={() => setIsDeleteOpen(false)}>Cancel</Button>

                  <Button color="error" variant="contained" onClick={handleDelete}>
                    Delete
                  </Button>
                </DialogActions>
              </Dialog>
            </div>
          ) : (
            <Typography variant="h4">Project not found</Typography>
          )}

          <Button onClick={() => navigate('/projects')}>Back to projects</Button>
        </CardContent>
      </Card>
    </section>
  );
}
