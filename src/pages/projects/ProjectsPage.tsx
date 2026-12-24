import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useProjectStore } from '../../entities/project/model/projectStore';
import {
  Card,
  CardContent,
  Chip,
  Typography,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
} from '@mui/material';
import { IconTrash } from '@tabler/icons-react';

import styles from './ProjectPage.module.scss';

export function ProjectsPage() {
  const navigate = useNavigate();
  const projects = useProjectStore((state) => state.projects);
  const deleteProject = useProjectStore((state) => state.deleteProject);
  const [projectToDelete, setProjectToDelete] = useState<string | null>(null);

  const handleDelete = () => {
    if (!projectToDelete) return;

    deleteProject(projectToDelete);
    setProjectToDelete(null);
  };
  return (
    <section className={styles.page}>
      {projects.map((project) => (
        <Card
          key={project.id}
          className={styles.card}
          onClick={() => navigate(`/projects/${project.id}`)}
          sx={{ cursor: 'pointer' }}
        >
          <CardContent>
            <Typography variant="h6">{project.name}</Typography>
            <Typography variant="body2">{project.description}</Typography>
            <Chip label={project.status} size="small" variant="outlined" />
          </CardContent>
          <IconButton
            aria-label={`Delete ${project.name}`}
            onClick={(event) => {
              event.stopPropagation();
              setProjectToDelete(project.id);
            }}
          >
            <IconTrash size={18} />
          </IconButton>
        </Card>
      ))}
      <Dialog open={projectToDelete !== null} onClose={() => setProjectToDelete(null)}>
        <DialogTitle>Delete project?</DialogTitle>

        <DialogContent>
          <DialogContentText>
            Are you sure you want to delete this project? This action cannot be undone.
          </DialogContentText>
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setProjectToDelete(null)}>Cancel</Button>

          <Button color="error" variant="contained" onClick={handleDelete}>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </section>
  );
}
