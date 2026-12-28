import { useNavigate } from 'react-router';
import { useProjectStore } from '../../entities/project/model/projectStore';
import { Card, CardContent, Chip, Typography, Button } from '@mui/material';
import { useState } from 'react';
import { ProjectFormDialog } from '../../entities/project/ui/ProjectFormDialog';
import type { Project } from '../../entities/project/model/projectStore';

import styles from './ProjectPage.module.scss';

const emptyProject: Omit<Project, 'id'> = {
  name: '',
  description: '',
  status: 'Planning',
};

export function ProjectsPage() {
  const navigate = useNavigate();
  const projects = useProjectStore((state) => state.projects);

  const [isCreateOpen, setIsCreateOpen] = useState(false);

  const createProject = useProjectStore((state) => state.createProject);

  const handleCreate = (values: Omit<Project, 'id'>) => {
    createProject(values);
    setIsCreateOpen(false);
  };

  return (
    <section className={styles.page}>
      <Button variant="contained" onClick={() => setIsCreateOpen(true)}>
        Create project
      </Button>

      <ProjectFormDialog
        open={isCreateOpen}
        title="Create project"
        initialValues={emptyProject}
        submitLabel="Create project"
        onClose={() => setIsCreateOpen(false)}
        onSubmit={handleCreate}
      />
      {projects.map((project) => (
        <Card
          key={project.id}
          className={styles.card}
          onClick={() => navigate(`/projects/${project.id}`)}
        >
          <CardContent className={styles.cardContent}>
            <div className={styles.cardMain}>
              <Typography variant="h6" className={styles.title}>
                {project.name}
              </Typography>

              <Typography variant="body2" className={styles.description}>
                {project.description}
              </Typography>
            </div>

            <Chip
              label={project.status}
              size="small"
              variant="outlined"
              className={styles.status}
            />
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
