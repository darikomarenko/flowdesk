import { useParams, useNavigate } from 'react-router';
import { Card, CardContent, Chip, Typography, Button } from '@mui/material';
import { projects } from './projects.ts';

export function ProjectDetailsPage() {
  const { projectId } = useParams();
  const project = projects.find((project) => project.id === projectId);
  const navigate = useNavigate();
  return (
    <section>
      <Card>
        <CardContent>
          {project ? (
            <div>
              <Typography variant="h4">Project:{project.name}</Typography>
              <Typography variant="body1">{project.description}</Typography>
              <Chip label={project.status} size="small" variant="outlined"></Chip>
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
