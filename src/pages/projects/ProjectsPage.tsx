import { useNavigate } from 'react-router';
import { useProjectStore } from '../../entities/project/model/projectStore';
import { Card, CardContent, Chip, Typography } from '@mui/material';

import styles from './ProjectPage.module.scss';

export function ProjectsPage() {
  const navigate = useNavigate();
  const projects = useProjectStore((state) => state.projects);

  return (
    <section className={styles.page}>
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
