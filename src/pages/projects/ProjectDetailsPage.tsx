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
  DialogActions,
  TextField,
  Select,
  MenuItem,
} from '@mui/material';
import { useProjectStore, projectStatuses } from '../../entities/project/model/projectStore';
import type { ProjectStatus } from '../../entities/project/model/projectStore';
import { useState } from 'react';

interface ProjectForm {
  name: string;
  description: string;
  status: ProjectStatus;
}

export function ProjectDetailsPage() {
  const { projectId } = useParams();
  const projects = useProjectStore((state) => state.projects);
  const project = projects.find((project) => project.id === projectId);
  const navigate = useNavigate();
  const [isEditOpen, setIsEditOpen] = useState(false);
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
  const updateProject = useProjectStore((state) => state.updateProject);
  const handleSave = () => {
    if (!project) return;

    updateProject(project.id, {
      name: form.name,
      description: form.description,
      status: form.status,
    });

    setIsEditOpen(false);
  };
  return (
    <section>
      <Card>
        <CardContent>
          {project ? (
            <div>
              <Typography variant="h4">Project:{project.name}</Typography>
              <Typography variant="body1">{project.description}</Typography>
              <Chip label={project.status} size="small" variant="outlined"></Chip>
              <Button onClick={() => setIsEditOpen(true)}>Edit project</Button>
              <Dialog open={isEditOpen} onClose={() => setIsEditOpen(false)}>
                <DialogTitle>Edit project</DialogTitle>
                <DialogContent>
                  <TextField
                    label="Project name"
                    value={form.name}
                    onChange={(event) => setForm({ ...form, name: event.target.value })}
                  />
                  <TextField
                    label="Project Description"
                    value={form.description}
                    onChange={(event) => setForm({ ...form, description: event.target.value })}
                  />
                  <Select
                    value={form.status}
                    onChange={(event) =>
                      setForm({ ...form, status: event.target.value as ProjectStatus })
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
                  <Button onClick={handleEditOpen}>Edit project</Button>
                  <Button variant="contained" onClick={handleSave}>
                    Save changes
                  </Button>
                </DialogActions>
              </Dialog>
            </div>
          ) : (
            <div>
              <Typography variant="h4">Project not found</Typography>
            </div>
          )}
          <Button onClick={() => navigate('/projects')}>Back to projects</Button>
        </CardContent>
      </Card>
    </section>
  );
}
