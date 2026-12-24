import { useNavigate } from 'react-router';
import { projects } from './projects.ts';
import { Card, CardContent, Chip, Typography } from '@mui/material';

import styles from './ProjectPage.module.scss';

export function ProjectsPage() {
  const navigate = useNavigate();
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
        </Card>
      ))}
    </section>
  );
}
