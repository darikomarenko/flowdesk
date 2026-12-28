import {
  Chip,
  Typography,
  Button,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
} from '@mui/material';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router';

import { ProjectFormDialog } from '../../entities/project/ui/ProjectFormDialog';
import { useProjectStore, type Project } from '../../entities/project/model/projectStore';

import styles from './ProjectDetailsPage.module.scss';

export function ProjectDetailsPage() {
  const navigate = useNavigate();
  const { projectId } = useParams();

  const projects = useProjectStore((state) => state.projects);
  const updateProject = useProjectStore((state) => state.updateProject);
  const deleteProject = useProjectStore((state) => state.deleteProject);

  const project = projects.find((project) => project.id === projectId);

  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);

  const handleEditOpen = () => {
    setIsEditOpen(true);
  };

  const handleDeleteOpen = () => {
    setIsDeleteOpen(true);
  };

  const handleSave = (values: Omit<Project, 'id'>) => {
    if (!project) return;

    updateProject(project.id, values);
    setIsEditOpen(false);
  };

  const handleDelete = () => {
    if (!project) return;

    deleteProject(project.id);
    setIsDeleteOpen(false);
    navigate('/projects');
  };

  return (
    <section className={styles.page}>
      <Button className={styles.backButton} onClick={() => navigate('/projects')}>
        Projects
      </Button>

      {project ? (
        <>
          <div className={styles.header}>
            <div className={styles.heading}>
              <Typography variant="h4" component="h1" className={styles.title}>
                {project.name}
              </Typography>

              <Chip
                label={project.status}
                size="small"
                variant="outlined"
                className={styles.status}
              />
            </div>

            <div className={styles.actions}>
              <Button variant="outlined" onClick={handleEditOpen}>
                Edit project
              </Button>

              <Button variant="outlined" color="error" onClick={handleDeleteOpen}>
                Delete
              </Button>
            </div>
          </div>

          <ProjectFormDialog
            key={project.id}
            open={isEditOpen}
            title="Edit project"
            initialValues={{
              name: project.name,
              description: project.description,
              status: project.status,
            }}
            submitLabel="Save changes"
            onClose={() => setIsEditOpen(false)}
            onSubmit={handleSave}
          />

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

          <Divider className={styles.divider} />

          <section className={styles.section}>
            <Typography variant="h6" component="h2" className={styles.sectionTitle}>
              Description
            </Typography>

            <Typography variant="body1" className={styles.description}>
              {project.description || 'No description provided.'}
            </Typography>
          </section>

          <Divider className={styles.divider} />

          <section className={styles.section}>
            <Typography variant="h6" component="h2" className={styles.sectionTitle}>
              Details
            </Typography>

            <div className={styles.details}>
              <div className={styles.detailItem}>
                <Typography variant="body2" className={styles.detailLabel}>
                  Status
                </Typography>

                <Chip label={project.status} size="small" variant="outlined" />
              </div>

              <div className={styles.detailItem}>
                <Typography variant="body2" className={styles.detailLabel}>
                  Project ID
                </Typography>

                <Typography variant="body2">{project.id}</Typography>
              </div>
            </div>
          </section>
        </>
      ) : (
        <div className={styles.notFound}>
          <Typography variant="h5" component="h1">
            Project not found
          </Typography>

          <Typography color="text.secondary">
            This project may have been deleted or does not exist.
          </Typography>
        </div>
      )}
    </section>
  );
}
