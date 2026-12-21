import { Card, CardContent, Chip, Stack, Typography } from '@mui/material';
import { Button } from '../../shared/ui/Button/Button';
import { Header } from '../../widgets/header/Header';
import { Sidebar } from '../../widgets/sidebar/Sidebar';
import styles from './DashboardPage.module.scss';

export function DashboardPage() {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <div className={styles.content}>
        <Header />
        <main className={styles.main}>
          <Card className={styles.card}>
            <CardContent>
              <Stack
                direction="row"
                sx={{ justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}
              >
                <Typography variant="h6">Онбординг</Typography>
                <Chip label="В работе" color="primary" size="small" />
              </Stack>
              <Typography color="text.secondary" sx={{ mb: 2 }}>
                Первый экран Flowdesk: список задач и статус проекта.
              </Typography>
              <Button variant="contained">Открыть</Button>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
}
